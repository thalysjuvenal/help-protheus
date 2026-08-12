import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeName } from '../lib/sanitize-name.mjs';

test('troca espaço por hífen', () => {
  assert.equal(sanitizeName('sigaeec_fluxo macro.jpg'), 'sigaeec_fluxo-macro.jpg');
  assert.equal(sanitizeName('sigapcp_fl_pcp_ 2.jpg'), 'sigapcp_fl_pcp_-2.jpg');
});

test('colapsa sequência de espaços num único hífen', () => {
  assert.equal(sanitizeName('a   b.htm'), 'a-b.htm');
});

test('espaço antes da extensão vira hífen', () => {
  assert.equal(sanitizeName('plsr063 .htm'), 'plsr063-.htm');
});

test('NÃO toca em parênteses, til nem underscores — são válidos em URL', () => {
  assert.equal(sanitizeName('Help_button (2).gif'), 'Help_button-(2).gif');
  assert.equal(sanitizeName('FI6B01~1.HTM'), 'FI6B01~1.HTM');
  assert.equal(sanitizeName('eical100_.htm'), 'eical100_.htm');
  assert.equal(sanitizeName('atfa010_13___adiantamento_gerencial.htm'),
               'atfa010_13___adiantamento_gerencial.htm');
});

test('preserva acentos e caixa', () => {
  assert.equal(sanitizeName('plsa800e940_nível de pesquisa.jpg'), 'plsa800e940_nível-de-pesquisa.jpg');
});

test('é idempotente', () => {
  const once = sanitizeName('teywp9.vsd fluxo 2.jpg');
  assert.equal(sanitizeName(once), once);
});
