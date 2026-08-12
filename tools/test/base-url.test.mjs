import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baseDe } from '../lib/base-url.mjs';

test('resolve base a partir de portal.js na raiz do projeto', () => {
  assert.equal(baseDe('https://u.github.io/repo/portal.js'), 'https://u.github.io/repo/');
});

test('descarta query string', () => {
  assert.equal(baseDe('https://u.github.io/repo/portal.js?v=1'), 'https://u.github.io/repo/');
});

test('resolve src relativo contra a base — o caso de um tópico dentro de help/', () => {
  assert.equal(baseDe('../portal.js', 'https://u.github.io/repo/help/agra630_tabelas.htm'),
    'https://u.github.io/repo/');
  assert.equal(baseDe('portal.js', 'https://u.github.io/repo/index.html'),
    'https://u.github.io/repo/');
});

test('funciona em domínio raiz', () => {
  assert.equal(baseDe('https://exemplo.com/portal.js'), 'https://exemplo.com/');
});

test('funciona em file://', () => {
  assert.equal(baseDe('file:///Users/x/portuguese/portal.js'), 'file:///Users/x/portuguese/');
});
