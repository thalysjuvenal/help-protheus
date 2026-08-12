import fs from 'node:fs';
import path from 'node:path';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');

const DIR = fs.readdirSync(ACERVO, { withFileTypes: true })
  .find(d => d.isDirectory() && d.name.toLowerCase() === 'images')?.name;
if (!DIR) { console.log('sem diretório de imagens'); process.exit(0); }

const ALVO = /(?<=["'(])([Ii][Mm][Aa][Gg][Ee][Ss])\//g;

let tocados = 0, trocas = 0;
for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.(html?|css|js)$/i.test(nome)) continue;
  const p = path.join(ACERVO, nome);
  const antes = fs.readFileSync(p, 'utf8');
  const depois = antes.replace(ALVO, (inteiro, grafia) => {
    if (grafia === DIR) return inteiro;      // já correto: idempotência
    trocas++;
    return `${DIR}/`;
  });
  if (depois !== antes) { fs.writeFileSync(p, depois, 'utf8'); tocados++; }
}
console.log(`arquivos corrigidos: ${tocados} | referências reescritas: ${trocas}`);
