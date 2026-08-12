import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extrairRefs, normalizarRef } from '../lib/resolve-ref.mjs';

test('extrai href e src', () => {
  const html = '<link href="default.css"><img src="page.gif"><a href="x.htm">x</a>';
  assert.deepEqual(extrairRefs(html).sort(), ['default.css', 'page.gif', 'x.htm']);
});

test('aceita aspas simples e sem aspas', () => {
  assert.deepEqual(extrairRefs("<img src='a.gif'><img src=b.gif>").sort(), ['a.gif', 'b.gif']);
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
