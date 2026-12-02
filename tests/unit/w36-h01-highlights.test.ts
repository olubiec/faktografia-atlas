import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import type { Level } from '@/core/facts/types';
import { CorrelationCache } from '@/core/highlights/correlation';
import { selectUnit } from '@/core/highlights/select';
import { buildHighlights } from '@/core/highlights/select';
import { categoryOf, displayName, mainSources, mergeSources, weightOf, type MainIndicator } from '@/core/highlights/sources';
import type { Candidate } from '@/core/highlights/candidates';
import type { Prepared } from '@/core/highlights/prepare';
import type { Highlight, HighlightSource, HighlightsInput } from '@/core/highlights/types';

// Wycinek prawdziwych danych (opis w pliku: pole $opis). Czytany przez fs – plik jest duży, nie importujemy go jako modułu.
const fx = JSON.parse(readFileSync(new URL('../fixtures/highlights/national-sample.json', import.meta.url), 'utf8')) as {
  units: [string, Level, string][];
  names: Record<string, string>;
  indicators: MainIndicator[];
  values: Record<string, { years: number[]; values: Record<string, (number | null)[]> }>;
  library: HighlightSource[];
  rings: HighlightsInput['neighbours'];
};

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

function input(edit?: (sources: HighlightSource[]) => HighlightSource[], extra: Partial<HighlightsInput> = {}): HighlightsInput {
  const units = fx.units.map(([teryt, level, parent]) => ({ teryt, level, parent: parent || null, name: fx.names[teryt] ?? teryt }));
  let sources = mergeSources(mainSources(fx.indicators, fx.values), fx.library);
  if (edit) sources = edit(sources);
  const pop = fx.values.population;
  const last = pop.years.length - 1;
  const population = Object.fromEntries(Object.entries(pop.values).map(([t, r]) => [t, r[last] as number]));
  return { sources, units, neighbours: fx.rings, population, config, ...extra };
}

const base = buildHighlights(input());
const of = (t: string) => base.byUnit.get(t) ?? [];
const categoryOfId = (id: string | null) => (id ? (base.meta.get(id)?.category ?? '') : '');

describe('źródła: jeden zestaw dla strony startowej, profilu i stron miejsc', () => {
  it('zmienna biblioteki, która jest tą samą zmienną BDL co wskaźnik główny, znika (zostaje wskaźnik główny)', () => {
    const ids = mergeSources(mainSources(fx.indicators, fx.values), fx.library).map((s) => s.id);
    expect(ids).toContain('dwellings-per-1000');
    expect(ids).not.toContain('b747060');
    expect(ids).toContain('b1243');
  });
  it('kategoria i waga z config/highlights.json: wpis wskaźnika głównego albo pierwsza pasująca kategoria', () => {
    expect(categoryOf({ id: 'dwellings-per-1000', name: 'x', topic: 'x' }, config)).toBe('mieszkania');
    expect(categoryOf({ id: 'b1', name: 'Wypadki drogowe na 100 tys. ludności', topic: 'wypadki' }, config)).toBe('bezpieczenstwo');
    expect(categoryOf({ id: 'b2', name: 'Zwiedzający muzea i oddziały', topic: 'muzea' }, config)).toBe('kultura');
    expect(weightOf({ id: 'population', name: 'Ludność' }, 'ludnosc', config)).toBe(1);
    expect(weightOf({ id: 'b3', name: 'Maksymalna cena wskaźnikowa wody' }, 'infrastruktura', config)).toBeLessThan(0.6);
  });
  it('nazwa do zdania bez powtórzonej jednostki i bez dopisku o przeliczeniu', () => {
    expect(displayName('Instytucje otoczenia biznesu na 10 tys. podmiotów', 'na 10 tys. podmiotów')).toBe('Instytucje otoczenia biznesu');
    expect(displayName('Udzielone noclegi ogółem styczeń-grudzień na 10000 ludności', 'na 1000 mieszkańców')).toBe('Udzielone noclegi ogółem');
  });
});

describe('dobór wyróżników na prawdziwych danych', () => {
  it('determinizm: dwa wywołania i odwrócona kolejność jednostek oraz źródeł dają ten sam wynik', () => {
    const again = buildHighlights(input());
    const rev = input((s) => [...s].reverse());
    const reversed = buildHighlights({ ...rev, units: [...rev.units].reverse() });
    const sorted = (m: Map<string, Highlight[]>) => JSON.stringify([...m].sort(([a], [b]) => a.localeCompare(b)));
    expect(sorted(again.byUnit)).toBe(sorted(base.byUnit));
    expect(sorted(reversed.byUnit)).toBe(sorted(base.byUnit));
  });
  it('każda jednostka z ≥ 4 wskaźnikami ma 4–8 wyróżników; wskaźnik raz, ≤ 2 z kategorii, ≤ 1 na kategorię + typ, ≤ 3 jednego typu', () => {
    let checked = 0;
    for (const [, hs] of base.byUnit) {
      const withValue = new Set(hs.map((h) => h.indicatorId));
      if (withValue.size < 4) continue;
      checked++;
      expect(hs.length).toBeGreaterThanOrEqual(4);
      expect(hs.length).toBeLessThanOrEqual(8);
      const real = hs.filter((h) => h.indicatorId !== null);
      expect(new Set(real.map((h) => h.indicatorId)).size).toBe(real.length);
      const count = (k: (h: Highlight) => string) => Math.max(0, ...Object.values(Object.groupBy(real, k)).map((g) => g?.length ?? 0));
      expect(count((h) => categoryOfId(h.indicatorId))).toBeLessThanOrEqual(config.thresholds.perCategory);
      expect(count((h) => `${categoryOfId(h.indicatorId)}|${h.type}`)).toBeLessThanOrEqual(config.thresholds.perCategoryType);
      expect(count((h) => h.type)).toBeLessThanOrEqual(config.thresholds.perType);
    }
    expect(checked).toBeGreaterThan(2000);
  });
  it('Wieliczka: nowe mieszkania 4,5–5,1 razy więcej niż w typowej gminie i zwiedzający muzea w czołówce kraju', () => {
    const hs = of('1219053');
    const m = hs.find((h) => h.indicatorId === 'dwellings-per-1000');
    expect(m?.type).toBe('M');
    expect(m?.compare.kind === 'M' && m.compare.ratio).toBeGreaterThanOrEqual(4.5);
    expect(m?.compare.kind === 'M' && m.compare.ratio).toBeLessThanOrEqual(5.1);
    const museum = hs.find((h) => h.indicatorId === 'b1243');
    expect(museum?.compare.kind === 'K' && museum.compare.rank).toBeLessThanOrEqual(15);
  });
  it('powiat tatrzański: fakt główny to noclegi wobec typowego powiatu, punkty ograniczone limitem siły M', () => {
    const lead = of('1217')[0];
    expect(lead.indicatorId).toBe('tourist-nights-per-1000');
    expect(lead.type).toBe('M');
    // Siła M = min(5, log2 stosunku); stosunek ~70 dałby 6,1 – liczy się limit. Ewentualna korekta powszechności to × 0,85^k.
    const capped = config.thresholds.ratioCap * config.typeWeights.M * config.indicators['tourist-nights-per-1000'].weight;
    const k = Math.round(Math.log(lead.score / capped) / Math.log(config.thresholds.commonFactor));
    expect(k).toBeGreaterThanOrEqual(0);
    expect(k).toBeLessThanOrEqual(config.thresholds.commonPasses);
    expect(lead.score).toBeCloseTo(capped * config.thresholds.commonFactor ** k, 5);
    expect(lead.compare.kind === 'M' && lead.compare.ratio).toBeGreaterThan(32);
  });
  it('wskaźnik prawie identyczny z innym (|r| ≥ 0,95) nie pojawia się obok niego – zostaje jedna miara', () => {
    const copy = (s: HighlightSource[]) => {
      const src = s.find((x) => x.id === 'forest-cover') as HighlightSource;
      return [...s, { ...clone(src), id: 'b999', name: 'Lesistość kopia', topic: 'kopia', bdlVarId: 999 }];
    };
    const b = buildHighlights(input(copy));
    expect([...b.byUnit.values()].flat().some((h) => h.indicatorId === 'b999')).toBe(false);
  });
});

describe('kary i bezpieczniki', () => {
  const editValue = (id: string, t: string, value: number) => (s: HighlightSource[]) =>
    s.map((x) => (x.id === id ? { ...x, values: { ...x.values, [t]: x.values[t].map((v, i, a) => (i === a.length - 1 ? value : v)) } } : x));
  it('0 we wskaźniku „na 1000” w gminie > 5 000 mieszkańców nie daje kandydata', () => {
    const b = buildHighlights(input(editValue('dwellings-per-1000', '1219053', 0)));
    expect((b.byUnit.get('1219053') ?? []).some((h) => h.indicatorId === 'dwellings-per-1000')).toBe(false);
  });
  it('gmina < 5 000 mieszkańców: punkty × 0,6 we wskaźnikach „na 1000”', () => {
    const pop = input().population;
    const small = buildHighlights(input(undefined, { population: { ...pop, '1219053': 4000 } }));
    const a = of('1219053').find((h) => h.indicatorId === 'dwellings-per-1000');
    const b = (small.byUnit.get('1219053') ?? []).find((h) => h.indicatorId === 'dwellings-per-1000');
    expect(b?.score).toBeCloseTo((a?.score ?? 0) * config.penalties.smallFactor, 5);
  });
  it('okno ze zmianą granic (skok powierzchni > 3%) nie daje wyróżnika Z', () => {
    const withZ = [...base.byUnit].find(([, hs]) => hs.some((h) => h.type === 'Z')) as [string, Highlight[]];
    const b = buildHighlights(input(undefined, { boundaryYears: { [withZ[0]]: [2020] } }));
    expect((b.byUnit.get(withZ[0]) ?? []).some((h) => h.type === 'Z')).toBe(false);
  });
});

describe('uczciwość, karta P i powszechność', () => {
  const fake = (id: string, category: string, type: Candidate['type'], score: number, valDir: number, soft = false): Candidate => {
    const p = { meta: { id, name: id, unit: '%', topic: id, category, weight: 1, valence: 'u', derived: false }, level: 'gmi', pct: new Float64Array(0) } as unknown as Prepared;
    return { type, indicatorId: id, level: 'gmi', year: 2025, value: 1, compare: { kind: 'K', dir: 1, rank: 1, total: 100, beyond: 0 }, score, p, valDir, soft, key: `${id}|${type}|1` };
  };
  const lim = { config, corr: new CorrelationCache(30) };
  it('same plusy → najsłabszy ustępuje kandydatowi „w dół” z ≥ 50% jego punktów', () => {
    const cands = [fake('a', 'c1', 'K', 3, 1), fake('b', 'c2', 'K', 2, 1), fake('c', 'c3', 'K', 1, 1), fake('d', 'c4', 'K', 0.6, -1)];
    const ids = selectUnit(cands, lim).map((h) => h.indicatorId);
    expect(ids).toContain('d');
    expect(ids).not.toContain('c');
  });
  it('jednostka bez mocnych kandydatów dostaje kartę P z liczbą wskaźników typowych', () => {
    const cands = ['a', 'b', 'c', 'd'].map((id, i) => fake(id, `c${i}`, 'T', 0.3, 0, true));
    const hs = selectUnit(cands, lim);
    const p = hs.find((h) => h.type === 'P');
    expect(p?.compare).toEqual({ kind: 'P', typical: 4, of: 4 });
    expect(hs.length).toBeGreaterThanOrEqual(4);
  });
  it('po korekcie powszechności żaden fakt główny (wskaźnik + typ + kierunek) nie przekracza 10% gmin', () => {
    const leads = new Map<string, number>();
    let n = 0;
    for (const [t, hs] of base.byUnit) {
      if (t.length !== 7 || !hs[0] || hs[0].type === 'T' || hs[0].type === 'P') continue;
      n++;
      const c = hs[0].compare;
      const dir = 'dir' in c ? c.dir : c.kind === 'M' ? Math.sign(c.ratio - 1) : 0;
      const k = `${hs[0].indicatorId}|${hs[0].type}|${dir}`;
      leads.set(k, (leads.get(k) ?? 0) + 1);
    }
    expect(Math.max(...leads.values()) / n).toBeLessThanOrEqual(config.thresholds.commonShare + 0.02);
  });
});
