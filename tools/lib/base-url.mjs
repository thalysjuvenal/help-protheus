/**
 * Dado o src do portal.js, devolve a URL base do site (sempre com barra final).
 *
 * `base` espelha o segundo argumento que o navegador usa implicitamente ao resolver
 * `script.src` contra `location.href` — necessário para que esta cópia testada não
 * divirja da cópia embutida em portal.js (ver comentário de sincronia lá).
 */
export function baseDe(src, base) {
  const u = new URL(src, base);
  u.search = '';
  u.hash = '';
  u.pathname = u.pathname.replace(/[^/]*$/, '');
  return u.href;
}
