(function () {
  'use strict';

  // ── Base do site, derivada do próprio <script> ─────────────────────────
  // ATENÇÃO: esta lógica é espelho de tools/lib/base-url.mjs, que é onde ela
  // está testada. portal.js é um IIFE de navegador e não pode importar o módulo.
  // Ao alterar uma, alterar a outra e rodar `node --test tools/test/base-url.test.mjs`.
  var script = document.currentScript;
  var BASE = (function (src) {
    var u = new URL(src, location.href);
    u.search = ''; u.hash = '';
    u.pathname = u.pathname.replace(/[^/]*$/, '');
    return u.href;
  })(script.src);

  var pagina = script.dataset.pagina || (script.dataset.rotina ? 'topico' : 'home');
  var rotinaAtual = script.dataset.rotina || null;

  var cacheRotinas = null;
  function rotinas() {
    if (!cacheRotinas) cacheRotinas = fetch(BASE + 'data/routines.json').then(function (r) { return r.json(); });
    return cacheRotinas;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function urlTopico(href) { return BASE + 'help/' + href; }

  // ── Busca instantânea sobre código + título ────────────────────────────
  function filtrar(lista, termo, limite) {
    var t = termo.trim().toLowerCase();
    if (!t) return [];
    var exatos = [], prefixo = [], contem = [];
    for (var i = 0; i < lista.length && exatos.length + prefixo.length + contem.length < limite * 4; i++) {
      var r = lista[i];
      var cod = r.codigo.toLowerCase(), tit = r.titulo.toLowerCase();
      if (cod === t) exatos.push(r);
      else if (cod.indexOf(t) === 0) prefixo.push(r);
      else if (cod.indexOf(t) > -1 || tit.indexOf(t) > -1) contem.push(r);
    }
    return exatos.concat(prefixo, contem).slice(0, limite);
  }

  function linhaResultado(r) {
    return '<a class="cartao" href="' + esc(urlTopico(r.topicoDefault)) + '">'
      + '<b>' + esc(r.codigo) + ' — ' + esc(r.titulo) + '</b>'
      + '<span>' + esc(r.modulo) + ' · ' + esc(r.tipo) + '</span></a>';
  }

  // ── Página inicial ─────────────────────────────────────────────────────
  function montarHome() {
    var q = document.getElementById('q');
    var out = document.getElementById('resultados');
    var mods = document.getElementById('modulos');

    rotinas().then(function (lista) {
      var porModulo = {};
      lista.forEach(function (r) { porModulo[r.modulo] = (porModulo[r.modulo] || 0) + 1; });

      mods.innerHTML = Object.keys(porModulo).sort(function (a, b) {
        return a.localeCompare(b, 'pt-BR');
      }).map(function (m) {
        return '<a class="cartao" href="browse.html?modulo=' + encodeURIComponent(m) + '">'
          + '<b>' + esc(m) + '</b><span>' + porModulo[m] + ' rotinas</span></a>';
      }).join('');

      var pendente;
      q.addEventListener('input', function () {
        clearTimeout(pendente);
        pendente = setTimeout(function () {
          var achados = filtrar(lista, q.value, 12);
          if (!q.value.trim()) { out.innerHTML = ''; return; }
          out.innerHTML = achados.length
            ? '<div class="grade">' + achados.map(linhaResultado).join('') + '</div>'
              + '<p><a href="#" id="ft">Buscar “' + esc(q.value) + '” dentro do texto de todos os tópicos →</a></p>'
            : '<p>Nenhuma rotina com esse código ou título. '
              + '<a href="#" id="ft">Buscar dentro do texto dos tópicos →</a></p>';
          var ft = document.getElementById('ft');
          if (ft) ft.addEventListener('click', function (e) {
            e.preventDefault();
            window.portalBuscaTexto(q.value, out);
          });
        }, 120);
      });
    });
  }

  // ── Listagem A-Z ───────────────────────────────────────────────────────
  function montarBrowse() {
    var filtro = document.getElementById('filtro');
    var fMod = document.getElementById('f-modulo');
    var fTipo = document.getElementById('f-tipo');
    var lista = document.getElementById('lista');
    var contagem = document.getElementById('contagem');
    var btnMais = document.getElementById('mais');
    var LOTE = 200, mostrando = LOTE, atual = [];

    rotinas().then(function (todas) {
      [['modulo', fMod], ['tipo', fTipo]].forEach(function (par) {
        var vistos = {};
        todas.forEach(function (r) { vistos[r[par[0]]] = 1; });
        Object.keys(vistos).sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); })
          .forEach(function (v) {
            var o = document.createElement('option'); o.value = v; o.textContent = v; par[1].appendChild(o);
          });
      });

      var qs = new URLSearchParams(location.search);
      if (qs.get('modulo')) fMod.value = qs.get('modulo');

      function render() {
        var t = filtro.value.trim().toLowerCase();
        atual = todas.filter(function (r) {
          if (fMod.value && r.modulo !== fMod.value) return false;
          if (fTipo.value && r.tipo !== fTipo.value) return false;
          if (!t) return true;
          return r.codigo.toLowerCase().indexOf(t) > -1 || r.titulo.toLowerCase().indexOf(t) > -1;
        });
        contagem.textContent = atual.length + ' rotinas';
        lista.innerHTML = atual.slice(0, mostrando).map(function (r) {
          return '<tr><td><a href="' + esc(urlTopico(r.topicoDefault)) + '">' + esc(r.codigo) + '</a></td>'
            + '<td>' + esc(r.titulo) + '</td>'
            + '<td>' + esc(r.modulo) + '</td><td>' + esc(r.tipo) + '</td></tr>';
        }).join('');
        btnMais.hidden = atual.length <= mostrando;
      }

      [filtro, fMod, fTipo].forEach(function (el) {
        el.addEventListener('input', function () { mostrando = LOTE; render(); });
      });
      btnMais.addEventListener('click', function () { mostrando += LOTE; render(); });
      render();
    });
  }

  // ── Shell dentro de um tópico do acervo ────────────────────────────────
  function montarTopico() {
    var header = document.createElement('div');
    header.id = 'portal-header';
    header.innerHTML =
      '<a href="' + esc(BASE) + 'index.html">Help Protheus</a>'
      + '<span class="crumb" id="portal-crumb"></span>'
      + '<input id="portal-busca" type="search" placeholder="Buscar…" autocomplete="off" />'
      + '<button id="portal-toc-btn" type="button" aria-expanded="false">Sumário</button>';
    document.body.insertBefore(header, document.body.firstChild);

    var painel = document.createElement('nav');
    painel.id = 'portal-toc';
    painel.hidden = false;
    document.body.appendChild(painel);

    document.getElementById('portal-toc-btn').addEventListener('click', function () {
      var aberto = painel.hasAttribute('open');
      if (aberto) painel.removeAttribute('open'); else painel.setAttribute('open', '');
      this.setAttribute('aria-expanded', String(!aberto));
    });

    document.getElementById('portal-busca').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      location.href = BASE + 'index.html?q=' + encodeURIComponent(this.value);
    });

    rotinas().then(function (lista) {
      var r = lista.filter(function (x) { return x.codigo.toLowerCase() === rotinaAtual.toLowerCase(); })[0];
      if (!r) return;
      document.getElementById('portal-crumb').innerHTML =
        ' › <a href="' + esc(BASE) + 'browse.html?modulo=' + encodeURIComponent(r.modulo) + '">'
        + esc(r.modulo) + '</a> › <strong>' + esc(r.codigo) + '</strong>';
    });

    fetch(BASE + 'data/toc/' + rotinaAtual.toLowerCase() + '.json')
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (arvore) {
        function ul(nos) {
          if (!nos.length) return '';
          return '<ul>' + nos.map(function (n) {
            var rotulo = n.href
              ? '<a href="' + esc(urlTopico(n.href)) + '">' + esc(n.titulo) + '</a>'
              : '<span>' + esc(n.titulo) + '</span>';
            return '<li>' + rotulo + ul(n.filhos) + '</li>';
          }).join('') + '</ul>';
        }
        painel.innerHTML = ul(arvore) || '<p>Sumário indisponível.</p>';
      })
      .catch(function () { painel.innerHTML = '<p>Sumário indisponível.</p>'; });
  }

  // Preenchida na Task 11 (Pagefind). Enquanto isso, degrada avisando.
  window.portalBuscaTexto = window.portalBuscaTexto || function (termo, destino) {
    destino.innerHTML = '<p>Busca em texto completo ainda não disponível.</p>';
  };

  if (pagina === 'home') montarHome();
  else if (pagina === 'browse') montarBrowse();
  else if (rotinaAtual) montarTopico();
})();
