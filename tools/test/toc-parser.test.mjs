import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseToc } from '../lib/toc-parser.mjs';

const html = fs.readFileSync(new URL('./fixtures/agra630_content_dyn.html', import.meta.url), 'utf8');

test('monta a árvore do agra630 com a hierarquia correta', () => {
  const arvore = parseToc(html);
  assert.equal(arvore.length, 1);

  const raiz = arvore[0];
  assert.equal(raiz.titulo, 'Romaneio de Classificação');
  assert.equal(raiz.href, null, 'nó de pasta não tem href');
  assert.equal(raiz.filhos.length, 2);

  assert.equal(raiz.filhos[0].titulo, 'Romaneio de Classificação');
  assert.equal(raiz.filhos[0].href, 'agra630_romaneio_de_classificacao.htm');
  assert.equal(raiz.filhos[0].filhos.length, 0);

  assert.equal(raiz.filhos[1].titulo, 'Dados Técnicos');
  assert.equal(raiz.filhos[1].href, null);
  assert.equal(raiz.filhos[1].filhos[0].titulo, 'Tabelas');
  assert.equal(raiz.filhos[1].filhos[0].href, 'agra630_tabelas.htm');
});

test('href javascript vira nó de pasta', () => {
  const trecho = '<a id="a3" href="javascript:void(0)" onclick="x"><span id="s3" class="heading1">Pasta</span></a>';
  const [no] = parseToc(trecho);
  assert.equal(no.href, null);
  assert.equal(no.titulo, 'Pasta');
});

test('nó órfão (pai ausente) é promovido a raiz em vez de descartado', () => {
  const trecho = '<a id="a9.4" href="x.htm" target="hmcontent"><span id="s9.4" class="heading2">Órfão</span></a>';
  const arvore = parseToc(trecho);
  assert.equal(arvore.length, 1);
  assert.equal(arvore[0].titulo, 'Órfão');
});

test('HTML sem entradas devolve array vazio', () => {
  assert.deepEqual(parseToc('<html><body>nada</body></html>'), []);
});
