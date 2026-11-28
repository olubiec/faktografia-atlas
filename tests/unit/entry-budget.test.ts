import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { bannerFontPreloads } from '../../src/core/seo/start-shell';

const app = readFileSync('src/App.tsx', 'utf8');

describe('wejściowy JS (wydajność `/`)', () => {
  it('pasek zgody ładuje się leniwie i dopiero w czasie bezczynności', () => {
    expect(app).not.toMatch(/^import\s.+consent\/ConsentBar/m);
    expect(app).toMatch(/lazy\(\(\) =>\s*import\('\.\/view\/consent\/ConsentBar'\)/);
    expect(app).toContain('requestIdleCallback');
  });

  it('App.tsx nie importuje statycznie mapy, deck.gl ani maplibre', () => {
    const imports = [...app.matchAll(/^import\s.+?from\s+['"](.+?)['"];?$/gm)].map((m) => m[1]);
    for (const p of imports) expect(p).not.toMatch(/deck\.gl|maplibre|view\/map\/|view\/Home/);
  });

  it('preload fontów obejmuje tylko wagę 800 (reszta ładuje się z font-display: swap)', () => {
    const css =
      '@font-face{font-weight:400;src:url(/a/n-400.woff2) format("woff2")}' +
      '@font-face{font-weight:800;src:url(/a/n-800-ext.woff2) format("woff2")}' +
      '@font-face{font-weight:800;src:url(/a/n-800.woff2) format("woff2")}';
    const links = bannerFontPreloads(css).match(/<link /g) ?? [];
    expect(links).toHaveLength(2);
    expect(bannerFontPreloads(css)).not.toContain('n-400');
  });

  // Budżet sprawdza zbudowany plik, więc działa tylko po `pnpm build` (w CI jest po buildzie, lokalnie bywa pominięty).
  const dist = 'dist/assets';
  const entry = existsSync(dist) ? readdirSync(dist).find((f) => /^index-.+\.js$/.test(f)) : undefined;
  it.skipIf(!entry)('wejściowy chunk JS mieści się w budżecie 260 KB (bez kodu mapy)', () => {
    expect(statSync(`${dist}/${entry}`).size).toBeLessThan(260 * 1024);
    expect(readFileSync(`${dist}/${entry}`, 'utf8')).not.toMatch(/maplibre|@deck\.gl|deck\.gl/);
  });
});
