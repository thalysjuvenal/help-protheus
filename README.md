# Help Protheus — Acervo

Preservação do Help do TOTVS Protheus, originalmente distribuído em formato
Help & Manual e **descontinuado pela TOTVS**. Republicado como site estático
apenas para consulta e arquivo.

Todos os direitos sobre o texto e as imagens permanecem da TOTVS.
O conteúdo não é atualizado e pode não corresponder às versões atuais do produto.

## Estrutura

- `help/` — acervo original (~34 mil tópicos), conteúdo preservado
- `data/` — metadados extraídos: `routines.json` e `toc/<rotina>.json`
- `pagefind/` — índice de busca em texto completo (gerado)
- `tools/` — scripts de build e verificação
- `index.html`, `browse.html`, `portal.css`, `portal.js` — portal

## Reconstruir

```bash
npm install
node tools/extract-metadata.mjs .    # metadados
node tools/transform-topics.mjs .    # injeção no acervo (idempotente)
npm run index                        # índice Pagefind
npm test && npm run check            # gates
```

**`extract-metadata.mjs` deixou de ser idempotente ponta a ponta depois que
`restructure.mjs` roda uma vez.** O script lê `var defaulttopic` do frameset original de
cada rotina; depois que `restructure.mjs` converte esses framesets em páginas de
redirect, esse marcador não existe mais, e a extração cai no fallback (primeiro `href`
do sumário), que nem sempre é o mesmo tópico. Medido: uma reextração completa hoje muda
`topicoDefault` em 77 rotinas e descarta 1 (`INTEGRACAO_COM_INTELLECTOR`) em relação ao
`routines.json` já commitado. Se `routines.json` precisar ser regenerado no futuro,
revise o diff rotina a rotina antes de commitar — não confie cegamente no resultado como
seria seguro fazer antes da primeira execução de `restructure.mjs`.

## `tools/restructure.mjs` — não rode de novo

Este script é de **execução única**: ele já rodou e moveu o acervo para `help/`,
convertendo framesets em páginas de redirect. A lista `PORTAL`/`PASTAS_PORTAL` que
protege arquivos do portal contra o passo 1 (mover tudo que não é acervo para `help/`)
só conhece os arquivos que existiam **antes** do portal ser construído — três dotfiles.
Ela não protege `index.html`, `browse.html`, `portal.css`, `portal.js`, `README.md` nem
`package.json`, que passaram a existir depois. Rodar `restructure.mjs` de novo hoje
moveria esses seis arquivos para dentro de `help/`, quebrando o portal.
