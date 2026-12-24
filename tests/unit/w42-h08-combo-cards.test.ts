// W42-H08 (dokończenie): wyróżnik J w pliku województwa, zdaniu, karcie i na stronie miejsca; rzadkość J na poziomie;
// J wypiera najsłabszą kartę, liczba kart się nie zmienia.
import { readFileSync } from 'node:fs';
import { afterAll, describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '@/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import { findViolations } from '@/core/facts/tone-guard';
import type { Level } from '@/core/facts/types';
import { highlightCards } from '@/core/highlights/cards';
import { decodeHighlights, encodeShards, type HighlightsShard } from '@/core/highlights/codec';
import { COMBO, pickCombos, type ComboCandidate } from '@/core/highlights/combos';
import { buildHighlights } from '@/core/highlights/select';
import { highlightSentence, levelWords } from '@/core/highlights/sentences';
import { mainSources, mergeSources, type MainIndicator } from '@/core/highlights/sources';
import type { ComboHighlight, Highlight, HighlightSource, HighlightsInput } from '@/core/highlights/types';
import { highlightsSection } from '@/core/seo/highlight-page';
import { renderUnitPage } from '@/core/seo/page-template';
import { buildUnitPaths, type SlugUnit } from '@/core/seo/slug';
import { buildUnitPage, type PageProfile } from '@/core/seo/unit-page';

const fx = JSON.parse(readFileSync(new URL('../fixtures/highlights/national-sample.json', import.meta.url), 'utf8')) as {
  units: [string, Level, string][];
  names: Record<string, string>;
  indicators: MainIndicator[];
  values: Record<string, { years: number[]; values: Record<string, (number | null)[]> }>;
  library: HighlightSource[];
  rings: HighlightsInput['neighbours'];
};
function input(): HighlightsInput {
  const units = fx.units.map(([teryt, level, parent]) => ({ teryt, level, parent: parent || null, name: fx.names[teryt] ?? teryt }));
  const pop = fx.values.population;
  const last = pop.years.length - 1;
  const population = Object.fromEntries(Object.entries(pop.values).map(([t, r]) => [t, r[last] as number]));
  return { sources: mergeSources(mainSources(fx.indicators, fx.values), fx.library), units, neighbours: fx.rings, population, config };
}

const build = buildHighlights(input());
const original = { ...COMBO };
// Ta sama budowa bez J (żadne połączenie nie spełnia maxUnits = 0) – do porównania liczby kart.
Object.assign(COMBO, { maxUnits: 0 });
const noJ = buildHighlights(input());
Object.assign(COMBO, original);
afterAll(() => Object.assign(COMBO, original));

const jOf = (b: typeof build, t: string) => (b.byUnit.get(t) ?? []).filter((h) => h.type === 'J');

const J = (level: Level, dir: 1 | -1, secondDir: 1 | -1, secondYear = 2025): ComboHighlight => ({
  type: 'J', indicatorId: 'a', level, year: 2025, value: 9.1, score: 3,
  compare: { kind: 'J', dir, second: 'b', secondDir, secondYear, secondValue: 2.1, count: 1, total: level === 'gmi' ? 2479 : level === 'pow' ? 380 : 16, r: 0.12 },
});

describe('W42-H08 J: zdanie i karta', () => {
  const ctx = { subject: 'Ranni', unit: 'na 100 wypadków', second: { subject: 'Udział bezrobotnych', unit: '%' } };

  it('odmiana poziomu: jedyna gmina / jedyny powiat / jedyne województwo, oba wskaźniki z wartościami i rokiem', () => {
    expect(highlightSentence(J('gmi', 1, -1), ctx)).toBe(
      'Jedyna gmina w Polsce, która ma jednocześnie jedną z 5% najwyższych wartości: ranni (9,1 na 100 wypadków, 2025) i jedną z 5% najniższych: udział bezrobotnych (2,1%, 2025).',
    );
    expect(highlightSentence(J('pow', -1, 1), ctx)).toMatch(/^Jedyny powiat w Polsce, który ma jednocześnie jedną z 5% najniższych wartości: ranni .* jedną z 5% najwyższych: udział bezrobotnych/u);
    expect(highlightSentence(J('woj', 1, 1), ctx)).toMatch(/^Jedyne województwo w Polsce, które /u);
  });

  it('długie nazwy GUS: zdanie ≤ 180 znaków, ze słownikiem tonu, z rokiem i początkiem obu nazw', () => {
    const long = {
      subject: 'Przeciętna powierzchnia użytkowa 1 mieszkania oddanego do użytkowania w budownictwie indywidualnym',
      unit: 'm2',
      second: { subject: 'Budynki mieszkalne podłączone do infrastruktury technicznej – kanalizacja w miastach', unit: '%' },
    };
    for (const level of ['gmi', 'pow', 'woj'] as const) {
      const s = highlightSentence(J(level, 1, -1, 2024), long);
      expect(s.length).toBeLessThanOrEqual(180);
      expect(findViolations(s)).toEqual([]);
      expect(s).toContain('(2025 i 2024)');
      expect(s).toContain('przeciętna powierzchnia');
      expect(s).toContain('budynki mieszkalne');
      expect(s).not.toMatch(/ (w|na|z)…/u);
    }
  });

  it('zapis w pliku: J wraca z drugim wskaźnikiem, a karta ma etykietę „Jedyne w Polsce”, liczbę „1 z N gmin/powiatów” i źródło', () => {
    const t = [...build.combos.keys()].sort()[0];
    expect(t).toBeDefined();
    const shards = encodeShards(build, '2026-12-01T00:00:00.000Z');
    const shard = shards[t.slice(0, 2)];
    const back = decodeHighlights(shard, t);
    const orig = build.byUnit.get(t) as Highlight[];
    expect(back.map((h) => h.type)).toEqual(orig.map((h) => h.type));
    const j = back.find((h) => h.type === 'J') as ComboHighlight;
    const src = build.combos.get(t)?.[0] as ComboHighlight;
    expect(j.compare).toMatchObject({ kind: 'J', second: src.compare.second, secondDir: src.compare.secondDir, count: 1, total: src.compare.total });
    expect(shard.ind.some((x) => x[0] === src.compare.second)).toBe(true);
    const card = highlightCards(shard, t).find((c) => c.highlight.type === 'J');
    expect(card?.label).toBe('Jedyne w Polsce');
    expect(card?.number).toBe(`1 z ${src.compare.total} ${levelWords(j.level).genPl}`);
    expect(card?.sentence).toMatch(/^Jedyn[aye] (gmina|powiat|województwo) w Polsce/u);
    expect(card?.sentence).toContain(String(j.year));
    expect(card?.source).toMatch(/^GUS BDL, \d{4}/u);
  });
});

describe('W42-H08 J: rzadkość', () => {
  it(`J ma najwyżej ${COMBO.maxShare * 100}% jednostek każdego poziomu, każdy J jest jedyny (1 jednostka) i z popularnych kategorii`, () => {
    const total: Record<string, number> = {};
    const withJ: Record<string, number> = {};
    for (const [t, hs] of build.byUnit) {
      const l = hs[0]?.level ?? 'gmi';
      total[l] = (total[l] ?? 0) + 1;
      const js = jOf(build, t);
      expect(js.length).toBeLessThanOrEqual(COMBO.perUnit);
      if (js.length) withJ[l] = (withJ[l] ?? 0) + 1;
      for (const j of js as ComboHighlight[]) {
        expect(j.compare.count).toBe(1);
        expect(build.meta.get(j.indicatorId)?.weight).toBeGreaterThanOrEqual(COMBO.minWeight);
        expect(build.meta.get(j.compare.second)?.weight).toBeGreaterThanOrEqual(COMBO.minWeight);
      }
    }
    expect(Object.values(withJ).reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
    for (const l of Object.keys(total)) expect(withJ[l] ?? 0).toBeLessThanOrEqual(Math.floor(COMBO.maxShare * total[l]));
  });
});

describe('W42-H08 J: liczba kart bez zmian', () => {
  it('J nigdy nie zmniejsza liczby kart: pełne 8 zostaje 8, bez J liczba bez zmian, nigdy ponad 8', () => {
    const max = config.thresholds.maxCount;
    const bad = [...build.byUnit].filter(([t, hs]) => {
      const before = noJ.byUnit.get(t)?.length ?? 0;
      const hasJ = jOf(build, t).length > 0;
      return hs.length < before || hs.length > max || (!hasJ && hs.length !== before) || (before === max && hs.length !== max);
    });
    expect(bad.map(([t]) => t)).toEqual([]);
    expect([...build.byUnit.keys()].filter((t) => jOf(build, t).length).length).toBeGreaterThan(0);
  });

  it('pickCombos: przy 8 kartach J zastępuje najsłabszą albo kartę swojego wskaźnika; słabszy J nie wchodzi', () => {
    const regular: Highlight[] = Array.from({ length: 8 }, (_, i) => ({
      type: 'K', indicatorId: `k${i}`, level: 'gmi', year: 2025, value: i, score: 3 - i * 0.2,
      compare: { kind: 'K', dir: 1, rank: 1, total: 2479, beyond: 0 },
    }));
    const cand = (score: number): ComboCandidate => ({ ...J('gmi', 1, -1), score, key: 'a+b|J|1-1', valDir: 0 });
    const strong = pickCombos([cand(2)], regular, config);
    expect(strong.combos).toHaveLength(1);
    expect(strong.regular).toHaveLength(7);
    expect(strong.regular.some((h) => h.indicatorId === 'k7')).toBe(false);
    const weak = pickCombos([cand(1)], regular, config);
    expect(weak.combos).toHaveLength(0);
    expect(weak.regular).toHaveLength(8);
    // Karta pierwszego wskaźnika pary (jego wartość jest w zdaniu J) ustępuje J zamiast najsłabszej; liczba kart bez zmian.
    const withOwn = regular.map((h, i) => (i === 2 ? { ...h, indicatorId: 'a' } : h));
    const own = pickCombos([cand(2.8)], withOwn, config);
    expect(own.combos).toHaveLength(1);
    expect(own.regular.map((h) => h.indicatorId)).toEqual(['k0', 'k1', 'k3', 'k4', 'k5', 'k6', 'k7']);
    // Karta pierwszego wskaźnika mocniejsza od J (np. „najwięcej w Polsce”) zostaje, J nie wchodzi.
    expect(pickCombos([cand(2.5)], withOwn, config).combos).toHaveLength(0);
  });
});

describe('W42-H08 J na stronie miejsca', () => {
  const units = unitsData as SlugUnit[];
  const shard0 = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
  // Ostatni wyróżnik Wieliczki zastąpiony J (wskaźniki z pliku: pierwszy i drugi z listy).
  const rows = shard0.u['1219053'];
  const jRow = ['J', 0, 2025, 9.1, 900, 1, 1, -1, 2025, 2.1, 1, 2479, 12];
  const shard: HighlightsShard = { ...shard0, u: { ...shard0.u, '1219053': [jRow, ...rows.slice(0, -1)] } };
  const names = new Map(units.map((u) => [u.teryt, u.name]));
  const unit = units.find((u) => u.teryt === '1219053') as SlugUnit;

  it('karta J w sekcji „Co wyróżnia…”: nagłówek z etykiety, skala, zdanie „Jedyna gmina w Polsce…”, tyle samo kart', () => {
    const section = highlightsSection('1219053', 'Gmina Wieliczka', { shard, names });
    expect(section?.cards).toHaveLength(rows.length);
    const card = section?.cards[0];
    expect(card?.type).toBe('J');
    expect(card?.heading).toBe('Jedyne w Polsce');
    expect(card?.visual?.kind).toBe('scale');
    expect(card?.sentence).toMatch(/^Jedyna gmina w Polsce/u);
    expect(section?.mainFact).toBe(`${shard.ind[0][0]}|J`);
    const page = buildUnitPage(unit, profileData as unknown as PageProfile, { units, paths: buildUnitPaths(units), indicators, highlights: { shard, names } });
    const html = renderUnitPage({ ...page, level: unit.level, centroid: null }, { css: ['/assets/index.css'] });
    expect(html.match(/<article/g)).toHaveLength(rows.length);
    expect(html).toContain('<h3 class="font-bold">Jedyne w Polsce</h3>');
    expect(page.title.length).toBeLessThanOrEqual(65);
  });
});
