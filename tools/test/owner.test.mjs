import { test } from 'node:test';
import assert from 'node:assert/strict';
import { donoDoArquivo, acharTopicoDoProjeto, ESTRUTURAL } from '../lib/owner.mjs';

const REG = new Set(['frta271', 'frta271_apo', 'mata950', 'mata950_estaduais', 'agra630']);

test('dono é o prefixo registrado mais longo, não o mais curto', () => {
  assert.equal(donoDoArquivo('frta271_apo_calculo.htm', REG), 'frta271_apo');
  assert.equal(donoDoArquivo('mata950_estaduais_regras.htm', REG), 'mata950_estaduais');
});

test('arquivo do próprio projeto resolve para ele', () => {
  assert.equal(donoDoArquivo('frta271_atendimento.htm', REG), 'frta271');
  assert.equal(donoDoArquivo('agra630_tabelas.htm', REG), 'agra630');
});

test('arquivo sem projeto registrado não tem dono', () => {
  assert.equal(donoDoArquivo('desconhecido_x.htm', REG), null);
});

test('acharTopicoDoProjeto NUNCA devolve arquivo de outro projeto', () => {
  const nomes = ['frta271_apo_calculo.htm', 'frta271_atendimento.htm'];
  assert.equal(acharTopicoDoProjeto('frta271', nomes, REG), 'frta271_atendimento.htm');
  // Sem tópico próprio, devolve null em vez do arquivo do vizinho.
  assert.equal(acharTopicoDoProjeto('frta271', ['frta271_apo_calculo.htm'], REG), null);
});

test('acharTopicoDoProjeto ignora arquivos estruturais', () => {
  const nomes = ['agra630_content_dyn.html', 'agra630_headframe.html',
                 'agra630_headerframe.html', 'agra630_kwindex_static.html', 'agra630_tabelas.htm'];
  assert.equal(acharTopicoDoProjeto('agra630', nomes, REG), 'agra630_tabelas.htm');
});

test('ESTRUTURAL casa as duas grafias de headframe', () => {
  assert.ok(ESTRUTURAL.test('x_headframe.html'));
  assert.ok(ESTRUTURAL.test('x_headerframe.html'));
  assert.ok(ESTRUTURAL.test('x_content_dyn.html'));
  assert.ok(!ESTRUTURAL.test('x_tabelas.htm'));
});
