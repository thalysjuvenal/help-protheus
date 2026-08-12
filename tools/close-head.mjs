import fs from 'node:fs';
import path from 'node:path';

const ACERVO = path.join(process.argv[2] ?? '.', 'help');

/**
 * Corrige, no acervo já publicado, o mesmo defeito que `tools/lib/transform.mjs` passou a
 * evitar em transformações futuras (ver comentário lá para o histórico completo).
 *
 * `transformTopic` é idempotente por desenho — um arquivo com o MARCADOR volta inalterado
 * — então rodar `transform-topics.mjs` de novo com a correção NÃO retroagia sobre os
 * ~34.000 tópicos já transformados na Task 7: eles já carregam o marcador e a função
 * devolve o HTML como está, sem `</head>`. Este script é o remendo cirúrgico equivalente a
 * `mark-noindex.mjs`: insere `</head>` explícito antes de `<body>` só onde falta, em
 * QUALQUER `.htm`/`.html` de `help/` — inclusive nos estruturais marcados com
 * data-pagefind-ignore, porque o mesmo parser do Pagefind que não localiza `<body>` sem
 * `</head>` também não localiza o atributo `data-pagefind-ignore` que fica nele.
 */
let fechados = 0, jaFechado = 0, semBody = 0;
for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.html?$/i.test(nome)) continue;

  const p = path.join(ACERVO, nome);
  // `latin1` nas duas pontas — ver Global Constraints. Este script reescreve arquivo do
  // acervo; a tag injetada (`</head>`) é ASCII puro, sem acento envolvido.
  const antes = fs.readFileSync(p, 'latin1');
  if (/<\/head>/i.test(antes)) { jaFechado++; continue; }
  if (!/<body[^>]*>/i.test(antes)) { semBody++; continue; }

  const depois = antes.replace(/<body([^>]*)>/i, (_, attrs) => `</head>\n<body${attrs}>`);
  fs.writeFileSync(p, depois, 'latin1');
  fechados++;
}
console.log(`</head> fechado: ${fechados} | já tinha </head>: ${jaFechado} | sem <body> (frameset): ${semBody}`);
