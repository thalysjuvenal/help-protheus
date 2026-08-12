import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractDefaultTopic, extractTitle } from '../lib/frameset.mjs';

const FRAMESET = `<html><head><title>agra630</title>
<script type="text/javascript" src="agra630_navigation.js"></script>
<script type="text/javascript">
<!--
var defaulttopic="agra630_romaneio_de_classificacao.htm";
if (top.location.href.lastIndexOf("?") > 0) defaulttopic=top.location.href;
//-->
</script></head></html>`;

test('extrai o tópico default do frameset', () => {
  assert.equal(extractDefaultTopic(FRAMESET), 'agra630_romaneio_de_classificacao.htm');
});

test('devolve null quando não há defaulttopic', () => {
  assert.equal(extractDefaultTopic('<html><head></head></html>'), null);
});

test('extrai título limpando nbsp', () => {
  assert.equal(extractTitle('<title>Romaneio de Classificação&nbsp;</title>'), 'Romaneio de Classificação');
});

test('título multilinha é normalizado', () => {
  assert.equal(extractTitle('<title>\n  Dados\n  Técnicos\n</title>'), 'Dados Técnicos');
});

test('devolve null quando não há title', () => {
  assert.equal(extractTitle('<html><body>x</body></html>'), null);
});
