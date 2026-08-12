/** Regex canônico de arquivo estrutural do Help & Manual. Fonte única — importe daqui. */
export const ESTRUTURAL = /_(content|kwindex|ftsearch|head(er)?frame)(_dyn|_static)?\.html?$/i;

/**
 * Descobre a qual projeto um arquivo pertence, pelo prefixo REGISTRADO mais longo.
 *
 * Casar por `startsWith(codigo + '_')` não basta. Medido no acervo: há 42 pares em que o
 * código de um projeto é prefixo delimitado por underscore do código de outro
 * (`frta271` e `frta271_apo`, `mata950` e `mata950_estaduais`, `pcoa210` e `pcoa210_1`).
 * Um match ingênuo devolveria conteúdo do projeto errado — e isso passaria pelo critério
 * `topicoDefault inexistente: 0`, porque o arquivo existe. É um erro pior que 404, porque
 * é silencioso: o portal mostraria a rotina certa com o conteúdo de outra.
 */
export function donoDoArquivo(nomeArquivo, codigosRegistrados) {
  const base = nomeArquivo.toLowerCase().replace(/\.html?$/, '');
  let dono = null;
  for (let i = 0; i < base.length; i++) {
    if (base[i] === '_' && codigosRegistrados.has(base.slice(0, i))) dono = base.slice(0, i);
  }
  return dono;
}

/** Último recurso: um tópico que comprovadamente pertença a ESTE projeto. */
export function acharTopicoDoProjeto(codigo, nomes, codigosRegistrados) {
  const alvo = codigo.toLowerCase();
  return nomes.find(n =>
    /\.html?$/i.test(n) && !ESTRUTURAL.test(n)
    && donoDoArquivo(n, codigosRegistrados) === alvo) ?? null;
}
