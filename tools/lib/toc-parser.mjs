import { decodeEntities } from './entities.mjs';

const ENTRADA = /<a\s+id="a([\d.]+)"\s+href="([^"]*)"[^>]*>\s*<span[^>]*class="heading(\d)"[^>]*>([\s\S]*?)<\/span>\s*<\/a>/gi;

/**
 * Lê um `*_content_dyn.html` do Help & Manual e devolve a árvore de tópicos.
 * A hierarquia vem do atributo id: a1 é pai de a1.2, que é pai de a1.2.1.
 */
export function parseToc(html) {
  const porCaminho = new Map();
  const raizes = [];

  for (const m of html.matchAll(ENTRADA)) {
    const [, caminho, href, , rotulo] = m;
    const ehPasta = href.startsWith('javascript:') || href === '';
    const no = { titulo: decodeEntities(rotulo), href: ehPasta ? null : href, filhos: [] };
    porCaminho.set(caminho, no);

    const ponto = caminho.lastIndexOf('.');
    const pai = ponto === -1 ? undefined : porCaminho.get(caminho.slice(0, ponto));
    (pai ? pai.filhos : raizes).push(no);
  }

  return raizes;
}
