const REF = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;

/** Coleta todos os href/src de um HTML. */
export function extrairRefs(html) {
  const achados = [];
  for (const m of html.matchAll(REF)) achados.push(m[1] ?? m[2] ?? m[3] ?? '');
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
