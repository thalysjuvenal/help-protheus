import { test } from 'node:test';
import assert from 'node:assert/strict';
import { donoDoArquivo, acharTopicoDoProjeto, identidadeNeutra, ESTRUTURAL } from '../lib/owner.mjs';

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

test('nome que É exatamente um código registrado pertence a ele, não ao irmão curto', () => {
  assert.equal(donoDoArquivo('frta271_apo.htm', REG), 'frta271_apo');
  assert.equal(donoDoArquivo('mata950_estaduais.htm', REG), 'mata950_estaduais');
});

test('acharTopicoDoProjeto NUNCA devolve arquivo de outro projeto', () => {
  const nomes = ['frta271_apo_calculo.htm', 'frta271_atendimento.htm'];
  assert.equal(acharTopicoDoProjeto('frta271', nomes, REG), 'frta271_atendimento.htm');
  // Sem tópico próprio, devolve null em vez do arquivo do vizinho.
  assert.equal(acharTopicoDoProjeto('frta271', ['frta271_apo_calculo.htm'], REG), null);
  assert.equal(acharTopicoDoProjeto('frta271', ['frta271_apo.htm'], REG), null);
});

test('acharTopicoDoProjeto ignora arquivos estruturais', () => {
  const nomes = ['agra630_content_dyn.html', 'agra630_headframe.html',
                 'agra630_headerframe.html', 'agra630_kwindex_static.html', 'agra630_tabelas.htm'];
  assert.equal(acharTopicoDoProjeto('agra630', nomes, REG), 'agra630_tabelas.htm');
});

test('acharTopicoDoProjeto nunca devolve o próprio frameset do projeto como "tópico"', () => {
  // `<codigo>.htm`/`.html` é sempre o frameset de entrada (o mesmo arquivo que
  // acharFrameset() já localiza para extrair defaulttopic) — nunca conteúdo real.
  // Desde que donoDoArquivo passou a resolver o nome inteiro para si mesmo (o fix do
  // caso `frta271_apo.htm`), esse mesmo arquivo bate como "dono = agra630" quando o
  // candidato é literalmente `agra630.htm`, e ESTRUTURAL não o cobre (só cobre os
  // sufixos _content/_kwindex/_ftsearch/_head(er)?frame). Sem esta exclusão extra,
  // o fallback devolveria o esqueleto <frameset> como se fosse o tópico da rotina.
  assert.equal(acharTopicoDoProjeto('agra630', ['agra630.htm', 'agra630_tabelas.htm'], REG),
    'agra630_tabelas.htm');
  assert.equal(acharTopicoDoProjeto('agra630', ['agra630.htm'], REG), null);
});

test('identidadeNeutra devolve código do prefixo e categoria Outros', () => {
  assert.deepEqual(identidadeNeutra('gfea019_tabelas.htm'),
    { codigo: 'GFEA019', modulo: 'Outros', tipo: 'Outros' });
});

test('identidadeNeutra NUNCA colide com projeto registrado (propriedade de segurança)', () => {
  // A propriedade: para todo nome cujo dono é null, o código neutro não está registrado.
  // Ela vale porque `donoDoArquivo` já testou e rejeitou esse mesmo prefixo. Este teste
  // é o que impede alguém de "otimizar" o fallback e reintroduzir colisão silenciosa.
  const orfaos = ['gfea019_tabelas.htm', 'xyz_x.htm', 'frta271x_y.htm',
                  'mata950x_a.htm', 'desconhecido.htm', 'agra630x_b.htm'];
  for (const n of orfaos) {
    assert.equal(donoDoArquivo(n, REG), null, `${n} deveria ser órfão neste fixture`);
    assert.ok(!REG.has(identidadeNeutra(n).codigo.toLowerCase()),
      `${n} produziu código registrado: ${identidadeNeutra(n).codigo}`);
  }
});

test('ESTRUTURAL casa as duas grafias de headframe', () => {
  assert.ok(ESTRUTURAL.test('x_headframe.html'));
  assert.ok(ESTRUTURAL.test('x_headerframe.html'));
  assert.ok(ESTRUTURAL.test('x_content_dyn.html'));
  assert.ok(!ESTRUTURAL.test('x_tabelas.htm'));
});
