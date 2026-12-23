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

/** Funkcja SVG → PNG albo null, gdy resvg albo kroju nie ma. */
export async function pngRenderer(family) {
  try {
    const inside = createRequire(require.resolve('mapshaper'));
    const entry = inside.resolve('@resvg/resvg-wasm');
    const { initWasm, Resvg } = inside('@resvg/resvg-wasm');
    await initWasm(await readFile(path.join(path.dirname(entry), 'index_bg.wasm')));
    const fonts = path.join(root, 'node_modules/@fontsource/atkinson-hyperlegible-next/files');
    const fontBuffers = await Promise.all(
      ['latin', 'latin-ext'].map(async (s) => new Uint8Array(woffToSfnt(await readFile(path.join(fonts, `atkinson-hyperlegible-next-${s}-800-normal.woff`))))),
    );
    return (svg) => Buffer.from(new Resvg(svg, { font: { fontBuffers, defaultFontFamily: family, loadSystemFonts: false } }).render().asPng());
  } catch (err) {
    console.warn(`Obrazki rankingów pominięte (${err.message}); strony dostają wspólny obrazek.`);
    return null;
  }
}
