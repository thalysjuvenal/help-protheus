import fs from 'node:fs';
import path from 'node:path';
import { extrairRefs, normalizarRef } from './lib/resolve-ref.mjs';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');

// Conjunto com a caixa EXATA dos nomes reais. É isto que torna a checagem
// case-sensitive mesmo rodando num filesystem case-insensitive.
const reais = new Set(fs.readdirSync(ACERVO));
const imagens = fs.existsSync(path.join(ACERVO, 'Images'))
  ? new Set(fs.readdirSync(path.join(ACERVO, 'Images'))) : new Set();

const porCaixaBaixa = new Map();
for (const n of reais) porCaixaBaixa.set(n.toLowerCase(), n);

const quebrados = [];      // arquivo inexistente
const caixaErrada = [];    // existe, mas com outra caixa → 404 no Linux
let refsChecadas = 0;

for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.(html?|css|js)$/i.test(nome)) continue;
  const html = fs.readFileSync(path.join(ACERVO, nome), 'utf8');

  for (const bruta of extrairRefs(html)) {
    const ref = normalizarRef(bruta);
    if (ref === null) continue;
    if (ref.startsWith('/')) { quebrados.push(`${nome} → ${ref} (caminho absoluto proibido)`); continue; }

    refsChecadas++;

    if (ref.startsWith('Images/') || ref.startsWith('images/')) {
      const base = ref.slice(ref.indexOf('/') + 1);
      if (!imagens.has(base)) quebrados.push(`${nome} → ${ref}`);
      continue;
    }
    if (ref.startsWith('../')) continue;   // portal.css / portal.js, validados na Task 11

    if (reais.has(ref)) continue;
    const alt = porCaixaBaixa.get(ref.toLowerCase());
    if (alt) caixaErrada.push(`${nome} → ${ref} (real: ${alt})`);
    else quebrados.push(`${nome} → ${ref}`);
  }
}

const relatorio = [
  `referências checadas: ${refsChecadas}`,
  `caixa errada (quebra no Linux): ${caixaErrada.length}`,
  ...caixaErrada.slice(0, 200),
  `inexistentes: ${quebrados.length}`,
  ...quebrados.slice(0, 200),
].join('\n');

fs.writeFileSync(path.join(process.argv[2] ?? '.', 'data', '_relatorio-links.txt'), relatorio, 'utf8');
console.log(relatorio.split('\n').slice(0, 60).join('\n'));

process.exit(caixaErrada.length + quebrados.length > 0 ? 1 : 0);
