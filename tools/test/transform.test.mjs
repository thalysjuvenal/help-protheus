import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { transformTopic, MARCADOR } from '../lib/transform.mjs';

const ORIG = fs.readFileSync(new URL('./fixtures/agra630_tabelas.htm', import.meta.url), 'utf8');
const OPTS = { rotina: 'agra630', modulo: 'Agroindústria', tipo: 'Atualizações' };

test('remove o bloco de auto-redirect', () => {
  assert.ok(ORIG.includes('Redirect browser to frame page'), 'fixture precisa ter o bloco');
  const out = transformTopic(ORIG, OPTS);
  assert.ok(!out.includes('Redirect browser to frame page'));
  assert.ok(!out.includes('parent.lazysync'));
});

test('injeta viewport, css e script relativos antes de </head>', () => {
  const out = transformTopic(ORIG, OPTS);
  assert.ok(out.includes('<meta name="viewport" content="width=device-width,initial-scale=1" />'));
  assert.ok(out.includes('href="../portal.css"'));
  assert.ok(out.includes('src="../portal.js"'));
  assert.ok(out.includes('data-rotina="agra630"'));
  assert.ok(out.indexOf(MARCADOR) < out.toLowerCase().indexOf('</head>'));
});

test('não usa nenhum caminho absoluto', () => {
  const out = transformTopic(ORIG, OPTS);
  assert.equal(out.match(/(?:href|src)="\/[^/]/g), null);
});

test('injeta atributos de indexação no body', () => {
  const out = transformTopic(ORIG, OPTS);
  assert.ok(out.includes('data-pagefind-filter="modulo:Agroindústria,tipo:Atualizações"'));
  assert.ok(out.includes('data-pagefind-meta="rotina:AGRA630"'));
});

test('preserva o conteúdo do body intacto', () => {
  const corpo = s => s.slice(s.toLowerCase().indexOf('</head>'));
  const antes = corpo(ORIG).replace(/<body[^>]*>/i, '<body>');
  const depois = corpo(transformTopic(ORIG, OPTS)).replace(/<body[^>]*>/i, '<body>');
  assert.equal(depois, antes);
});

test('preserva o BOM', () => {
  assert.ok(ORIG.startsWith('﻿'), 'fixture precisa ter BOM');
  assert.ok(transformTopic(ORIG, OPTS).startsWith('﻿'));
});

test('é idempotente', () => {
  const uma = transformTopic(ORIG, OPTS);
  const duas = transformTopic(uma, OPTS);
  assert.equal(duas, uma);
});

test('funciona em tópico sem bloco de redirect (92,6% do acervo)', () => {
  const semRedirect = ORIG.replace(/<!-- Redirect browser to frame page[\s\S]*?<\/script>\s*/i, '');
  const out = transformTopic(semRedirect, OPTS);
  assert.ok(out.includes(MARCADOR));
  assert.ok(out.includes('data-pagefind-meta="rotina:AGRA630"'));
});

test('lança quando não há </head>', () => {
  assert.throws(() => transformTopic('<html><body>x</body></html>', OPTS), /sem <\/head>/);
});

test('escapa aspas em valores de módulo', () => {
  const out = transformTopic(ORIG, { ...OPTS, modulo: 'Mó"dulo' });
  assert.ok(out.includes('modulo:Mó&quot;dulo'));
});
