import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeEntities } from '../lib/entities.mjs';

test('decodifica nbsp e apara', () => {
  assert.equal(decodeEntities('Romaneio de Classificação&nbsp;'), 'Romaneio de Classificação');
});

test('decodifica entidades nomeadas', () => {
  assert.equal(decodeEntities('Help &amp; Manual'), 'Help & Manual');
  assert.equal(decodeEntities('&lt;b&gt;'), '<b>');
  assert.equal(decodeEntities('&quot;x&quot;'), '"x"');
});

test('decodifica entidades numéricas decimais e hexadecimais', () => {
  assert.equal(decodeEntities('Manuten&#231;&#227;o'), 'Manutenção');
  assert.equal(decodeEntities('Manuten&#xE7;&#xE3;o'), 'Manutenção');
});

test('colapsa espaços internos', () => {
  assert.equal(decodeEntities('Dados&nbsp;&nbsp;Técnicos'), 'Dados Técnicos');
});

test('é idempotente sobre texto já limpo', () => {
  assert.equal(decodeEntities('Tabelas'), 'Tabelas');
});
