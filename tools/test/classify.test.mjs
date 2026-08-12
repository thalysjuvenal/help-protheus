import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify } from '../lib/classify.mjs';

test('classifica rotina de atualização', () => {
  assert.deepEqual(classify('MATA010'), { prefixo: 'MAT', modulo: 'Materiais / Compras', tipo: 'Atualizações' });
});

test('classifica relatório', () => {
  assert.equal(classify('MATR100').tipo, 'Relatórios');
  assert.equal(classify('FINR200').modulo, 'Financeiro');
});

test('classifica miscelânea', () => {
  assert.equal(classify('GPEM601').tipo, 'Miscelânea');
});

test('aceita código em minúsculo', () => {
  assert.deepEqual(classify('agra630'), { prefixo: 'AGR', modulo: 'Agroindústria', tipo: 'Atualizações' });
});

test('prefixo desconhecido cai em Outros sem lançar', () => {
  assert.deepEqual(classify('ZZZX999'), { prefixo: 'ZZZ', modulo: 'Outros', tipo: 'Outros' });
});

test('código curto não quebra', () => {
  assert.deepEqual(classify('U'), { prefixo: 'U', modulo: 'Outros', tipo: 'Outros' });
});

test('LOJA vira módulo de lojas com tipo Atualizações', () => {
  assert.deepEqual(classify('LOJA010'), { prefixo: 'LOJ', modulo: 'Controle de Lojas', tipo: 'Atualizações' });
});
