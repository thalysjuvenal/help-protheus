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
