// Kandydaci na wyróżniki jednej jednostki (docs/CIEKAWOSTKI.md §C2–§C3): siła × waga typu × waga kategorii × kary.
import type { NeighbourRing } from '../facts/types';
import { quantile } from '../facts/percentiles';
import { fastPercentile, rankOf, type Prepared } from './prepare';
import type { Dir, Highlight, HighlightsConfig } from './types';

export interface Candidate extends Highlight {
  p: Prepared;
  /** +1 = „lepiej” według kierunku wskaźnika, −1 = „gorzej”, 0 = bez oceny. */
  valDir: number;
  /** Miękki: tylko do wypełnienia (ogon > progu K albo typ T). */
  soft: boolean;
  /** Klucz powszechności faktu głównego: wskaźnik + typ + kierunek. */
  key: string;
}

export interface UnitContext {
  teryt: string;
  population: number | null;
  ring: NeighbourRing | undefined;
  config: HighlightsConfig;
}

const PER_CAPITA = /na 1000|na 10 tys|na 1 km|%/;
const NICE = [1, 2, 2.5, 5];

/** Najbliższy „okrągły” próg w stronę mediany: 1, 2, 2,5, 5 × 10^n. */
export function niceThreshold(v: number, dir: Dir): number {
  if (v <= 0) return 0;
  const exp = Math.floor(Math.log10(v));
  const steps = [-1, 0, 1].flatMap((e) => NICE.map((m) => m * 10 ** (exp + e)));
  const fit = dir === 1 ? steps.filter((s) => s <= v * (1 + 1e-9)) : steps.filter((s) => s >= v * (1 - 1e-9));
  return Number((dir === 1 ? Math.max(...fit) : Math.min(...fit)).toPrecision(6));
}

/** Mnożnik kar wspólny dla typów opartych na wartości (mała próba, skok rejestrowy, świeżość). */
function valuePenalty(p: Prepared, t: string, v: number, ctx: UnitContext, newestYear: number): number {
  const pen = ctx.config.penalties;
  let f = 1;
  const perCapita = PER_CAPITA.test(p.meta.unit) || p.meta.derived;
  if (p.level === 'gmi' && perCapita && ctx.population !== null && ctx.population < pen.smallPopulation) f *= pen.smallFactor;
  if (p.nonNegative) {
    const prev = [p.yi - 1, p.yi - 2, p.yi - 3].map((i) => p.src.values[t]?.[i]).filter((x): x is number => typeof x === 'number');
    const mean = prev.length === 3 ? (prev[0] + prev[1] + prev[2]) / 3 : null;
    if (mean !== null && mean > 0 && Math.abs(v / mean - 1) > pen.jump) f *= pen.jumpFactor;
  }
  if (p.year < newestYear - 1) f *= pen.staleFactor;
  return f;
}

/** Jeden krok rok do roku większy niż stepShare całej zmiany w oknie = przeklasyfikowanie, nie trend. */
function stepPenalty(p: Prepared, t: string, total: number, ctx: UnitContext): number {
  if (p.fromYear === null || total === 0) return 1;
  const fi = p.src.years.indexOf(p.fromYear);
  const row = p.src.values[t] ?? [];
  const pts = row.slice(fi, p.yi + 1).filter((x): x is number => typeof x === 'number');
  if (pts.length < 3) return 1;
  const whole = pts[pts.length - 1] - pts[0];
  if (whole === 0) return 1;
  let max = 0;
  for (let i = 1; i < pts.length; i++) max = Math.max(max, Math.abs(pts[i] - pts[i - 1]));
  return max > ctx.config.penalties.stepShare * Math.abs(whole) ? ctx.config.penalties.stepFactor : 1;
}

// Posortowane wartości poziomu w latach przed bieżącym (indeks roku → lista), liczone leniwie raz na wskaźnik × poziom.
const pastSorted = new WeakMap<Prepared, Map<number, number[] | null>>();

function sortedAt(p: Prepared, i: number, minUnits: number): number[] | null {
  const cache = pastSorted.get(p) ?? pastSorted.set(p, new Map()).get(p) as Map<number, number[] | null>;
  let list = cache.get(i);
  if (list === undefined) {
    const vals: number[] = [];
    for (const t of p.at.keys()) {
      const x = p.src.values[t]?.[i];
      if (typeof x === 'number' && Number.isFinite(x)) vals.push(x);
    }
    list = vals.length >= minUnits ? vals.sort((a, b) => a - b) : null;
    cache.set(i, list);
  }
  return list;
}

/** Kara „wyskok jednego roku” (K, R, M): skrajne oneYearTail teraz, a w żadnym z poprzednich lat z danymi nie w skrajnych oneYearPrevTail po tej samej stronie. */
function oneYearPenalty(p: Prepared, t: string, v: number, dir: Dir, ctx: UnitContext): number {
  const pen = ctx.config.penalties;
  const now = rankOf(p.sorted, v);
  if (now.dir !== dir || now.rank / p.sorted.length > pen.oneYearTail) return 1;
  const minUnits = ctx.config.levels[p.level].minUnits;
  let seen = 0;
  for (let i = p.yi - 1; i >= 0 && seen < pen.oneYearLookback; i--) {
    const x = p.src.values[t]?.[i];
    const sorted = typeof x === 'number' && Number.isFinite(x) ? sortedAt(p, i, minUnits) : null;
    if (!sorted || typeof x !== 'number') continue;
    seen++;
    const r = rankOf(sorted, x);
    if (r.dir === dir && r.rank / sorted.length <= pen.oneYearPrevTail) return 1;
  }
  // Bez historii nie ma czego porównać – kary nie ma.
  return seen > 0 ? pen.oneYearFactor : 1;
}

const valOf = (p: Prepared): number => (p.meta.valence === 'u' ? 1 : p.meta.valence === 'd' ? -1 : 0);

/** Kandydaci jednostki z jednego wskaźnika (wszystkie typy, punkty przed korektą powszechności). */
export function candidatesFrom(p: Prepared, ctx: UnitContext, newestYear: number): Candidate[] {
  const { teryt: t, config } = ctx;
  const th = config.thresholds;
  const tw = config.typeWeights;
  const v = p.at.get(t);
  if (v === undefined) return [];
  const out: Candidate[] = [];
  const base = { indicatorId: p.meta.id, level: p.level, year: p.year, value: v, p };
  const add = (c: Omit<Candidate, keyof typeof base | 'key'>, dir: number) =>
    out.push({ ...base, ...c, key: `${p.meta.id}|${c.type}|${dir}` });
  const perCapita = PER_CAPITA.test(p.meta.unit) || p.meta.derived;
  // Bezpiecznik zera: „0 na 1000” w gminie > 5 000 mieszkańców to zwykle brak sprawozdania.
  if (v === 0 && perCapita && p.median > 0 && ctx.population !== null && ctx.population > config.penalties.smallPopulation) return [];
  const pen = valuePenalty(p, t, v, ctx, newestYear);
  const w = p.meta.weight;
  const val = valOf(p);
  const N = p.sorted.length;
  const { rank, dir, beyond } = rankOf(p.sorted, v);
  const tail = rank / N;
  if (tail <= th.softTail) {
    const strength = -Math.log10(Math.max(tail, 1 / N));
    const soft = tail > th.tail;
    const kPen = pen * oneYearPenalty(p, t, v, dir, ctx);
    const thr = rank >= 2 && rank <= th.rareMaxRank && N >= th.rareMinUnits && p.nonNegative ? niceThreshold(v, dir) : 0;
    const count = thr > 0 ? (dir === 1 ? p.sorted.filter((x) => x >= thr).length : p.sorted.filter((x) => x <= thr).length) : 0;
    if (thr > 0 && count >= rank && count <= th.rareMaxRank) {
      add({ type: 'R', compare: { kind: 'R', dir, threshold: thr, count, total: N }, score: strength * tw.R * w * kPen, valDir: dir * val, soft }, dir);
    } else {
      add({ type: 'K', compare: { kind: 'K', dir, rank, total: N, beyond }, score: strength * tw.K * w * kPen, valDir: dir * val, soft }, dir);
    }
  }
  // M tylko przy medianie wyraźnie powyżej zera (≥ mMinMedianShare × p99): „54 razy więcej niż 0,18” to artefakt, nie cecha.
  const medianOk = p.median >= th.mMinMedianShare * quantile(p.sorted, 0.99);
  if (!config.ratioExcluded.includes(p.meta.id) && p.nonNegative && p.median > 0 && medianOk && v > 0) {
    const ratio = v / p.median;
    if (ratio >= th.ratio || ratio <= 1 / th.ratio) {
      const d: Dir = ratio > 1 ? 1 : -1;
      const strength = Math.min(ratio > 1 ? th.ratioCap : th.ratioCapDown, Math.abs(Math.log2(ratio)));
      add({ type: 'M', compare: { kind: 'M', median: p.median, ratio }, score: strength * tw.M * w * pen * oneYearPenalty(p, t, v, d, ctx), valDir: d * val, soft: false }, d);
    }
  }
  const ch = p.change.get(t);
  if (ch && ch[1] !== 0 && p.fromYear !== null) {
    const r = rankOf(p.changeSorted, ch[1]);
    const ctail = r.rank / p.changeSorted.length;
    if (ctail <= th.changeTail) {
      // Kierunek = strona rozkładu zmian (1 = większy wzrost / mniejszy spadek niż prawie wszędzie); znak zmiany widać z wartości.
      const d: Dir = r.dir;
      const strength = -Math.log10(Math.max(ctail, 1 / p.changeSorted.length));
      const f = stepPenalty(p, t, ch[1], ctx) * (p.year < newestYear - 1 ? config.penalties.staleFactor : 1);
      add({ type: 'Z', compare: { kind: 'Z', dir: d, fromYear: p.fromYear, fromValue: ch[0], rank: r.rank, total: p.changeSorted.length, absolute: p.changeAbsolute }, score: strength * tw.Z * w * f, valDir: d * val, soft: false }, d);
    }
  }
  const ring = ctx.ring?.ids.map((n) => p.at.get(n)).filter((x): x is number => x !== undefined) ?? [];
  if (ring.length >= th.minNeighbours) {
    const min = Math.min(...ring);
    const max = Math.max(...ring);
    if (v > max || v < min) {
      const d: Dir = v > max ? 1 : -1;
      add({ type: 'S', compare: { kind: 'S', dir: d, count: ring.length, min, max }, score: 0.5 * Math.log2(ring.length + 1) * tw.S * w * pen, valDir: d * val, soft: false }, d);
    }
  }
  const inWoj = p.byWoj.get(t.slice(0, 2));
  if (inWoj && inWoj.length >= th.minWojUnits) {
    const r = rankOf(inWoj, v);
    if (r.rank <= th.wojTop && r.beyond === r.rank - 1) {
      add({ type: 'W', compare: { kind: 'W', dir: r.dir, rank: r.rank, total: inWoj.length }, score: -Math.log10(r.rank / inWoj.length) * tw.W * w * pen, valDir: r.dir * val, soft: false }, r.dir);
    }
  }
  if (Math.abs(fastPercentile(p.sorted, v) - 50) <= th.typicalBand) {
    add({ type: 'T', compare: { kind: 'T', median: p.median }, score: tw.T * w, valDir: 0, soft: true }, 0);
  }
  return out;
}
