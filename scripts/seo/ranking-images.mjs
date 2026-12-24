// Obrazki rankingów do udostępnień (docs/SEO.md D21): SVG z src/core/seo/ranking-og.ts → PNG 1200×630.
// Bez nowych pakietów i bez przeglądarki: resvg (WebAssembly) jest już zainstalowany razem z mapshaperem.
// Gdyby go zabrakło, zwracamy null, a strony dostają wspólny obrazek serwisu – budowa się nie wywraca.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { inflateSync } from 'node:zlib';

const root = path.resolve(import.meta.dirname, '../..');
const require = createRequire(import.meta.url);

/** WOFF 1.0 → TTF/OTF: te same tabele, tylko rozpakowane (resvg nie czyta WOFF). */
export function woffToSfnt(woff) {
  if (woff.toString('latin1', 0, 4) !== 'wOFF') throw new Error('To nie jest plik WOFF');
  const count = woff.readUInt16BE(12);
  const tables = Array.from({ length: count }, (_, i) => {
    const at = 44 + i * 20;
    const [offset, packed, size] = [4, 8, 12].map((d) => woff.readUInt32BE(at + d));
    const raw = woff.subarray(offset, offset + packed);
    return { tag: woff.subarray(at, at + 4), checksum: woff.readUInt32BE(at + 16), data: packed < size ? inflateSync(raw) : raw };
  });
  const head = Buffer.alloc(12 + count * 16);
  woff.copy(head, 0, 4, 8);
  head.writeUInt16BE(count, 4);
  const power = Math.floor(Math.log2(count));
  head.writeUInt16BE(2 ** power * 16, 6);
  head.writeUInt16BE(power, 8);
  head.writeUInt16BE(count * 16 - 2 ** power * 16, 10);
  const chunks = [head];
  let at = head.length;
  tables.forEach((t, i) => {
    const rec = 12 + i * 16;
    t.tag.copy(head, rec);
    head.writeUInt32BE(t.checksum, rec + 4);
    head.writeUInt32BE(at, rec + 8);
    head.writeUInt32BE(t.data.length, rec + 12);
    const padded = Buffer.alloc(Math.ceil(t.data.length / 4) * 4);
    t.data.copy(padded);
    chunks.push(padded);
    at += padded.length;
  });
  return Buffer.concat(chunks);
}

const FAMILY = 'Atkinson Hyperlegible Next';
/** Plik „latin-ext” (ą, ę, ł, ż…) dostaje własną nazwę: dla jednej nazwy resvg bierze tylko pierwszy plik. */
const EXT = 'AtkinsoX Hyperlegible Next';
const BOLD = ' ExtraBold';
const RUNS = /[\u0100-\u024f]+|[^\u0100-\u024f]+/g;

const tableAt = (sfnt, tag) => {
  for (let i = 0; i < sfnt.readUInt16BE(4); i++) if (sfnt.toString('latin1', 12 + i * 16, 16 + i * 16) === tag) return { entry: 12 + i * 16, at: sfnt.readUInt32BE(20 + i * 16) };
  return null;
};

/** Bez tabel układu (kerning, składanie liter) szerokość napisu to suma szerokości liter; `rename` nadaje nazwę EXT. */
function prepared(sfnt, rename) {
  // Zmiana ostatniej litery znacznika wyłącza tabelę i zostawia posortowany spis.
  for (const tag of ['GDEF', 'GPOS', 'GSUB']) sfnt.write('X', (tableAt(sfnt, tag)?.entry ?? -1) + 3, 'latin1');
  const [from, to] = [FAMILY, EXT].map((n) => Buffer.from(n, 'utf16le').swap16());
  for (let at = rename ? sfnt.indexOf(from) : -1; at >= 0; at = sfnt.indexOf(from, at + to.length)) to.copy(sfnt, at);
  return sfnt;
}

/** Szerokość znaku w częściach rozmiaru pisma (tabele cmap w formacie 4, hmtx i head). */
function widths(sfnt) {
  const u16 = (at) => sfnt.readUInt16BE(at);
  const [cmap, hmtx, hhea, head] = ['cmap', 'hmtx', 'hhea', 'head'].map((t) => tableAt(sfnt, t).at);
  const sub = cmap + sfnt.readUInt32BE(cmap + 8);
  if (u16(sub) !== 4) throw new Error('Nieznany format tabeli znaków kroju');
  const [count, metrics, em] = [u16(sub + 6) / 2, u16(hhea + 34), u16(head + 18)];
  const glyph = (code) => {
    for (let i = 0; i < count; i++) {
      const [end, start, delta, range] = [14, 16 + count * 2, 16 + count * 4, 16 + count * 6].map((o) => sub + o + i * 2);
      if (code > u16(end)) continue;
      if (code < u16(start)) return 0;
      if (u16(range) === 0) return (code + u16(delta)) & 0xffff;
      const g = u16(range + u16(range) + (code - u16(start)) * 2);
      return g && (g + u16(delta)) & 0xffff;
    }
    return 0;
  };
  return (char) => u16(hmtx + Math.min(glyph(char.codePointAt(0)), metrics - 1) * 4) / em;
}

const decode = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&');

/** Dzieli każdy napis na kawałki z jednego pliku kroju i sam ustawia ich pozycje: resvg gubi napisy z dwóch plików. */
export function withFontRuns(svg, widthOf) {
  const attrOf = (tag, name) => tag.match(new RegExp(`\\s${name}="([\\d.]+)"`))?.[1];
  const stack = [{ size: 16, weight: 400 }];
  return svg.replace(/<text([^>]*)>([^<]*)<\/text>|<\/[^>]+>|<[^>]+>/g, (part, attrs, content) => {
    const { size, weight } = stack.at(-1);
    const own = { size: Number(attrOf(part, 'font-size') ?? size), weight: Number(attrOf(part, 'font-weight') ?? weight) };
    if (content === undefined) {
      if (part.startsWith('</')) stack.pop();
      else if (!part.endsWith('/>')) stack.push(own);
      return part;
    }
    const bold = own.weight >= 600 ? BOLD : '';
    let x = Number(attrOf(part, 'x') ?? 0);
    return (content.match(RUNS) ?? []).map((run) => {
      const family = (/^[\u0100-\u024f]/.test(run) ? EXT : FAMILY) + bold;
      const piece = `<text${attrs.replace(/\sx="[^"]*"/, '')} x="${x.toFixed(2)}" font-family="${family}" xml:space="preserve">${run}</text>`;
      x += [...decode(run)].reduce((sum, c) => sum + widthOf(family, c), 0) * own.size;
      return piece;
    }).join('');
  });
}

/** Funkcja (SVG, powiększenie) → PNG albo null, gdy resvg albo kroju nie ma. */
export async function pngRenderer() {
  try {
    const inside = createRequire(require.resolve('mapshaper'));
    const entry = inside.resolve('@resvg/resvg-wasm');
    const { initWasm, Resvg } = inside('@resvg/resvg-wasm');
    await initWasm(await readFile(path.join(path.dirname(entry), 'index_bg.wasm')));
    const dir = path.join(root, 'node_modules/@fontsource/atkinson-hyperlegible-next/files');
    const files = [['latin-400', FAMILY], ['latin-800', FAMILY + BOLD], ['latin-ext-400', EXT], ['latin-ext-800', EXT + BOLD]];
    const fonts = await Promise.all(files.map(async ([s, name]) => [name, prepared(woffToSfnt(await readFile(path.join(dir, `atkinson-hyperlegible-next-${s}-normal.woff`))), name.startsWith(EXT))]));
    const byFamily = new Map(fonts.map(([name, sfnt]) => [name, widths(sfnt)]));
    const fontBuffers = fonts.map(([, sfnt]) => new Uint8Array(sfnt));
    const widthOf = (family, char) => byFamily.get(family)(char);
    return (svg, zoom = 1) => Buffer.from(new Resvg(withFontRuns(svg, widthOf), { fitTo: { mode: 'zoom', value: zoom }, font: { fontBuffers, defaultFontFamily: FAMILY, loadSystemFonts: false } }).render().asPng());
  } catch (err) {
    console.warn(`Obrazki rankingów pominięte (${err.message}); strony dostają wspólny obrazek.`);
    return null;
  }
}
