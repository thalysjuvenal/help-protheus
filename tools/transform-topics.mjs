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

/** Converte texto em sua representação de bytes UTF-8 dentro de uma string latin1. */
const paraBytesUtf8 = s => Buffer.from(s, 'utf8').toString('latin1');

let feitos = 0, pulados = 0, semDona = 0, framesets = 0, erros = [];

for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.html?$/i.test(nome) || ESTRUTURAL.test(nome) || ehEntrada(nome)) continue;

  const p = path.join(ACERVO, nome);
  try {
    // `latin1` e não `utf8`: byte↔caractere um-para-um, lossless. Ver Global Constraints —
    // ler como `utf8` destrói silenciosamente bytes Windows-1252 soltos que o acervo carrega.
    const antes = fs.readFileSync(p, 'latin1');

    // Frameset órfão: ponto de entrada cujo nome não é um código registrado, então o
    // `ehEntrada` não o pegou. Medido: 80 arquivos (`GRA620.htm`, `agra608.htm`, …), todos
    // com destino ausente do acervo. Não é conteúdo — usa <frameset> no lugar de <body>.
    //
    // Esta guarda vem ANTES da contabilidade de dona de propósito: se vier depois, os 80
    // caem no balde de `semDona` e o contador de framesets fica em zero. O resultado
    // prático é o mesmo (nada é escrito), mas o relatório passa a mentir sobre o motivo,
    // e é pelo relatório que se decide se a execução foi sã.
    if (/<frameset/i.test(antes)) { framesets++; continue; }

    // Conteúdo sem rotina dona ainda recebe shell, com identidade neutra.
    //
    // Medido: 1.442 arquivos de conteúdo pertencem a "projetos" que nunca tiveram
    // `_content_dyn.html` no acervo — são tópicos órfãos, sem TOC de projeto algum. Só 65
    // deles são alcançáveis por link, MAS o Pagefind indexa todos, então o usuário chega
    // neles pela busca. Sem shell, ele cai numa página sem cabeçalho, sem busca e sem
    // nenhum caminho de volta ao portal. Pulá-los era tirar 4,8% do conteúdo da navegação
    // em silêncio.
    //
    // O `portal.js` degrada sozinho: não achando a rotina em `routines.json`, deixa o
    // breadcrumb vazio, e o `fetch` do sumário cai no catch e mostra "Sumário indisponível".
    // Cabeçalho e busca continuam funcionando, que é o que importa aqui.
    const propria = donaDe(nome);
    if (!propria) semDona++;
    const dona = propria ?? identidadeNeutra(nome);

    // Valores acentuados viram bytes UTF-8 ANTES de entrar na string latin1, senão
    // `Agroindústria` gravaria `ú` como 0xFA em vez da sequência correta C3 BA.
    const depois = transformTopic(antes, {
      rotina: dona.codigo.toLowerCase(),
      modulo: paraBytesUtf8(dona.modulo),
      tipo: paraBytesUtf8(dona.tipo),
    });
    if (depois === antes) { pulados++; continue; }
    fs.writeFileSync(p, depois, 'latin1');
    feitos++;
  } catch (e) {
    erros.push(`${nome}: ${e.message}`);
  }
}

console.log(`transformados: ${feitos} | já marcados: ${pulados} | framesets pulados: ${framesets} | sem rotina dona: ${semDona} | erros: ${erros.length}`);
for (const e of erros.slice(0, 30)) console.log('  ' + e);
