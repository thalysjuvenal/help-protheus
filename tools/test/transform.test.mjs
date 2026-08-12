import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { transformTopic, MARCADOR } from '../lib/transform.mjs';

const ORIG = fs.readFileSync(new URL('./fixtures/agra630_tabelas.htm', import.meta.url), 'utf8');
const OPTS = { rotina: 'agra630', modulo: 'Agroindústria', tipo: 'Atualizações' };

// Forma antiga do export do Help & Manual: vai de <link> direto para <body>, sem fechar
// <head>. Mede-se no acervo real que essa forma é 97% dos alvos da Task 7 — a fixture
// agra630 (com </head>) é a exceção, não a regra.
const ORIG_ANTIGA = fs.readFileSync(new URL('./fixtures/aa100doc_documentos.htm', import.meta.url), 'utf8');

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

test('PRESERVA byte inválido em UTF-8 — o acervo tem lixo Windows-1252', () => {
  const lixo = String.fromCharCode(0x93);   // aspa curva do Windows-1252, inválida em UTF-8
  const entrada = `<html><head><title>x</title></head><body><p>ac${lixo}rdo</p></body></html>`;

  const saida = transformTopic(entrada, OPTS);

  assert.ok(saida.includes(`ac${lixo}rdo`), 'o byte 0x93 tem de sobreviver intacto');
  assert.ok(!saida.includes('�'), 'nenhum caractere de substituição pode aparecer');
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

test('funciona na forma antiga do export, sem </head> (97% dos alvos da Task 7)', () => {
  assert.ok(!ORIG_ANTIGA.toLowerCase().includes('</head>'), 'fixture precisa não ter </head>');
  assert.ok(ORIG_ANTIGA.toLowerCase().includes('<body'), 'fixture precisa ter <body>');

  const out = transformTopic(ORIG_ANTIGA, OPTS);
  const semDup = out.toLowerCase();
  assert.ok(semDup.indexOf(MARCADOR.toLowerCase()) < semDup.indexOf('<body'), 'injeção precisa vir antes do <body>');
  assert.ok(out.includes('data-pagefind-filter="modulo:Agroindústria,tipo:Atualizações"'));
  assert.ok(out.includes('data-pagefind-meta="rotina:AGRA630"'));

  const duas = transformTopic(out, OPTS);
  assert.equal(duas, out, 'precisa ser idempotente também na forma antiga');
});

test('fecha </head> explicitamente quando o export não fecha (Pagefind exige, o navegador não)', () => {
  // Regressão da Task 11: o navegador sintetiza o fechamento de <head> ao encontrar <body>
  // e por isso a forma antiga sempre renderizou certo — mas o parser HTML do Pagefind não
  // faz essa síntese. Sem `</head>` explícito, Pagefind nunca localiza o <body> e descarta
  // a página inteira da busca sem aviso. Medido: 713 de ~36.000 tópicos indexados antes
  // desta correção — exatamente os poucos que já vinham com `</head>` do Help & Manual.
  const out = transformTopic(ORIG_ANTIGA, OPTS);
  assert.ok(out.toLowerCase().includes('</head>'), 'precisa fechar </head> mesmo na forma antiga');
  assert.ok(out.toLowerCase().indexOf('</head>') < out.toLowerCase().indexOf('<body'),
    '</head> precisa vir antes de <body>');
  assert.equal((out.match(/<\/head>/gi) || []).length, 1, 'não pode duplicar </head>');
});

test('lança quando não há <body>', () => {
  assert.throws(() => transformTopic('<html><head></head></html>', OPTS), /sem <body>/);
});

test('lança para frameset (nunca tem <body>, usa <frameset>)', () => {
  // Forma real de frameset do acervo: tem </head>, mas nunca <body> — usa <frameset> no
  // lugar. 137 arquivos de frameset no acervo caem aqui; transform-topics.mjs precisa
  // pulá-los ANTES de chamar transformTopic, e esta é a rede de segurança caso não pule.
  const frameset = '<html><head></head><frameset rows="80,*"><frame src="a.html" /></frameset></html>';
  assert.throws(() => transformTopic(frameset, OPTS), /sem <body>/);
});

test('escapa aspas em valores de módulo', () => {
  const out = transformTopic(ORIG, { ...OPTS, modulo: 'Mó"dulo' });
  assert.ok(out.includes('modulo:Mó&quot;dulo'));
});
