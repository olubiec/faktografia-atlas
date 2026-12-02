import { readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import type { Level } from '@/core/facts/types';
import { decodeHighlights, encodeShards, roundValue, type HighlightsShard } from '@/core/highlights/codec';
import { buildHighlights } from '@/core/highlights/select';
import { mainSources, mergeSources, type MainIndicator } from '@/core/highlights/sources';
import type { HighlightSource, HighlightsInput } from '@/core/highlights/types';

const read = (rel: string) => readFileSync(new URL(`../../${rel}`, import.meta.url), 'utf8');
const fx = JSON.parse(read('tests/fixtures/highlights/national-sample.json')) as {
  units: [string, Level, string][];
  indicators: MainIndicator[];
  values: Record<string, { years: number[]; values: Record<string, (number | null)[]> }>;
  library: HighlightSource[];
  rings: HighlightsInput['neighbours'];
};

describe('zapis pliku województwa', () => {
  const pop = fx.values.population;
  const population = Object.fromEntries(Object.entries(pop.values).map(([t, r]) => [t, r[r.length - 1] as number]));
  const build = buildHighlights({
    sources: mergeSources(mainSources(fx.indicators, fx.values), fx.library),
    units: fx.units.map(([teryt, level, parent]) => ({ teryt, level, parent: parent || null, name: teryt })),
    neighbours: fx.rings,
    population,
    config,
  });
  const shards = encodeShards(build, '2026-11-17T10:24:24.317Z');

  it('decodeHighlights(encodeShards(...)) zwraca te same wyróżniki (bez strat poza zaokrągleniem)', () => {
    let n = 0;
    for (const [t, hs] of build.byUnit) {
      const back = decodeHighlights(shards[t.slice(0, 2)], t);
      expect(back.length).toBe(hs.length);
      hs.forEach((h, i) => {
        expect(back[i].type).toBe(h.type);
        expect(back[i].indicatorId).toBe(h.indicatorId);
        expect(back[i].year).toBe(h.year);
        expect(back[i].value).toBe(roundValue(h.value));
        expect(Math.abs(back[i].score - h.score)).toBeLessThanOrEqual(0.0051);
        expect(back[i].compare.kind).toBe(h.compare.kind);
        n++;
      });
    }
    expect(n).toBeGreaterThan(10000);
  });
  it('znacznik czasu z danych, nie z zegara; brak pliku = pusta lista', () => {
    expect(shards['12'].generatedAt).toBe('2026-11-17T10:24:24.317Z');
    expect(decodeHighlights(undefined, '1219053')).toEqual([]);
    expect(decodeHighlights(shards['12'], '9999999')).toEqual([]);
  });
});

describe('pliki public/data/highlights', () => {
  const dir = new URL('../../public/data/highlights/', import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  const units = JSON.parse(read('public/data/units.json')) as { teryt: string; level: Level }[];
  const shards = new Map(files.map((f) => [f.slice(0, 2), JSON.parse(readFileSync(new URL(f, dir), 'utf8')) as HighlightsShard]));

  it('16 plików, każdy ≤ 160 KB surowo i ≤ 50 KB po gzip, bez wcięć, v = 2', () => {
    expect(files.length).toBe(16);
    for (const f of files) {
      const raw = readFileSync(new URL(f, dir));
      expect(raw.length).toBeLessThanOrEqual(160 * 1024);
      expect(gzipSync(raw).length).toBeLessThanOrEqual(50 * 1024);
      expect(raw.toString('utf8')).not.toContain('\n ');
      expect(shards.get(f.slice(0, 2))?.v).toBe(2);
    }
  });
  it('każda jednostka z units.json jest w pliku swojego województwa', () => {
    const missing = units.filter((u) => !shards.get(u.teryt.slice(0, 2))?.u[u.teryt]).map((u) => u.teryt);
    expect(missing).toEqual([]);
  });
  it('≥ 95% gmin i ≥ 99% powiatów ma ≥ 4 wyróżniki', () => {
    const share = (level: Level) => {
      const list = units.filter((u) => u.level === level);
      return list.filter((u) => decodeHighlights(shards.get(u.teryt.slice(0, 2)), u.teryt).length >= 4).length / list.length;
    };
    expect(share('gmi')).toBeGreaterThanOrEqual(0.95);
    expect(share('pow')).toBeGreaterThanOrEqual(0.99);
  });
  it('mechanizm przegląda całą bibliotekę: w plikach są setki różnych wskaźników, nie tylko 20 głównych', () => {
    const ids = new Set([...shards.values()].flatMap((s) => s.ind.map((x) => x[0])));
    expect(ids.size).toBeGreaterThanOrEqual(200);
    expect([...ids].filter((id) => id.startsWith('b')).length).toBeGreaterThanOrEqual(ids.size - 20);
  });
  it('plik workflow buduje wyróżniki zaraz po faktach i zapisuje je w commicie danych', () => {
    const wf = read('.github/workflows/fetch-data.yml');
    const facts = wf.indexOf('node scripts/data/build-facts.mjs');
    const step = wf.indexOf('node scripts/data/build-highlights.mjs');
    expect(facts).toBeGreaterThan(0);
    expect(step).toBeGreaterThan(facts);
    expect(wf).toMatch(/git add[^\n]*public\/data\/highlights/);
  });
});
