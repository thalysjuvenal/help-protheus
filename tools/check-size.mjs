import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.argv[2] ?? '.';
const LIMITE = 1024 * 1024 * 1024;          // 1 GB, limite do GitHub Pages
// `.superpowers` é ignorado no .gitignore e nunca é commitado (verificado com
// `git ls-files`), logo nunca é publicado — sem essa exclusão, artefatos de
// review acumulados ali (ex.: um diff de 112 MB gerado pela skill de code
// review) derrubam o gate por um arquivo que jamais chega ao GitHub Pages.
const IGNORAR = new Set(['.git', 'node_modules', 'tools', 'docs', '.superpowers']);

let total = 0, arquivos = 0, maior = { nome: '', tamanho: 0 };

(function andar(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (dir === RAIZ && IGNORAR.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { andar(p); continue; }
    const t = fs.statSync(p).size;
    total += t; arquivos++;
    if (t > maior.tamanho) maior = { nome: p, tamanho: t };
  }
})(RAIZ);

console.log(`arquivos publicados: ${arquivos}`);
console.log(`tamanho total: ${(total / 1048576).toFixed(1)} MB (limite 1024 MB)`);
console.log(`maior arquivo: ${maior.nome} — ${(maior.tamanho / 1048576).toFixed(1)} MB (limite por arquivo: 100 MB)`);

const falhou = total > LIMITE || maior.tamanho > 100 * 1048576;
process.exit(falhou ? 1 : 0);
