import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.argv[2] ?? '.';
const ACERVO = path.join(RAIZ, 'help');
const LINHA = /^(\S+) → (\S+) \(real: (\S+)\)$/;

const relatorio = fs.readFileSync(path.join(RAIZ, 'data', '_relatorio-links.txt'), 'utf8');

// Agrupa as correções por arquivo de origem.
const porArquivo = new Map();
for (const linha of relatorio.split('\n')) {
  const m = linha.trim().match(LINHA);
  if (!m) continue;
  const [, origem, errada, real] = m;
  if (!porArquivo.has(origem)) porArquivo.set(origem, new Map());
  porArquivo.get(origem).set(errada, real);
}

let tocados = 0, trocas = 0;
for (const [arquivo, mapa] of porArquivo) {
  const p = path.join(ACERVO, arquivo);
  if (!fs.existsSync(p)) continue;
  let txt = fs.readFileSync(p, 'utf8');
  const antes = txt;

  for (const [errada, real] of mapa) {
    // Só dentro de href/src, para não tocar em texto visível que por acaso
    // contenha o mesmo nome.
    const re = new RegExp(
      '((?:href|src)\\s*=\\s*["\'])' + errada.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(["\'])',
      'gi'
    );
    txt = txt.replace(re, (_, abre, fecha) => { trocas++; return abre + real + fecha; });
  }

  if (txt !== antes) { fs.writeFileSync(p, txt, 'utf8'); tocados++; }
}

console.log(`arquivos corrigidos: ${tocados} | referências reescritas: ${trocas}`);
