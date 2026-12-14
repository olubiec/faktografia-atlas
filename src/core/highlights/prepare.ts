// Przygotowanie źródeł: rozkład kraju dla każdego wskaźnika × poziomu (liczony raz), zmiana w oknie 10 lat, percentyle do korelacji.
// Normalizacja per wskaźnik: porównujemy miejsca (percentyl, ranga), nie surowe liczby – dzięki temu setki wskaźników są porównywalne.
import { medianOf, quantile } from '../facts/percentiles';
import type { Level } from '../facts/types';
import { windowHasBoundaryChange } from '../facts/boundaries';
import { isSmallBaseShare } from './quality';
import { describe } from './sources';
import type { DistTuple, HighlightSource, HighlightsInput, SourceMeta } from './types';

export const LEVELS: readonly Level[] = ['woj', 'pow', 'gmi'];

export function levelOfTeryt(t: string): Level {
  return t.length === 2 ? 'woj' : t.length === 4 ? 'pow' : 'gmi';
}

export interface Prepared {
  src: HighlightSource;
  meta: SourceMeta;
  level: Level;
  yi: number;
  year: number;
  at: Map<string, number>;
  sorted: number[];
  median: number;
  dist: DistTuple;
  /** Wszystkie wartości ≥ 0 (stosunek do mediany i zmiana względna mają sens). */
  nonNegative: boolean;
  /** Percentyl jednostki po indeksie poziomu (NaN = brak) – do korelacji wskaźników. */
  pct: Float64Array;
  /** Zmiana w oknie: TERYT → [wartość z początku, zmiana]; absolute = różnica (pkt proc. / jednostki), inaczej względna. */
  change: Map<string, [number, number]>;
  changeSorted: number[];
  changeAbsolute: boolean;
  fromYear: number | null;
  /** Wartości jednostek tego poziomu w województwie (posortowane) – typ W. */
  byWoj: Map<string, number[]>;
}

export interface LevelIndex {
  ids: string[];
  index: Map<string, number>;
}

const round = (n: number) => Number(n.toPrecision(4));

function distOf(sorted: readonly number[], median: number, bins: number): DistTuple {
  const lo = quantile(sorted, 0.01);
  const hi = quantile(sorted, 0.99);
  const b = new Array<number>(bins).fill(0);
  for (const v of sorted) {
    const k = hi > lo ? Math.floor(((Math.min(Math.max(v, lo), hi) - lo) / (hi - lo)) * bins) : 0;
    b[Math.min(k, bins - 1)]++;
  }
  return [round(median), round(lo), round(hi), b];
}

function prepareOne(src: HighlightSource, meta: SourceMeta, level: Level, lx: LevelIndex, inp: HighlightsInput): Prepared | null {
  const { config } = inp;
  const minUnits = config.levels[level].minUnits;
  let yi = -1;
  for (let i = src.years.length - 1; i >= 0 && yi < 0; i--) {
    let c = 0;
    for (const t of lx.ids) if (typeof src.values[t]?.[i] === 'number') c++;
    if (c >= minUnits) yi = i;
  }
  if (yi < 0) return null;
  const at = new Map<string, number>();
  for (const t of lx.ids) {
    const v = src.values[t]?.[yi];
    if (typeof v === 'number' && Number.isFinite(v)) at.set(t, v);
  }
  const sorted = [...at.values()].sort((a, b) => a - b);
  // Odsetek z małej podstawy (W42-H10, quality.ts): 100% z 1 mieszkania to nie fakt – wskaźnik nie jest porównywany na tym poziomie.
  if (isSmallBaseShare(meta.unit, sorted)) return null;
  const median = medianOf(sorted);
  const nonNegative = sorted[0] >= 0;
  const pct = new Float64Array(lx.ids.length).fill(Number.NaN);
  for (const [t, v] of at) pct[lx.index.get(t) as number] = fastPercentile(sorted, v);
  const byWoj = new Map<string, number[]>();
  if (level !== 'woj') for (const [t, v] of at) (byWoj.get(t.slice(0, 2)) ?? byWoj.set(t.slice(0, 2), []).get(t.slice(0, 2)))?.push(v);
  for (const list of byWoj.values()) list.sort((a, b) => a - b);
  const fromYear = src.years[yi] - config.changeYears;
  const fi = src.years.indexOf(fromYear);
  const changeAbsolute = !nonNegative || meta.unit === '%';
  const change = new Map<string, [number, number]>();
  if (fi >= 0) {
    for (const [t, v] of at) {
      const a = src.values[t]?.[fi];
      if (typeof a !== 'number' || !Number.isFinite(a)) continue;
      if (windowHasBoundaryChange(inp.boundaryYears?.[t] ?? [], fromYear, src.years[yi])) continue;
      // Zmiana względna od bardzo małej podstawy („z 0,04 do 3” = +8000%) to zwykle zmiana sprawozdawczości, nie trend.
      if (!changeAbsolute && (a <= 0 || a < config.thresholds.minChangeBase * median)) continue;
      change.set(t, [a, changeAbsolute ? v - a : (v - a) / a]);
    }
  }
  const changeSorted = [...change.values()].map((c) => c[1]).sort((x, y) => x - y);
  return {
    src, meta, level, yi, year: src.years[yi], at, sorted, median, dist: distOf(sorted, median, config.bins), nonNegative,
    pct, change, changeSorted, changeAbsolute, fromYear: fi >= 0 ? fromYear : null, byWoj,
  };
}

/** Wszystkie wskaźniki × poziomy; próg config.levels[poziom].minUnits (jednostki z wartością) i świeżość: odpadają za stare (rok < najnowszy − maxAgeYears na danym poziomie). */
export function prepareAll(inp: HighlightsInput): { list: Prepared[]; levels: Record<Level, LevelIndex> } {
  const levels = {} as Record<Level, LevelIndex>;
  for (const l of LEVELS) {
    const ids = inp.units.filter((u) => u.level === l).map((u) => u.teryt).sort();
    levels[l] = { ids, index: new Map(ids.map((t, i) => [t, i])) };
  }
  const list: Prepared[] = [];
  for (const src of inp.sources) {
    const meta = describe(src, inp.config);
    for (const l of LEVELS) {
      const p = prepareOne(src, meta, l, levels[l], inp);
      if (p) list.push(p);
    }
  }
  const newest: Partial<Record<Level, number>> = {};
  for (const p of list) newest[p.level] = Math.max(newest[p.level] ?? 0, p.year);
  return { list: list.filter((p) => p.year >= (newest[p.level] ?? 0) - inp.config.maxAgeYears), levels };
}

/** Pierwszy indeks z wartością ≥ v (lub > v przy strict) – wyszukiwanie binarne w posortowanej liście. */
function bound(sorted: readonly number[], v: number, strict: boolean): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] < v || (strict && sorted[mid] === v)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Percentyl 0–100 jak percentileOf z facts/percentiles.ts (remisy = środek przedziału), ale w czasie log N. */
export function fastPercentile(sorted: readonly number[], v: number): number {
  const n = sorted.length;
  if (n < 2) return 50;
  const lo = bound(sorted, v, false);
  const hi = bound(sorted, v, true);
  return Math.round(((lo + hi - 1) / 2 / (n - 1)) * 100);
}

/** Ranga od bliższego końca z uczciwymi remisami (remis liczy się na niekorzyść): 1 = skrajna wartość. */
export function rankOf(sorted: readonly number[], v: number): { rank: number; dir: 1 | -1; beyond: number } {
  const below = bound(sorted, v, false);
  const notAbove = bound(sorted, v, true);
  const top = sorted.length - below;
  const bottom = notAbove;
  // beyond = ile jednostek ma wartość ściśle dalej od środka (do zdania „Wyższą wartość ma …”).
  return top <= bottom ? { rank: top, dir: 1, beyond: sorted.length - notAbove } : { rank: bottom, dir: -1, beyond: below };
}
