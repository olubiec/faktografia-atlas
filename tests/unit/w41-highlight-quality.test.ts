// W41-H07: sito jakości wyróżników – bez „X razy więcej” przy medianie bliskiej zera i bez wyskoków jednego roku.
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import { candidatesFrom, type Candidate } from '@/core/highlights/candidates';
import { prepareAll } from '@/core/highlights/prepare';
import type { HighlightSource, HighlightsConfig } from '@/core/highlights/types';

// Mała sztuczna „Polska”: 101 gmin, próg liczby jednostek obniżony, żeby rozkład liczył się na tej próbie.
const cfg: HighlightsConfig = { ...config, levels: { ...config.levels, gmi: { minUnits: 50 } } };
const ids = Array.from({ length: 101 }, (_, i) => String(1000001 + i));
const target = ids[100];
const units = ids.map((teryt) => ({ teryt, level: 'gmi' as const, parent: null, name: teryt }));

function source(years: number[], row: (i: number) => (number | null)[]): HighlightSource {
  const values = Object.fromEntries(ids.map((t, i) => [t, row(i)]));
  return { id: 'b1', name: 'Udział terenów testowych', unit: 'ha', topic: 'test', years, values, derived: false };
}

function candidates(src: HighlightSource): Candidate[] {
  const { list } = prepareAll({ sources: [src], units, neighbours: {}, population: {}, config: cfg });
  const p = list.find((x) => x.level === 'gmi');
  if (!p) throw new Error('brak przygotowanego wskaźnika');
  return candidatesFrom(p, { teryt: target, population: null, ring: undefined, config: cfg }, src.years[src.years.length - 1]);
}

/** Rozkład 101 wartości: 50 niskich, mediana, 48 średnich, p99 = 40, badane miejsce = 50 (największe). */
function level(low: number, median: number): HighlightSource {
  return source([2025], (i) => [i < 50 ? low : i === 50 ? median : i < 99 ? Math.max(median, 10) : i === 99 ? 40 : 50]);
}

describe('M (wobec typowego miejsca) tylko przy medianie wyraźnie powyżej zera', () => {
  it('próg jest w config/highlights.json', () => {
    expect(config.thresholds.mMinMedianShare).toBe(0.05);
    expect(config.penalties.oneYearFactor).toBe(0.4);
  });
  it('mediana 0,18 przy p99 40: porównanie do prawie zera odpada (brak kandydata M)', () => {
    const c = candidates(level(0.05, 0.18));
    expect(c.find((x) => x.type === 'M')).toBeUndefined();
    // Skrajność wobec kraju zostaje – odpada tylko „X razy więcej”.
    expect(c.some((x) => x.type === 'K' || x.type === 'R')).toBe(true);
  });
  it('mediana 6 przy p99 40: kandydat M jest', () => {
    const m = candidates(level(1, 6)).find((x) => x.type === 'M');
    expect(m?.compare).toMatchObject({ kind: 'M', median: 6 });
  });
});

describe('kara „wyskok jednego roku” dla K, R i M', () => {
  // Pozostałe gminy: stałe wartości 1…100 w każdym roku; badane miejsce w 2025 r. = 200 (najwyżej w kraju).
  const years = [2023, 2024, 2025];
  const run = (prev: number) => candidates(source(years, (i) => (i === 100 ? [prev, prev, 200] : [i + 1, i + 1, i + 1])));
  const score = (c: Candidate[], types: string[]) => c.find((x) => types.includes(x.type))?.score ?? Number.NaN;

  it('skrajne tylko w ostatnim roku (wcześniej w środku rozkładu): punkty K/R i M × oneYearFactor', () => {
    const once = run(50);
    const always = run(200);
    expect(score(once, ['K', 'R'])).toBeCloseTo(score(always, ['K', 'R']) * config.penalties.oneYearFactor, 6);
    expect(score(once, ['M'])).toBeCloseTo(score(always, ['M']) * config.penalties.oneYearFactor, 6);
  });
  it('skrajne trzy lata z rzędu: bez kary (punkty jak bez historii)', () => {
    const always = run(200);
    const noHistory = candidates(source([2025], (i) => [i === 100 ? 200 : i + 1]));
    expect(score(always, ['K', 'R'])).toBeCloseTo(score(noHistory, ['K', 'R']), 6);
    expect(score(always, ['M'])).toBeCloseTo(score(noHistory, ['M']), 6);
  });
  it('w skrajnych 25% rok wcześniej: bez kary', () => {
    const near = run(90);
    expect(score(near, ['K', 'R'])).toBeCloseTo(score(run(200), ['K', 'R']), 6);
  });
});
