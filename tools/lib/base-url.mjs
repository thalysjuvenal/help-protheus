/** Dado o src do portal.js, devolve a URL base do site (sempre com barra final). */
export function baseDe(src) {
  const u = new URL(src);
  u.search = '';
  u.hash = '';
  u.pathname = u.pathname.replace(/[^/]*$/, '');
  return u.href;
}
