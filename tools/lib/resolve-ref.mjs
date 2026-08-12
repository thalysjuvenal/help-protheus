// Só atributos COM aspas.
//
// O ramo sem aspas (`([^\s>]+)`) parece defensivo — o HTML 4 permite valor sem aspas — mas
// neste acervo ele só captura lixo. Medido no acervo inteiro: 1.877 casamentos sem aspas,
// dos quais **zero** parecem arquivo web (`.htm`, `.html`, `.gif`, `.jpg`, `.css`, `.js`).
// São fragmentos de JavaScript: `x.oSrc;`, `a[i];}}`, `x.src;` — o regex casa o `src =` de
// uma atribuição JS e leva junto o que vier depois. Cada um vira uma linha de "arquivo
// inexistente" no relatório, e 1.877 falsos positivos num gate de publicação corroem a
// confiança nele até ninguém mais ler a saída.
const REF = /\b(?:href|src|background)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

/** Coleta todos os href/src de um HTML. */
export function extrairRefs(html) {
  const achados = [];
  for (const m of html.matchAll(REF)) achados.push(m[1] ?? m[2] ?? '');
  return achados;
}

/** Reduz uma referência ao nome de arquivo local, ou null se não for local. */
export function normalizarRef(ref) {
  const r = String(ref).trim();
  if (r === '' || r.startsWith('#')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(r)) return null;   // http:, https:, mailto:, javascript:, data:

  const semAncora = r.split('#')[0].split('?')[0];
  if (semAncora === '') return null;

  try { return decodeURIComponent(semAncora); }
  catch { return semAncora; }
}
