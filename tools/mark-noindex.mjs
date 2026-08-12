import fs from 'node:fs';
import path from 'node:path';
import { ESTRUTURAL } from './lib/owner.mjs';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');
const MARCA = 'data-pagefind-ignore';

// `latin1` nas duas pontas — ver Global Constraints do plano. Este script REESCREVE
// arquivo do acervo (`help/`), e `utf8` substituiria silenciosamente cada byte
// Windows-1252 solto por U+FFFD antes de gravar de volta. A marca injetada
// (`data-pagefind-ignore`) é ASCII puro, então a busca/substituição funciona igual
// sobre a string latin1 — não há acento envolvido que precise de conversão.
let feitos = 0, jaMarcados = 0, semBody = 0;
for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.html?$/i.test(nome) || !ESTRUTURAL.test(nome)) continue;

  const p = path.join(ACERVO, nome);
  const antes = fs.readFileSync(p, 'latin1');
  if (antes.includes(MARCA)) { jaMarcados++; continue; }
  if (!/<body[^>]*>/i.test(antes)) { semBody++; continue; }

  const depois = antes.replace(/<body([^>]*)>/i, (_, attrs) => `<body${attrs} ${MARCA}>`);
  fs.writeFileSync(p, depois, 'latin1');
  feitos++;
}
console.log(`marcados: ${feitos} | já marcados: ${jaMarcados} | sem <body>: ${semBody}`);
