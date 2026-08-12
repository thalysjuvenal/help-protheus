import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.argv[2] ?? '.';
const ACERVO = path.join(RAIZ, 'help');
const SECO = process.argv.includes('--dry-run');

const PORTAL = new Set(['index.html', 'browse.html', 'portal.css', 'portal.js',
  '.nojekyll', '.gitattributes', '.gitignore', 'README.md']);
const PASTAS_PORTAL = new Set(['tools', 'data', 'docs', 'help', 'pagefind', 'node_modules', '.git']);

const rotinas = JSON.parse(fs.readFileSync(path.join(RAIZ, 'data', 'routines.json'), 'utf8'));

// Em modo seco o acervo ainda está na raiz; as análises leem de lá.
const LEITURA = SECO ? RAIZ : ACERVO;

// ── 1. Move tudo que é acervo para help/ ────────────────────────────────
if (!SECO) fs.mkdirSync(ACERVO, { recursive: true });

const entradas = fs.readdirSync(RAIZ, { withFileTypes: true });
let movidos = 0;
for (const e of entradas) {
  if (e.isDirectory() && PASTAS_PORTAL.has(e.name)) continue;
  if (e.isFile() && PORTAL.has(e.name)) continue;
  if (!SECO) fs.renameSync(path.join(RAIZ, e.name), path.join(ACERVO, e.name));
  movidos++;
}
console.log(`movidos para help/: ${movidos}`);

const arquivos = fs.readdirSync(LEITURA, { withFileTypes: true })
  .filter(d => d.isFile() && !PORTAL.has(d.name)).map(d => d.name);
const existentes = new Set(arquivos);

// ── 2. Framesets viram redirect — ANTES da análise de referências ───────
//
// A ordem aqui é o ponto inteiro do passo. O frameset original cita
// `<codigo>_navigation.js`, `<codigo>_content_dyn.html` e `<codigo>_head(er)frame.html`.
// Se a análise de referências rodar antes desta conversão, esses arquivos aparecem como
// "ainda referenciados" e escapam da poda. Medido no acervo: 18.703 arquivos, **125 MB**
// dos 148 MB alvo, são citados APENAS pelo frameset de entrada. Convertendo primeiro, o
// redirect passa a citar só o tópico de destino e a poda enxerga o que de fato ficou órfão.
// Em modo seco nada é escrito em disco (dry-run não tem efeito colateral), mas a análise de
// referências do passo 3 precisa "ver" o conteúdo pós-conversão para ser um preview fiel —
// senão ela lê o frameset original, ainda intacto, e conta como "referenciado" tudo que ele
// cita (`_navigation.js`, `_headerframe.html`, `_content_static.html`), reproduzindo o alarme
// dos ~13 MB mesmo com a ordem dos passos correta no código. Por isso o HTML do redirect é
// sempre calculado e guardado em memória; só a escrita em disco é condicional a `!SECO`.
const conteudoRedirect = new Map();
let redirects = 0;
for (const r of rotinas) {
  const alvo = [`${r.codigo}.htm`, `${r.codigo}.html`,
                `${r.codigo.toLowerCase()}.htm`, `${r.codigo.toLowerCase()}.html`]
    .find(c => existentes.has(c));
  if (!alvo) continue;
  const destino = r.topicoDefault;
  if (!existentes.has(destino)) continue;

  const html = `﻿<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${r.titulo} — ${r.codigo}</title>
<link rel="canonical" href="${destino}" />
<meta http-equiv="refresh" content="0; url=${destino}" />
<script>location.replace(new URL(${JSON.stringify(destino)}, location.href).href);</script>
</head><body data-pagefind-ignore><p>Redirecionando para <a href="${destino}">${r.titulo}</a>…</p></body></html>
`;
  conteudoRedirect.set(alvo, html);
  if (!SECO) fs.writeFileSync(path.join(ACERVO, alvo), html, 'utf8');
  redirects++;
}
console.log(`framesets convertidos em redirect: ${redirects}`);

// ── 3. Índice de referências: quem é citado por quem ────────────────────
const CANDIDATOS_PODA = arquivos.filter(n =>
  /_navigation\.js$/i.test(n) ||
  /_(content|kwindex)_static\.html$/i.test(n) ||
  /_ftsearch\.html$/i.test(n) ||
  /_head(er)?frame\.html$/i.test(n)
);

const podaLower = new Map(CANDIDATOS_PODA.map(n => [n.toLowerCase(), n]));
const referenciados = new Set();
const textuais = arquivos.filter(n => /\.(html?|js|css)$/i.test(n));

// Varre TOKENS que pareçam nome de arquivo, em qualquer contexto — não apenas `href`/`src`.
//
// Duas razões. Primeira, desempenho: testar cada candidato contra cada arquivo é 60k x 23k
// comparações de substring e não termina em tempo útil (medido: estourou 120 s). Extrair
// tokens e consultar um Set é linear.
//
// Segunda, e mais importante: esta decisão é de EXCLUSÃO, então errar para menos apaga
// arquivo vivo. Restringir a `href`/`src` perde referências reais. Caso medido no acervo:
// `agra850_kwindex_dyn.html` cita `href="z:agra850_ftsearch.html"` — com um prefixo `z:`
// espúrio, que um parser de URL trata como esquema e descarta. A varredura por token pega.
// Ela também alcança nomes citados dentro de string JavaScript, fora de qualquer atributo.
const TOKEN = /[A-Za-z0-9_.\-()~]+\.(?:html?|js)/gi;

for (const nome of textuais) {
  if (podaLower.has(nome.toLowerCase())) continue;   // não conta auto-referência entre podados
  // Se `nome` é um frameset que vira redirect, usa o HTML já calculado (idêntico ao que o
  // modo real grava em disco) em vez de reler o arquivo original — só assim o dry-run reflete
  // o estado pós-conversão sem precisar escrever nada.
  const txt = conteudoRedirect.get(nome) ?? fs.readFileSync(path.join(LEITURA, nome), 'latin1');
  for (const m of txt.matchAll(TOKEN)) {
    const real = podaLower.get(m[0].toLowerCase());
    if (real) referenciados.add(real);
  }
}

// ── 4. Poda só o que ninguém referencia ────────────────────────────────
const podar = CANDIDATOS_PODA.filter(n => !referenciados.has(n));
const mantidos = CANDIDATOS_PODA.filter(n => referenciados.has(n));

let bytes = 0;
for (const n of podar) {
  bytes += fs.statSync(path.join(LEITURA, n)).size;
  if (!SECO) fs.unlinkSync(path.join(ACERVO, n));
}
console.log(`podados: ${podar.length} arquivos, ${(bytes / 1048576).toFixed(1)} MB`);
console.log(`preservados por ainda estarem referenciados: ${mantidos.length}`);
for (const n of mantidos.slice(0, 20)) console.log('  mantido: ' + n);
