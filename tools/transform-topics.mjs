import fs from 'node:fs';
import path from 'node:path';
import { transformTopic } from './lib/transform.mjs';
import { ESTRUTURAL } from './lib/owner.mjs';   // fonte única do regex de estrutural

const RAIZ = process.argv[2] ?? '.';
const ACERVO = path.join(RAIZ, 'help');

const rotinas = JSON.parse(fs.readFileSync(path.join(RAIZ, 'data', 'routines.json'), 'utf8'));

// Mapeia cada arquivo de tópico para a rotina dona, via prefixo do nome.
const porCodigo = new Map(rotinas.map(r => [r.codigo.toLowerCase(), r]));

function donaDe(arquivo) {
  const base = arquivo.replace(/\.html?$/i, '').toLowerCase();
  if (porCodigo.has(base)) return porCodigo.get(base);          // frameset
  const corte = base.indexOf('_');
  if (corte > 0 && porCodigo.has(base.slice(0, corte))) return porCodigo.get(base.slice(0, corte));
  return null;
}

let feitos = 0, pulados = 0, semDona = 0, erros = [];

for (const nome of fs.readdirSync(ACERVO)) {
  if (!/\.html?$/i.test(nome) || ESTRUTURAL.test(nome)) continue;

  const dona = donaDe(nome);
  if (!dona) { semDona++; continue; }

  const p = path.join(ACERVO, nome);
  const antes = fs.readFileSync(p, 'utf8');
  try {
    const depois = transformTopic(antes, { rotina: dona.codigo.toLowerCase(), modulo: dona.modulo, tipo: dona.tipo });
    if (depois === antes) { pulados++; continue; }
    fs.writeFileSync(p, depois, 'utf8');
    feitos++;
  } catch (e) {
    erros.push(`${nome}: ${e.message}`);
  }
}

console.log(`transformados: ${feitos} | já marcados: ${pulados} | sem rotina dona: ${semDona} | erros: ${erros.length}`);
for (const e of erros.slice(0, 30)) console.log('  ' + e);
