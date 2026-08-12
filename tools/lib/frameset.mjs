import { decodeEntities } from './entities.mjs';

/** Lê o tópico default declarado no frameset de entrada do projeto.
 *
 * Extrai o valor da variável JavaScript `defaulttopic` que aponta para o
 * arquivo HTML principal de cada rotina.
 *
 * @param {string} html - Conteúdo HTML do frameset
 * @returns {string|null} Nome do arquivo .htm ou null se não encontrado
 */
export function extractDefaultTopic(html) {
  const m = html.match(/var\s+defaulttopic\s*=\s*"([^"]+)"/);
  return m ? m[1] : null;
}

/** Lê o <title> do HTML e devolve o texto limpo e normalizado.
 *
 * Extrai o conteúdo da tag <title>, decodifica entidades HTML (incluindo
 * &nbsp;, acentuação, etc.), normaliza espaços em branco, e remove
 * espaços nas extremidades.
 *
 * @param {string} html - Conteúdo HTML
 * @returns {string|null} Título normalizado ou null se não encontrado ou vazio
 */
export function extractTitle(html) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!m) return null;
  const t = decodeEntities(m[1]);
  return t === '' ? null : t;
}
