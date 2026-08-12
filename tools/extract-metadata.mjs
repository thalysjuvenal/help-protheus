import fs from 'node:fs';
import path from 'node:path';
import { parseToc } from './lib/toc-parser.mjs';
import { classify } from './lib/classify.mjs';
import { extractDefaultTopic, extractTitle } from './lib/frameset.mjs';
import { acharTopicoDoProjeto } from './lib/owner.mjs';

const RAIZ = process.argv[2] ?? '.';
const SAIDA = path.join(RAIZ, 'data');

// Depois da Task 6 o acervo vive em `help/`; antes dela, na raiz. Detectar em vez de presumir
// evita repetir o erro medido em produção: rodar `extract-metadata.mjs .` a partir da raiz,
// depois que o acervo já foi movido, encontra zero projetos e apagaria `data/toc` à toa.
const ACERVO = fs.existsSync(path.join(RAIZ, 'help')) ? path.join(RAIZ, 'help') : RAIZ;

// O disco entrega nomes acentuados em NFD (macOS decompõe); o git e o GitHub Pages guardam
// em NFC. Normalizar aqui garante que `existentes` (e tudo que compara contra ele) usa a
// mesma forma que será servida em produção.
const nomes = fs.readdirSync(ACERVO, { withFileTypes: true })
  .filter(d => d.isFile()).map(d => d.name.normalize('NFC'));
const existentes = new Set(nomes);

// Um projeto existe quando há um `<codigo>_content_dyn.html` COM código não vazio.
// O acervo tem um `_content_dyn.html` solto na raiz (o sumário mestre): sem o filtro
// final ele viraria uma rotina de `codigo: ""`, sem URL válida no portal.
const projetos = nomes
  .filter(n => /_content_dyn\.html$/i.test(n))
  .map(n => n.replace(/_content_dyn\.html$/i, ''))
  .filter(codigo => codigo !== '');

/** Acha o frameset de entrada respeitando a caixa real do arquivo. */
function acharFrameset(codigo) {
  for (const cand of [`${codigo}.htm`, `${codigo}.html`,
                      `${codigo.toUpperCase()}.htm`, `${codigo.toUpperCase()}.html`]) {
    if (existentes.has(cand)) return cand;
  }
  return null;
}

function contarTopicos(nos) {
  return nos.reduce((n, no) => n + (no.href ? 1 : 0) + contarTopicos(no.filhos), 0);
}

/** Todos os href do TOC, em ordem de leitura. */
function topicosDo(nos) {
  return nos.flatMap(no => (no.href ? [no.href] : []).concat(topicosDo(no.filhos)));
}

const codigosRegistrados = new Set(projetos.map(p => p.toLowerCase()));
const topicoPorPrefixo = codigo => acharTopicoDoProjeto(codigo, nomes, codigosRegistrados);

// Guarda contra o cenário medido em produção: rodar o script da raiz depois que o acervo
// já mora em `help/` (ou de qualquer diretório sem o padrão `<codigo>_content_dyn.html`)
// encontra zero projetos. Sem esta guarda, o `rmSync` abaixo apagaria os milhares de
// sumários existentes em `data/toc/` e gravaria `routines.json = []` por cima — perda de
// dados a partir de um comando documentado no README. Abortar antes de tocar em `data/`.
if (projetos.length === 0) {
  console.error(`nenhum projeto encontrado em ${ACERVO} — abortando sem tocar em data/`);
  process.exit(1);
}

// Apaga a saída anterior ANTES de regerar. Sem isto, um projeto que deixe de existir
// (ou que passe a ser descartado) mantém seu `toc/<rotina>.json` órfão de execuções
// passadas, e `data/toc/` deixa de ser 1:1 com `routines.json`. O Step 4 desta task manda
// reexecutar o script como parte normal da curadoria, então isso reincidiria sempre.
// A idempotência precisa estar no código, não numa limpeza manual antes de rodar.
fs.rmSync(path.join(SAIDA, 'toc'), { recursive: true, force: true });
fs.mkdirSync(path.join(SAIDA, 'toc'), { recursive: true });

const rotinas = [];
const avisos = [];
const prefixosDesconhecidos = new Map();

for (const codigo of projetos) {
  const toc = parseToc(fs.readFileSync(path.join(ACERVO, `${codigo}_content_dyn.html`), 'utf8'));
  const frameset = acharFrameset(codigo);

  let topicoDefault = null;
  if (frameset) {
    topicoDefault = extractDefaultTopic(fs.readFileSync(path.join(ACERVO, frameset), 'utf8'));
  }
  topicoDefault ??= topicosDo(toc)[0] ?? null;

  // Uma rotina só entra no índice se o tópico para onde ela aponta EXISTE no disco.
  // Medido no acervo: 3 projetos declaram no frameset um defaulttopic cujo arquivo sumiu
  // (gper009, orgm050, tmsao05) e 3 não têm frameset nem TOC (integracao_sigatms_x_opentech,
  // mata898, sigacom(c115642)). Sem esta guarda eles entrariam no índice apontando para 404 —
  // e o check-links da Task 8 não os pegaria, porque ele varre href/src de HTML, não este JSON.
  if (topicoDefault && !existentes.has(topicoDefault)) {
    avisos.push(`TÓPICO INEXISTENTE: ${codigo} → ${topicoDefault}`);
    topicoDefault = topicosDo(toc).find(h => existentes.has(h)) ?? topicoPorPrefixo(codigo);
    if (topicoDefault) avisos.push(`  fallback aplicado: ${codigo} → ${topicoDefault}`);
  }
  topicoDefault ??= topicoPorPrefixo(codigo);

  if (!topicoDefault) { avisos.push(`DESCARTADA (nenhum tópico existe): ${codigo}`); continue; }

  const titulo = extractTitle(fs.readFileSync(path.join(ACERVO, topicoDefault), 'utf8'))
    ?? toc[0]?.titulo ?? codigo.toUpperCase();

  const { modulo, tipo, prefixo } = classify(codigo);
  if (modulo === 'Outros') {
    prefixosDesconhecidos.set(prefixo, (prefixosDesconhecidos.get(prefixo) ?? 0) + 1);
  }

  rotinas.push({
    codigo: codigo.toUpperCase(),
    titulo,
    modulo,
    tipo,
    topicoDefault,
    qtdTopicos: contarTopicos(toc),
  });

  fs.writeFileSync(path.join(SAIDA, 'toc', `${codigo}.json`), JSON.stringify(toc), 'utf8');
}

rotinas.sort((a, b) => a.codigo.localeCompare(b.codigo, 'pt-BR'));
fs.writeFileSync(path.join(SAIDA, 'routines.json'), JSON.stringify(rotinas), 'utf8');

// Framesets sem `_content_dyn.html` correspondente ficam órfãos e precisam ser vistos.
const comToc = new Set(projetos.map(p => p.toLowerCase()));
for (const n of nomes) {
  const m = n.match(/^([A-Za-z0-9_]+)\.html?$/);
  if (m && /var\s+defaulttopic/.test(fs.readFileSync(path.join(ACERVO, n), 'utf8').slice(0, 4000))
        && !comToc.has(m[1].toLowerCase())) {
    avisos.push(`FRAMESET SEM TOC: ${n}`);
  }
}

const relatorio = [
  `rotinas extraídas: ${rotinas.length}`,
  `tópicos somados: ${rotinas.reduce((n, r) => n + r.qtdTopicos, 0)}`,
  `prefixos sem módulo mapeado: ${prefixosDesconhecidos.size}`,
  ...[...prefixosDesconhecidos].sort((a, b) => b[1] - a[1]).slice(0, 40)
      .map(([p, n]) => `  ${p}: ${n} rotinas`),
  ``,
  `avisos: ${avisos.length}`,
  ...avisos,
].join('\n');

fs.writeFileSync(path.join(SAIDA, '_relatorio-extracao.txt'), relatorio, 'utf8');
console.log(relatorio.split('\n').slice(0, 45).join('\n'));
