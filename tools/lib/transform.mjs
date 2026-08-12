export const MARCADOR = '<!--portal-v1-->';

const REDIRECT = /<!-- Redirect browser to frame page[\s\S]*?<\/script>\s*/i;

const escapar = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * Prepara um tópico do Help & Manual para o portal.
 * Função pura e idempotente: um arquivo já marcado volta inalterado.
 */
export function transformTopic(html, { rotina, modulo, tipo }) {
  if (html.includes(MARCADOR)) return html;

  const fimHead = html.search(/<\/head>/i);
  if (fimHead === -1) throw new Error(`tópico sem </head>: ${rotina}`);

  let out = html.replace(REDIRECT, '');

  const injecao = MARCADOR
    + '<meta name="viewport" content="width=device-width,initial-scale=1" />'
    + '<link type="text/css" rel="stylesheet" href="../portal.css" />'
    + `<script defer src="../portal.js" data-rotina="${escapar(rotina)}"></script>`;

  out = out.replace(/<\/head>/i, injecao + '</head>');

  const atributos = ` data-pagefind-filter="modulo:${escapar(modulo)},tipo:${escapar(tipo)}"`
    + ` data-pagefind-meta="rotina:${escapar(String(rotina).toUpperCase())}"`;

  out = out.replace(/<body([^>]*)>/i, (_, attrs) => `<body${attrs}${atributos}>`);

  return out;
}
