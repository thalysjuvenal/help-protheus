import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.argv[2] ?? '.';
const ACERVO = path.join(RAIZ, 'help');
const SECO = process.argv.includes('--dry-run');

// Proteger um NOME que o portal ainda não criou é armadilha: se o acervo tiver um arquivo
// com esse nome, ele fica preso na raiz. Medido: o acervo tem um `index.html` — o frameset
// do AGRA770 — e 12 arquivos apontam para ele. Preso na raiz, esses 12 links quebram e a
// Task 9 sobrescreveria a página com a home do portal. Nesta altura do plano os arquivos do
// portal ainda não existem, então a lista protege só o que está mesmo lá.
const PORTAL = new Set(['.nojekyll', '.gitattributes', '.gitignore']);
const PASTAS_PORTAL = new Set(['tools', 'data', 'docs', 'help', 'pagefind',
  'node_modules', '.git', '.superpowers']);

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

// Reexecução após uma rodada real anterior: a maior parte do acervo já está em help/, e só
// remanescentes (como o `index.html` acima) continuam na raiz. Em modo real isso não importa —
// depois do passo 1 tudo já está fisicamente em ACERVO e um simples `readdirSync(ACERVO)`
// enxerga o conjunto completo. Em modo seco nada é movido, então ler só `RAIZ` (como uma
// primeira execução assumiria) deixaria a análise cega para o que já está em help/. A lista
// usada daqui pra frente é sempre a união das duas fontes, sem duplicar por nome.
function listarArquivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isFile() && !PORTAL.has(d.name)).map(d => d.name);
}
const arquivos = SECO
  ? [...new Set([...(fs.existsSync(ACERVO) ? listarArquivos(ACERVO) : []), ...listarArquivos(RAIZ)])]
  : listarArquivos(ACERVO);
const existentes = new Set(arquivos);

// Onde `nome` pode ser lido AGORA, sem mover nada. Em modo real está sempre em ACERVO (o passo
// 1 já garantiu isso). Em modo seco pode estar em ACERVO (migrado numa rodada anterior) ou
// ainda em RAIZ (remanescente desta rodada) — nunca nos dois ao mesmo tempo, porque é sempre
// um `rename`, nunca uma cópia.
function caminhoAtual(nome) {
  if (!SECO) return path.join(ACERVO, nome);
  const naAcervo = path.join(ACERVO, nome);
  return fs.existsSync(naAcervo) ? naAcervo : path.join(RAIZ, nome);
}

// ── 2. Framesets viram redirect — ANTES da análise de referências ───────
//
// A ordem aqui é o ponto inteiro do passo. O frameset original cita
// `<codigo>_navigation.js`, `<codigo>_content_dyn.html` e `<codigo>_head(er)frame.html`.
// Se a análise de referências rodar antes desta conversão, esses arquivos aparecem como
// "ainda referenciados" e escapam da poda. Medido no acervo: 18.703 arquivos, **125 MB**
// dos 148 MB alvo, são citados APENAS pelo frameset de entrada. Convertendo primeiro, o
// redirect passa a citar só o tópico de destino e a poda enxerga o que de fato ficou órfão.
const escaparHtml = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Página de redirecionamento que substitui um frameset. Fora da busca, por `data-pagefind-ignore`. */
function redirectHtml(titulo, destino) {
  const t = escaparHtml(titulo), d = escaparHtml(destino);
  return `﻿<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${t}</title>
<link rel="canonical" href="${d}" />
<meta http-equiv="refresh" content="0; url=${d}" />
<script>location.replace(new URL(${JSON.stringify(destino)}, location.href).href);</script>
</head><body data-pagefind-ignore><p>Redirecionando para <a href="${d}">${t}</a>…</p></body></html>
`;
}

// Em modo seco nada é escrito em disco, mas as análises seguintes (a segunda passada e a
// varredura de referências do passo 3) precisam "ver" o conteúdo pós-conversão para o preview
// ser fiel — senão leem o frameset original intacto e contam como "referenciado" tudo que ele
// cita, reproduzindo o alarme dos ~13 MB mesmo com a ordem certa no código. Por isso o HTML do
// redirect é sempre calculado e guardado em memória; só a escrita em disco é condicional a
// `!SECO`. As duas passadas de conversão preenchem o mesmo mapa.
const conteudoRedirect = new Map();

/** Lê o texto atual de `nome`: o redirect já calculado nesta rodada, ou o disco. */
function lerTexto(nome, encoding) {
  if (conteudoRedirect.has(nome)) return conteudoRedirect.get(nome);
  return fs.readFileSync(caminhoAtual(nome), encoding);
}

let redirects = 0;
for (const r of rotinas) {
  const alvo = [`${r.codigo}.htm`, `${r.codigo}.html`,
                `${r.codigo.toLowerCase()}.htm`, `${r.codigo.toLowerCase()}.html`]
    .find(c => existentes.has(c));
  if (!alvo) continue;
  const destino = r.topicoDefault;
  if (!existentes.has(destino)) continue;

  const html = redirectHtml(`${r.titulo} — ${r.codigo}`, destino);
  conteudoRedirect.set(alvo, html);
  if (!SECO) fs.writeFileSync(path.join(ACERVO, alvo), html, 'utf8');
  redirects++;
}

// Segunda passada, dirigida pelo próprio arquivo em vez do índice de rotinas.
//
// A passada acima procura o ponto de entrada por `<codigo>.htm|.html`, e isso deixa três
// buracos, todos medidos: (a) os 57 pares em que existem `X.htm` E `X.html` — só o primeiro
// é convertido; (b) pontos de entrada cujo nome não é o código, como o `index.html` do
// AGRA770; (c) framesets órfãos de projetos que não entraram no índice. Sobravam 189
// framesets vivos, dos quais 108 com destino existente.
//
// Aqui a fonte é o próprio arquivo: se tem `<frameset>` e declara um `defaulttopic` que
// existe no disco, vira redirect. Os demais são deixados como estão — apontam para arquivo
// ausente do acervo, e inventar destino para eles seria fabricar conteúdo.
let redirects2 = 0, framesetsMortos = 0;
for (const nome of arquivos.filter(n => /\.html?$/i.test(n))) {
  const txt = lerTexto(nome, 'utf8');
  if (!/<frameset/i.test(txt)) continue;   // já é redirect (nesta rodada ou numa anterior) ou não é frameset

  const m = txt.match(/var\s+defaulttopic\s*=\s*"([^"]+)"/);
  if (!m || !existentes.has(m[1])) { framesetsMortos++; continue; }

  const destino = m[1];
  const titulo = (txt.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? nome).replace(/\s+/g, ' ').trim();
  const html = redirectHtml(titulo, destino);
  conteudoRedirect.set(nome, html);
  if (!SECO) fs.writeFileSync(path.join(ACERVO, nome), html, 'utf8');
  redirects2++;
}

console.log(`framesets convertidos em redirect: ${redirects} (por rotina) + ${redirects2} (por arquivo)`);
console.log(`framesets deixados como estão (destino ausente do acervo): ${framesetsMortos}`);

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
  const txt = lerTexto(nome, 'latin1');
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
  bytes += fs.statSync(caminhoAtual(n)).size;
  if (!SECO) fs.unlinkSync(path.join(ACERVO, n));
}
console.log(`podados: ${podar.length} arquivos, ${(bytes / 1048576).toFixed(1)} MB`);
console.log(`preservados por ainda estarem referenciados: ${mantidos.length}`);
for (const n of mantidos.slice(0, 20)) console.log('  mantido: ' + n);
