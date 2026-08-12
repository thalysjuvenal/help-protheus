import fs from 'node:fs';
import path from 'node:path';
import { sanitizeName } from './lib/sanitize-name.mjs';

const raiz = process.argv[2] ?? '.';
const arquivos = fs.readdirSync(raiz, { withFileTypes: true })
  .filter(d => d.isFile())
  .map(d => d.name);

// Índice de nomes reais para reescrita de referências.
const renomeados = new Map();
for (const nome of arquivos) {
  const novo = sanitizeName(nome);
  if (novo !== nome) renomeados.set(nome, novo);
}

if (renomeados.size === 0) {
  console.log('nada a renomear');
  process.exit(0);
}

// 1) Renomeia no disco.
for (const [de, para] of renomeados) {
  if (fs.existsSync(path.join(raiz, para)) && de.toLowerCase() !== para.toLowerCase()) {
    throw new Error(`colisão ao renomear ${de} → ${para}`);
  }
  fs.renameSync(path.join(raiz, de), path.join(raiz, para));
}

// 2) Reescreve referências em todos os HTML/JS.
//
// `latin1`, não `utf8`, nas duas pontas — o mesmo vetor que corrompeu 614 arquivos em
// transform-topics.mjs. `latin1` mapeia byte↔caractere um-para-um e é lossless para
// qualquer byte; os nomes buscados (`de`/`para`) são sempre ASCII, então a busca e a
// substituição funcionam igual sobre a string latin1 e o resto do arquivo é preservado
// byte a byte.
const alvos = fs.readdirSync(raiz).filter(f => /\.(html?|js|css)$/i.test(f));
let tocados = 0;
for (const alvo of alvos) {
  const p = path.join(raiz, alvo);
  let txt = fs.readFileSync(p, 'latin1');
  const original = txt;
  for (const [de, para] of renomeados) {
    if (!txt.includes(de) && !txt.includes(encodeURI(de))) continue;
    txt = txt.split(de).join(para).split(encodeURI(de)).join(para);
  }
  if (txt !== original) { fs.writeFileSync(p, txt, 'latin1'); tocados++; }
}

console.log(`renomeados: ${renomeados.size} | arquivos com referência atualizada: ${tocados}`);
for (const [de, para] of renomeados) console.log(`  ${de} → ${para}`);
