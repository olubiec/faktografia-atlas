// Obrazek rankingu do udostępnień i Google Discover (docs/SEO.md D21): 1200×630, tytuł i mapa z danymi.
// Czysta funkcja: zwraca SVG z tekstem; na PNG zamienia go scripts/seo/ranking-images.mjs w czasie budowania.
import tokens from '../../../config/tokens.json';
import { escapeHtml as text } from './html';
import { coloredShapes, type RankingMapInput } from './ranking-map';
import { OG_IMAGE_HEIGHT as H, OG_IMAGE_WIDTH as W } from './site';

/** Nazwa pliku obok index.html strony rankingu. */
export const IMAGE_FILE = 'obrazek.png';
export const rankingImageSrc = (pagePath: string) => `${pagePath.replace(/\/$/, '')}/${IMAGE_FILE}`;

export const IMAGE_FONT = 'Atkinson Hyperlegible Next';
const colors = tokens.color.light;
const LEFT = 64;
const MAP_X = 640;
/** Tyle znaków mieści się w linii tytułu obok mapy (krój 800, 56 px). */
const LINE = 19;
const MAX_LINES = 5;

/** Tytuł bez dopisku „– ranking GUS”, złamany na linie. */
export function imageTitle(title: string): string[] {
  const lines: string[] = [];
  for (const word of title.replace(/ – ranking GUS$/u, '').split(/\s+/)) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= LINE) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.slice(0, MAX_LINES);
}

export function rankingImageSvg(input: RankingMapInput): string {
  const { paths } = coloredShapes(input, { x: MAP_X, y: 24, width: W - MAP_X - 24, height: H - 64 });
  const lines = imageTitle(input.title);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${IMAGE_FONT}">` +
    `<rect width="${W}" height="${H}" fill="${colors.kalka}"/><rect y="${H - 16}" width="${W}" height="16" fill="${colors.korekta}"/>${paths}` +
    `<text x="${LEFT}" y="112" font-size="30" font-weight="800" fill="${colors.olowek}">Ranking GUS</text>` +
    `<g font-size="56" font-weight="800" fill="${colors.tusz}">${lines.map((l, i) => `<text x="${LEFT}" y="${184 + i * 64}">${text(l)}</text>`).join('')}</g>` +
    `<text x="${LEFT}" y="${H - 64}" font-size="30" font-weight="800" fill="${colors.tusz}">faktografia.eu</text></svg>`
  );
}
