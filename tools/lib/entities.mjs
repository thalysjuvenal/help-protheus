const NOMEADAS = {
  nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú',
  atilde: 'ã', otilde: 'õ', ccedil: 'ç', acirc: 'â', ecirc: 'ê',
  ocirc: 'ô', agrave: 'à', uuml: 'ü',
};

/** Converte entidades HTML em texto e normaliza espaços. */
export function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, nome) => {
      const k = nome.toLowerCase();
      return Object.prototype.hasOwnProperty.call(NOMEADAS, k) ? NOMEADAS[k] : m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}
