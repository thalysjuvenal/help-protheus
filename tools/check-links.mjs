import fs from 'node:fs';
import path from 'node:path';
import { extrairRefs, normalizarRef } from './lib/resolve-ref.mjs';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');

// Conjunto com a caixa EXATA dos nomes reais. É isto que torna a checagem
// case-sensitive mesmo rodando num filesystem case-insensitive.
//
// O disco entrega nomes acentuados em NFD (macOS decompõe); o git — e portanto o GitHub
// Pages — guarda em NFC. Normalizar aqui garante que a comparação usa a forma que será
// servida em produção, não a forma que o macOS entrega localmente.
const reais = new Set(fs.readdirSync(ACERVO).map(n => n.normalize('NFC')));
const DIR_IMAGENS = fs.readdirSync(ACERVO, { withFileTypes: true })
  .find(d => d.isDirectory() && d.name.toLowerCase() === 'images')?.name ?? null;

const imagens = DIR_IMAGENS
  ? new Set(fs.readdirSync(path.join(ACERVO, DIR_IMAGENS))) : new Set();

const porCaixaBaixa = new Map();
for (const n of reais) porCaixaBaixa.set(n.toLowerCase(), n);

const quebrados = [];      // arquivo inexistente
const caixaErrada = [];    // existe, mas com outra caixa → 404 no Linux
const unicodeErrado = [];  // existe, mas em outra forma Unicode → 404 no Pages
let refsChecadas = 0;

for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.(html?|css|js)$/i.test(nome)) continue;
  const html = fs.readFileSync(path.join(ACERVO, nome), 'utf8');

  for (const bruta of extrairRefs(html)) {
    // NÃO normalizar aqui. Normalizar os dois lados antes de comparar apagaria justamente a
    // distinção que este gate existe para detectar: uma href em NFD "casaria" com o arquivo
    // real em NFC, o gate diria "existe", e o Pages — que serve a sequência de bytes exata,
    // sem normalizar nada — devolveria 404 mesmo assim. Mesmo erro do bloco de imagens que
    // aceitava `Images/` e `images/` como equivalentes: a tolerância apaga a distinção que
    // importa. `reais` continua em NFC porque essa É a forma que o Pages serve; é só a
    // referência que precisa ficar crua até a checagem específica abaixo.
    const ref = normalizarRef(bruta);
    if (ref === null) continue;
    if (ref.startsWith('/')) { quebrados.push(`${nome} → ${ref} (caminho absoluto proibido)`); continue; }

    refsChecadas++;

    const barra = ref.indexOf('/');
    if (barra > 0 && ref.slice(0, barra).toLowerCase() === 'images') {
      const prefixo = ref.slice(0, barra);
      const base = ref.slice(barra + 1);
      if (DIR_IMAGENS && prefixo !== DIR_IMAGENS) {
        caixaErrada.push(`${nome} → ${ref} (real: ${DIR_IMAGENS}/${base})`);
      } else if (!imagens.has(base)) {
        quebrados.push(`${nome} → ${ref}`);
      }
      continue;
    }
    if (ref.startsWith('../')) continue;   // portal.css / portal.js, validados na Task 11

    if (reais.has(ref)) continue;

    // Mesma sequência de caracteres, forma Unicode diferente: erro corrigível, nunca herança.
    const nfc = ref.normalize('NFC');
    if (nfc !== ref && reais.has(nfc)) {
      unicodeErrado.push(`${nome} → ${ref} (real: ${nfc})`);
      continue;
    }

    const alt = porCaixaBaixa.get(nfc.toLowerCase());
    if (alt) caixaErrada.push(`${nome} → ${ref} (real: ${alt})`);
    else quebrados.push(`${nome} → ${ref}`);
  }
}

// ── Gate por comparação com baseline ────────────────────────────────────
//
// Sair com 1 diante de qualquer quebra torna o gate inútil aqui: o acervo original chega
// com dezenas de milhares de links quebrados — só duas páginas mortas de índice de palavras
// respondem por ~34.000 deles. Um gate que falha sempre é ignorado sempre, e aí para de
// proteger. O que precisa barrar publicação é **quebra nova**: regressão nossa, ou caixa
// errada (que funciona no macOS e dá 404 no Linux do Pages).
//
// Então: as quebras pré-existentes ficam num baseline versionado, e o gate compara.
// Caixa errada nunca entra em baseline — ela é sempre nossa e sempre corrigível.
const RAIZ_ = process.argv[2] ?? '.';
const CAMINHO_BASELINE = path.join(RAIZ_, 'data', '_links-quebrados-conhecidos.txt');
const ATUALIZAR = process.argv.includes('--atualizar-baseline');

const atual = new Set(quebrados);
const baseline = fs.existsSync(CAMINHO_BASELINE)
  ? new Set(fs.readFileSync(CAMINHO_BASELINE, 'utf8').split('\n').filter(Boolean))
  : new Set();

const novos = [...atual].filter(q => !baseline.has(q));
const sumidos = [...baseline].filter(q => !atual.has(q));

if (ATUALIZAR) {
  fs.writeFileSync(CAMINHO_BASELINE, [...atual].sort().join('\n') + '\n', 'utf8');
  console.log(`baseline atualizado: ${atual.size} quebras pré-existentes registradas`);
}

// Todas as contagens abaixo saem do conjunto deduplicado `atual`, nunca do array bruto
// `quebrados`. Misturar os dois produz linha de diagnóstico impossível.
const jaNoBaseline = [...atual].filter(q => baseline.has(q)).length;

const relatorio = [
  `referências checadas: ${refsChecadas}`,
  `caixa errada (quebra no Linux): ${caixaErrada.length}`,
  ...caixaErrada.slice(0, 200),
  `forma Unicode errada (quebra no Pages): ${unicodeErrado.length}`,
  ...unicodeErrado.slice(0, 200),
  `inexistentes: ${atual.size} únicos (${quebrados.length} ocorrências)`,
  `  destes, já no baseline: ${jaNoBaseline}`,
  `  NOVOS (barram publicação): ${novos.length}`,
  ...novos.slice(0, 200),
  `consertados desde o baseline: ${sumidos.length}`,
].join('\n');

fs.writeFileSync(path.join(RAIZ_, 'data', '_relatorio-links.txt'), relatorio, 'utf8');
console.log(relatorio.split('\n').slice(0, 60).join('\n'));

// Caixa errada, forma Unicode errada e quebra nova barram; quebra pré-existente registrada, não.
// Unicode errado nunca entra em baseline — pelo mesmo motivo da caixa: é sempre nossa e
// sempre corrigível, nunca herança do acervo original.
process.exit(caixaErrada.length + unicodeErrado.length + novos.length > 0 ? 1 : 0);
