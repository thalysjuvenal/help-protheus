import fs from 'node:fs';
import path from 'node:path';
import { transformTopic } from './lib/transform.mjs';
import { ESTRUTURAL, donoDoArquivo } from './lib/owner.mjs';   // fonte única de estrutural e propriedade

const RAIZ = process.argv[2] ?? '.';
const ACERVO = path.join(RAIZ, 'help');

const rotinas = JSON.parse(fs.readFileSync(path.join(RAIZ, 'data', 'routines.json'), 'utf8'));

const porCodigo = new Map(rotinas.map(r => [r.codigo.toLowerCase(), r]));
const codigosRegistrados = new Set(porCodigo.keys());

/**
 * Descobre a rotina dona de um arquivo usando a MESMA lógica de propriedade da extração.
 *
 * Cortar no primeiro `_` não serve: atribuiria `mata950_estaduais_parametros_go.htm` a
 * `mata950` em vez de `mata950_estaduais`, e `pcoa210_1_tabelas.htm` a `pcoa210`. Medido
 * no acervo: 313 arquivos iriam para a rotina errada — recebendo `data-rotina`, módulo e
 * tipo de outro projeto, e sendo indexados assim na busca — e outros 741 ficariam sem dona,
 * portanto sem shell do portal. `donoDoArquivo` resolve pelo prefixo registrado mais longo.
 */
function donaDe(arquivo) {
  const dono = donoDoArquivo(arquivo, codigosRegistrados);
  return dono ? porCodigo.get(dono) : null;
}

/**
 * Um arquivo cujo nome é exatamente um código registrado é o ponto de entrada do projeto,
 * que a Task 6 já converteu em redirect. Não é conteúdo: não recebe shell nem entra na busca.
 */
function ehEntrada(arquivo) {
  return codigosRegistrados.has(arquivo.replace(/\.html?$/i, '').toLowerCase());
}

let feitos = 0, pulados = 0, semDona = 0, framesets = 0, erros = [];

for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.html?$/i.test(nome) || ESTRUTURAL.test(nome) || ehEntrada(nome)) continue;

  const dona = donaDe(nome);
  if (!dona) { semDona++; continue; }

  const p = path.join(ACERVO, nome);
  try {
    const antes = fs.readFileSync(p, 'utf8');

    // 137 arquivos de frameset têm nome que não bate com nenhum código registrado, então
    // ehEntrada não os pega. Frameset nunca tem <body> — transformTopic lançaria — mas
    // deixar isso virar 137 linhas em `erros` esconderia falhas reais no meio do ruído.
    // Detecção por conteúdo, com contador próprio.
    if (/<frameset/i.test(antes)) { framesets++; continue; }

    const depois = transformTopic(antes, { rotina: dona.codigo.toLowerCase(), modulo: dona.modulo, tipo: dona.tipo });
    if (depois === antes) { pulados++; continue; }
    fs.writeFileSync(p, depois, 'utf8');
    feitos++;
  } catch (e) {
    erros.push(`${nome}: ${e.message}`);
  }
}

console.log(`transformados: ${feitos} | já marcados: ${pulados} | sem rotina dona: ${semDona} | framesets: ${framesets} | erros: ${erros.length}`);
for (const e of erros.slice(0, 30)) console.log('  ' + e);
