import fs from 'node:fs';
import path from 'node:path';
import { transformTopic } from './lib/transform.mjs';
import { ESTRUTURAL, donoDoArquivo, identidadeNeutra } from './lib/owner.mjs';   // fonte única de estrutural e propriedade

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
 * tipo de outro projeto, e sendo indexados assim na busca. `donoDoArquivo` resolve pelo
 * prefixo registrado mais longo. Quando não encontra nenhum (arquivo órfão, sem projeto
 * `_content_dyn.html` no acervo), o chamador aplica uma identidade neutra em vez de pular
 * o arquivo — Pagefind indexa esses tópicos de qualquer forma, e sem shell eles ficam sem
 * caminho de volta ao portal para quem chega por busca.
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

  const p = path.join(ACERVO, nome);
  try {
    const antes = fs.readFileSync(p, 'utf8');

    // guarda de frameset PRIMEIRO, para o contador não mentir. 80 arquivos de frameset
    // morto têm nome que não bate com nenhum código registrado — se a dona fosse resolvida
    // antes, esses arquivos cairiam em `semDona` e o contador de framesets ficaria zerado,
    // escondendo a categoria real atrás de outra. Frameset nunca tem <body> — transformTopic
    // lançaria — mas deixar isso virar dezenas de linhas em `erros` esconderia falhas reais
    // no meio do ruído. Detecção por conteúdo, com contador próprio.
    if (/<frameset/i.test(antes)) { framesets++; continue; }

    // Arquivo de conteúdo sem rotina dona registrada (órfão, sem `_content_dyn.html` de
    // projeto algum) ainda recebe shell, com identidade neutra: Pagefind indexa esses
    // tópicos de qualquer forma, e sem cabeçalho/busca eles ficam sem caminho de volta ao
    // portal para quem chega por busca. `semDona` continua contando, agora como
    // informação — não mais como descarte. `identidadeNeutra` mora em owner.mjs junto da
    // pré-condição de donoDoArquivo que a torna segura — ver o docblock lá.
    const propria = donaDe(nome);
    if (!propria) semDona++;
    const dona = propria ?? identidadeNeutra(nome);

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
