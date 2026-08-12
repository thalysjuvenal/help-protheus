import fs from 'node:fs';

// Mapa curado de prefixo para nome do módulo Protheus
const MODULOS = JSON.parse(fs.readFileSync(new URL('../modules.json', import.meta.url), 'utf8'));

// Mapa de 4ª letra para tipo de rotina
const TIPOS = { A: 'Atualizações', R: 'Relatórios', M: 'Miscelânea' };

/** Deriva módulo e tipo a partir do código da rotina, seguindo a convenção Protheus.
 *
 * Convenção Protheus:
 * - Primeiras 3 letras: prefixo do módulo (e.g., MAT, FIN, AGR)
 * - 4ª letra: tipo de rotina (A = Atualizações, R = Relatórios, M = Miscelânea)
 *
 * @param {string} codigo - Código da rotina (e.g., "MATA010", "finr200", "agra630")
 * @returns {{prefixo: string, modulo: string, tipo: string}} Classificação com prefixo sempre MAIÚSCULO
 *
 * Garante:
 * - Nunca lança exceção
 * - Prefixo desconhecido => modulo = 'Outros'
 * - Tipo desconhecido (4ª letra ausente ou não mapeada) => tipo = 'Outros'
 */
export function classify(codigo) {
  const c = String(codigo).toUpperCase();
  const prefixo = c.slice(0, 3);

  return {
    prefixo,
    modulo: MODULOS[prefixo] ?? 'Outros',
    tipo: TIPOS[c[3]] ?? 'Outros',
  };
}
