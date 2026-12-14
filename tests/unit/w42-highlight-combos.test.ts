// W42-H08: wyróżnik J („jedyna gmina w Polsce, która…”) – połączenie dwóch skrajności niepowiązanych wskaźników.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import type { Level } from '@/core/facts/types';
import { COMBO } from '@/core/highlights/combos';
import { pearson } from '@/core/highlights/correlation';
import { buildHighlights } from '@/core/highlights/select';
import { mainSources, mergeSources, type MainIndicator } from '@/core/highlights/sources';
import type { ComboHighlight, HighlightSource, HighlightsInput } from '@/core/highlights/types';

// Wycinek prawdziwych danych (W36-H01); do niego dokładamy trzy wskaźniki testowe o znanym układzie skrajności.
const fx = JSON.parse(readFileSync(new URL('../fixtures/highlights/national-sample.json', import.meta.url), 'utf8')) as {
  units: [string, Level, string][];
  names: Record<string, string>;
  indicators: MainIndicator[];
  values: Record<string, { years: number[]; values: Record<string, (number | null)[]> }>;
  library: HighlightSource[];
  rings: HighlightsInput['neighbours'];
};

const gmi = fx.units.filter(([, l]) => l === 'gmi').map(([t]) => t).sort();
const N = gmi.length;
const X = gmi[100];
const Y = gmi[2000];
const topA = (i: number) => i >= Math.floor(N * 0.88);
const hash = (i: number) => (i * 7919) % N;
const hash2 = (i: number) => (i * 104729) % N;

/**
 * A: rośnie z indeksem; B: niezależne od A, a czołówka A ma w B wartości niskie; C: mocno zgodne z A poza czołówką A;
 * D: jak B (inne przemieszanie). Czołówkę A i B ma tylko X; czołówkę A i D mają X i Y (połączenie nie jest jedyne).
 */
function synthetic(): HighlightSource[] {
  const a: Record<string, number[]> = {};
  const b: Record<string, number[]> = {};
  const c: Record<string, number[]> = {};
  const d: Record<string, number[]> = {};
  gmi.forEach((t, i) => {
    a[t] = [i + 1];
    b[t] = [topA(i) ? (hash(i) % (N / 2)) + 1 : hash(i) + 1];
    d[t] = [topA(i) ? (hash2(i) % (N / 2)) + 1 : hash2(i) + 1];
    c[t] = [topA(i) ? Math.floor(N * 0.3) + (hash(i) % 100) : i + (hash(i) % Math.floor(N / 5))];
  });
  // X nie jest 1. w A ani w B (karta „najwięcej w Polsce” byłaby mocniejsza od J), ale jest w skrajnych 5% obu.
  a[X] = [N - 20];
  a[Y] = [N + 5];
  c[X] = d[X] = [3 * N];
  b[X] = [N - 20];
  c[Y] = d[Y] = [3 * N - 1];
  b[Y] = [Math.floor(N / 2)];
  // Każda miara w innej popularnej kategorii (waga ≥ COMBO.minWeight), żeby limity kategorii nie blokowały kart.
  const src = (id: string, name: string, path: string, values: Record<string, number[]>): HighlightSource =>
    ({ id, name, unit: '', topic: `test ${id}`, derived: false, path, years: [2025], values }) as HighlightSource;
  return [
    src('b9001', 'Testowa miara Alfa', 'RYNEK PRACY', a),
    src('b9002', 'Testowa miara Beta', 'BUDOWNICTWO MIESZKANIOWE', b),
    src('b9003', 'Testowa miara Gamma', 'WYPADKI', c),
    src('b9004', 'Testowa miara Delta', 'FINANSE PUBLICZNE', d),
  ];
}

function input(extra: HighlightSource[] = []): HighlightsInput {
  const units = fx.units.map(([teryt, level, parent]) => ({ teryt, level, parent: parent || null, name: fx.names[teryt] ?? teryt }));
  const pop = fx.values.population;
  const last = pop.years.length - 1;
  const population = Object.fromEntries(Object.entries(pop.values).map(([t, r]) => [t, r[last] as number]));
  return { sources: [...mergeSources(mainSources(fx.indicators, fx.values), fx.library), ...extra], units, neighbours: fx.rings, population, config };
}

const extra = synthetic();
const build = buildHighlights(input(extra));
const pairOf = (j: ComboHighlight) => [j.indicatorId, j.compare.second].sort().join('+');

/** Spearman niezależnie od kodu: Pearson na rangach wspólnych gmin. */
function spearman(x: Record<string, number[]>, y: Record<string, number[]>): number {
  const rank = (v: Record<string, number[]>) => {
    const order = [...gmi].sort((p, q) => v[p][0] - v[q][0]);
    const r = new Map(order.map((t, i) => [t, i]));
    return Float64Array.from(gmi, (t) => r.get(t) as number);
  };
  return pearson(rank(x), rank(y), 2);
}

/** Skrajności liczone niezależnie: ranga od bliższego końca (remisy na niekorzyść) ≤ 10% jednostek. */
function extremes(values: Map<string, number>): Map<string, number> {
  const all = [...values.values()];
  const out = new Map<string, number>();
  for (const [t, v] of values) {
    const top = all.filter((x) => x >= v).length;
    const bottom = all.filter((x) => x <= v).length;
    const [rank, dir] = top <= bottom ? [top, 1] : [bottom, -1];
    if (rank / all.length <= COMBO.tail) out.set(t, dir);
  }
  return out;
}

describe('W42-H08 wyróżnik J: jedyne w Polsce połączenie dwóch skrajności', () => {
  it('układ testowy: A i B oraz A i D niepowiązane (|r| < 0,3), A i C powiązane (0,3 ≤ |r| < 0,95)', () => {
    const [a, b, c, d] = extra.map((s) => s.values as Record<string, number[]>);
    expect(Math.abs(spearman(a, b))).toBeLessThan(COMBO.maxR);
    expect(Math.abs(spearman(a, d))).toBeLessThan(COMBO.maxR);
    expect(Math.abs(spearman(a, c))).toBeGreaterThanOrEqual(COMBO.maxR);
    expect(Math.abs(spearman(a, c))).toBeLessThan(config.thresholds.duplicate);
  });

  it('miejsce skrajne w A i B, gdzie tylko ono ma oba, dostaje J (1 z N, oba kierunki w górę)', () => {
    for (const t of [X]) {
      const j = (build.combos.get(t) ?? []).find((h) => pairOf(h) === 'b9001+b9002');
      expect(j?.type).toBe('J');
      expect(j?.compare.count).toBe(1);
      expect(j?.compare.total).toBe(N);
      expect(j?.compare.dir).toBe(1);
      expect(j?.compare.secondDir).toBe(1);
      expect(j?.compare.r).toBeLessThan(COMBO.maxR);
    }
  });

  it('połączenie, które mają 2 jednostki (A i D: X i Y), nie jest „jedyne” – brak J', () => {
    const all = [...build.combos.values()].flat();
    expect(all.some((h) => pairOf(h) === 'b9001+b9004')).toBe(false);
  });

  it('para skorelowana (|r| ≥ 0,3) nie daje J, choć tylko 2 jednostki mają obie skrajności', () => {
    const all = [...build.combos.values()].flat();
    expect(all.some((h) => pairOf(h) === 'b9001+b9003')).toBe(false);
  });

  it('J ma wagę jak K: −log10(ile / z ilu) × waga K × słabsza waga wskaźnika (bez kar dla miary bez „na 1000”)', () => {
    const j = (build.combos.get(X) ?? []).find((h) => pairOf(h) === 'b9001+b9002') as ComboHighlight;
    const w = Math.min(build.meta.get('b9001')?.weight ?? 0, build.meta.get('b9002')?.weight ?? 0);
    const base = -Math.log10(1 / N) * config.typeWeights.K * w;
    const k = Math.round(Math.log(j.score / base) / Math.log(config.thresholds.commonFactor));
    expect(k).toBeGreaterThanOrEqual(0);
    expect(j.score).toBeCloseTo(base * config.thresholds.commonFactor ** k, 5);
  });

  it('każdy J na prawdziwych danych: ≤ COMBO.maxUnits jednostek z obiema skrajnościami (sprawdzone niezależnie), |r| < 0,3, punkty ≥ progu', () => {
    const sources = new Map(input(extra).sources.map((s) => [s.id, s]));
    let n = 0;
    for (const [t, js] of build.combos) {
      expect(build.byUnit.get(t)?.length ?? 0).toBeLessThanOrEqual(config.thresholds.maxCount);
      for (const j of js) {
        n++;
        expect(j.compare.count).toBeGreaterThanOrEqual(1);
        expect(j.compare.count).toBeLessThanOrEqual(COMBO.maxUnits);
        expect(j.compare.r).toBeLessThan(COMBO.maxR);
        expect(j.score).toBeGreaterThanOrEqual(config.thresholds.minScore);
        if (n > 40) continue;
        const ids = fx.units.filter(([, l]) => l === j.level).map(([u]) => u);
        const at = (id: string, year: number) => {
          const s = sources.get(id) as HighlightSource;
          const yi = s.years.indexOf(year);
          return new Map(ids.flatMap((u) => (typeof s.values[u]?.[yi] === 'number' ? [[u, s.values[u][yi] as number] as const] : [])));
        };
        const ea = extremes(at(j.indicatorId, j.year));
        const eb = extremes(at(j.compare.second, j.compare.secondYear));
        expect(ea.get(t)).toBe(j.compare.dir);
        expect(eb.get(t)).toBe(j.compare.secondDir);
        const both = [...ea].filter(([u, d]) => d === j.compare.dir && eb.get(u) === j.compare.secondDir).length;
        expect(both).toBe(j.compare.count);
      }
    }
    expect(n).toBeGreaterThan(0);
  });

  it('determinizm: odwrócona kolejność źródeł i jednostek daje te same J', () => {
    const inp = input(extra);
    const rev = buildHighlights({ ...inp, sources: [...inp.sources].reverse(), units: [...inp.units].reverse() });
    const sorted = (m: Map<string, ComboHighlight[]>) => JSON.stringify([...m].sort(([a], [b]) => a.localeCompare(b)));
    expect(sorted(rev.combos)).toBe(sorted(build.combos));
  });
});
