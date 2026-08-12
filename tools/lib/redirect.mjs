// Extraído de restructure.mjs (Task 6) para ser reutilizável sem reexecutar o script inteiro.
// restructure.mjs é de execução única — importá-lo diretamente dispararia de novo os passos
// 1–4 (mover arquivos, podar órfãos) por conta dos efeitos colaterais no topo do módulo. Este
// arquivo isola só a função pura de geração de HTML, para que correções pontuais de redirect
// (como o fix de NFC de CTBR402/GPER440) produzam bytes idênticos aos das outras 6.375 páginas.

const escaparHtml = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Página de redirecionamento que substitui um frameset. Fora da busca, por `data-pagefind-ignore`. */
export function redirectHtml(titulo, destino) {
  const t = escaparHtml(titulo), d = escaparHtml(destino);
  return `﻿<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${t}</title>
<link rel="canonical" href="${d}" />
<meta http-equiv="refresh" content="0; url=${d}" />
<script>location.replace(new URL(${JSON.stringify(destino)}, location.href).href);</script>
</head><body data-pagefind-ignore><p>Redirecionando para <a href="${d}">${t}</a>…</p></body></html>
`;
}
