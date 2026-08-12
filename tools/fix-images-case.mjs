import fs from 'node:fs';
import path from 'node:path';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');

const DIR = fs.readdirSync(ACERVO, { withFileTypes: true })
  .find(d => d.isDirectory() && d.name.toLowerCase() === 'images')?.name;
if (!DIR) { console.log('sem diretório de imagens'); process.exit(0); }

const ALVO = /(?<=["'(])([Ii][Mm][Aa][Gg][Ee][Ss])([\\/])/g;

// Lê/grava como 'latin1' (mapeamento 1:1 byte↔code-unit), não 'utf8'. Vários arquivos do
// acervo declaram charset=UTF-8 mas contêm bytes altos isolados que não são UTF-8 válido
// (herança do export original em Windows). Ler como 'utf8' decodifica esses bytes inválidos
// como U+FFFD (replacement character) silenciosamente, e gravar de volta como 'utf8' baseia
// essa corrupção nos bytes do arquivo — mudando conteúdo muito além do href/src/background
// que o script pretende tocar. Como o padrão buscado (ALVO) e o texto de substituição (DIR)
// são puro ASCII, o round-trip em 'latin1' produz o mesmo resultado para eles e preserva
// byte a byte qualquer trecho do arquivo que a substituição não tocar.
let tocados = 0, trocas = 0;
for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.(html?|css|js)$/i.test(nome)) continue;
  const p = path.join(ACERVO, nome);
  const antes = fs.readFileSync(p, 'latin1');
  const depois = antes.replace(ALVO, (inteiro, grafia, sep) => {
    if (grafia === DIR && sep === '/') return inteiro;   // já correto: idempotência
    trocas++;
    return `${DIR}/`;
  });
  if (depois !== antes) { fs.writeFileSync(p, depois, 'latin1'); tocados++; }
}
console.log(`arquivos corrigidos: ${tocados} | referências reescritas: ${trocas}`);
