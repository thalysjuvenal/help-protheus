import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extrairRefs, normalizarRef } from '../lib/resolve-ref.mjs';

test('extrai href e src', () => {
  const html = '<link href="default.css"><img src="page.gif"><a href="x.htm">x</a>';
  assert.deepEqual(extrairRefs(html).sort(), ['default.css', 'page.gif', 'x.htm']);
});

test('aceita aspas simples', () => {
  assert.deepEqual(extrairRefs("<img src='a.gif'>"), ['a.gif']);
});

test('extrai background — mesmo tipo de atributo de link que href/src', () => {
  assert.deepEqual(extrairRefs('<table background="images/topo_fundo.gif">'), ['images/topo_fundo.gif']);
});

test('IGNORA atributo sem aspas — no acervo é só fragmento de JavaScript', () => {
  // Medido no acervo inteiro: 1.877 casamentos sem aspas, ZERO parecendo arquivo web.
  // O que o ramo sem aspas pegava era `src = x.oSrc;` e afins, virando falso positivo.
  assert.deepEqual(extrairRefs('<script>if (x.src = y.oSrc; ) {}</script>'), []);
  assert.deepEqual(extrairRefs('<img src=b.gif>'), []);
});

test('descarta esquemas não-locais e âncoras', () => {
  assert.equal(normalizarRef('http://x.com/a.htm'), null);
  assert.equal(normalizarRef('https://x.com/a.htm'), null);
  assert.equal(normalizarRef('mailto:a@b.com'), null);
  assert.equal(normalizarRef('javascript:void(0)'), null);
  assert.equal(normalizarRef('#topo'), null);
  assert.equal(normalizarRef(''), null);
});

test('remove query e âncora', () => {
  assert.equal(normalizarRef('a.htm?toc=0'), 'a.htm');
  assert.equal(normalizarRef('a.htm#secao'), 'a.htm');
  assert.equal(normalizarRef('a.htm?x=1#y'), 'a.htm');
});

test('decodifica percent-encoding', () => {
  assert.equal(normalizarRef('n%C3%ADvel.jpg'), 'nível.jpg');
  assert.equal(normalizarRef('a%20b.htm'), 'a b.htm');
});

test('preserva a caixa original', () => {
  assert.equal(normalizarRef('AGRA630.htm'), 'AGRA630.htm');
});

test('percent-encoding inválido não lança', () => {
  assert.equal(normalizarRef('a%zz.htm'), 'a%zz.htm');
});
