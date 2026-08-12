export const MARCADOR = '<!--portal-v1-->';

const REDIRECT = /<!-- Redirect browser to frame page[\s\S]*?<\/script>\s*/i;

const escapar = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * Prepara um tópico do Help & Manual para o portal.
 * Função pura e idempotente: um arquivo já marcado volta inalterado.
 *
 * A âncora real é `<body>`, não `</head>`. Medido no acervo: 97% dos alvos da Task 7 vêm
 * da forma antiga do export do Help & Manual, que nunca fecha `<head>` — vai direto de
 * `<link>` para `<body>`. Quando `</head>` existe, a injeção usa esse ponto; quando não
 * existe, injeta logo antes de `<body>` E fecha `</head>` explicitamente ali. O navegador
 * já tratava a ausência como parte do head implícito e não muda de comportamento — mas o
 * parser HTML do Pagefind (Task 11) não sintetiza esse fechamento como o navegador faz:
 * sem `</head>` explícito ele nunca reconhece onde o `<body>` começa e descarta a página
 * inteira da busca, silenciosamente e sem aviso. Medido: com a injeção antiga (sem fechar
 * `</head>`), o Pagefind indexava 713 de ~36.000 tópicos de conteúdo — os únicos 3% que já
 * vinham com `</head>` do próprio Help & Manual. Framesets nunca têm `<body>` — usam
 * `<frameset>` — e por isso lançam aqui em vez de serem tratados como conteúdo.
 */
export function transformTopic(html, { rotina, modulo, tipo }) {
  if (html.includes(MARCADOR)) return html;

  if (!/<body[^>]*>/i.test(html)) throw new Error(`tópico sem <body>: ${rotina}`);

  let out = html.replace(REDIRECT, '');

  const injecao = MARCADOR
    + '<meta name="viewport" content="width=device-width,initial-scale=1" />'
    + '<link type="text/css" rel="stylesheet" href="../portal.css" />'
    + `<script defer src="../portal.js" data-rotina="${escapar(rotina)}"></script>`;

  out = /<\/head>/i.test(out)
    ? out.replace(/<\/head>/i, injecao + '</head>')
    : out.replace(/<body([^>]*)>/i, (_, attrs) => injecao + `</head>\n<body${attrs}>`);

  const atributos = ` data-pagefind-filter="modulo:${escapar(modulo)},tipo:${escapar(tipo)}"`
    + ` data-pagefind-meta="rotina:${escapar(String(rotina).toUpperCase())}"`;

  out = out.replace(/<body([^>]*)>/i, (_, attrs) => `<body${attrs}${atributos}>`);

  return out;
}
