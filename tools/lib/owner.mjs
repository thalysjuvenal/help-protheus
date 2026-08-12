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

  // O nome inteiro sendo um código registrado é o match mais longo possível, e precisa
  // ser testado ANTES do laço: o laço só enxerga prefixos seguidos de `_`, então um
  // arquivo como `frta271_apo.htm` (o frameset do projeto `frta271_apo`) seria atribuído
  // a `frta271` — devolvendo ao vizinho o conteúdo de outro projeto, que é justamente o
  // vazamento silencioso que esta função existe para impedir. Medido: 29 arquivos do
  // acervo caem neste caso (`mata950_estaduais.htm`, `pcoa210_1.htm`, …).
  if (codigosRegistrados.has(base)) return base;

  let dono = null;
  for (let i = 0; i < base.length; i++) {
    if (base[i] === '_' && codigosRegistrados.has(base.slice(0, i))) dono = base.slice(0, i);
  }
  return dono;
}

/**
 * Identidade neutra para conteúdo órfão — arquivo que não pertence a projeto registrado.
 *
 * O código sai do prefixo até o primeiro `_`, e isso é seguro AQUI por um motivo que não é
 * óbvio e precisa estar escrito: `donoDoArquivo` já testou esse exato candidato — o laço
 * percorre todo prefixo delimitado por `_`, inclusive o mais curto — e o rejeitou. Se ele
 * tivesse casado, a função teria devolvido dono e este caminho nem seria alcançado. Logo o
 * código produzido aqui **não pode** colidir com uma rotina registrada.
 *
 * Este comentário existe porque o projeto já teve três defeitos da família "identidade
 * resolvida por prefixo ingênuo", e um leitor futuro veria aqui exatamente o corte que o
 * docblock de `donaDe` chama de errado. A diferença é a pré-condição, não o corte.
 */
export function identidadeNeutra(nomeArquivo) {
  return {
    codigo: nomeArquivo.replace(/\.html?$/i, '').split('_')[0].toUpperCase(),
    modulo: 'Outros',
    tipo: 'Outros',
  };
}

/** Último recurso: um tópico que comprovadamente pertença a ESTE projeto. */
export function acharTopicoDoProjeto(codigo, nomes, codigosRegistrados) {
  const alvo = codigo.toLowerCase();
  return nomes.find(n => {
    const base = n.toLowerCase().replace(/\.html?$/, '');
    // `<codigo>.htm`/`.html` é sempre o frameset de entrada do projeto — o mesmo
    // arquivo que acharFrameset() já usa para extrair defaulttopic — nunca um tópico
    // de conteúdo real. Desde que donoDoArquivo resolve o nome inteiro para si mesmo
    // (necessário para não atribuir `frta271_apo.htm` ao vizinho `frta271`), esse
    // mesmo arquivo bateria como "dono = codigo" para o PRÓPRIO projeto também — e
    // sem esta exclusão o fallback devolveria o esqueleto <frameset> como se fosse
    // conteúdo. Medido: 75 rotinas do acervo caíam nisso (tafa001, agra608, ...).
    return /\.html?$/i.test(n) && !ESTRUTURAL.test(n) && base !== alvo
      && donoDoArquivo(n, codigosRegistrados) === alvo;
  }) ?? null;
}
