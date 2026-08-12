/**
 * Normaliza um nome de arquivo para uso seguro em URL, preservando acentos e caixa.
 *
 * Troca APENAS sequências de espaço por um hífen. Parênteses, til e underscores são
 * caracteres válidos em URL e ficam intactos de propósito: normalizá-los renomearia
 * 238 arquivos sem necessidade e produziria 40 colisões com irmãos quase homônimos que
 * já existem no acervo (`eical100_.htm` colidiria com `eical100.htm`, que é outro
 * documento). O hífen, e não o underscore, porque dois dos 21 nomes com espaço têm
 * irmão idêntico a menos do separador — com underscore eles colidiriam, e verificamos
 * que são documentos de conteúdo diferente, ambos referenciados por outras páginas.
 */
export function sanitizeName(name) {
  return name.replace(/\s+/g, '-');
}
