// Klasy legendy mapy odtworzone z rozkładu karty (histogram gmin), żeby wykresy kart ról miały te same pasma co mapa.
// Mapa dzieli gminy na 5 klas kwantylowych (legendBreaks); histogram od 1. do 99. percentyla daje te same kwantyle z dokładnością do przedziału.
import { classColorToken } from '../map/classes';
import { roundSignificant } from '../map/calibrate';
import { axisPos } from './chart-axis';
import { histogramQuantile } from './role-charts';
import type { DistEntry } from './percentile-types';

/** Liczba klas legendy mapy. */
const CLASSES = 5;

export interface LegendBand {
  /** Początek i koniec pasma na osi (0–1). */
  from: number;
  to: number;
  /** Token koloru klasy (np. „--seq-3”) – ten sam, którym mapa maluje klasę. */
  token: string;
  /** Granice klasy w jednostkach wskaźnika; null = otwarty koniec. */
  low: number | null;
  high: number | null;
}

export interface LegendBands {
  /** Progi między klasami (rosnąco). */
  edges: number[];
  bands: LegendBand[];
  /** Numer klasy (od 0), w której leży wartość. */
  classOf: (value: number) => number;
}

/** Udział gmin poniżej wartości (z histogramu); do podziału klas między stronę ujemną i dodatnią. */
function shareBelow(d: DistEntry, v: number): number {
  if (v <= d.lo) return 0;
  if (v >= d.hi) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (histogramQuantile(d, mid) < v) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** Progi kwantylowe (tak jak mapa): 4 progi dla zwykłego wskaźnika, a przy wartościach ujemnych i dodatnich zero jest granicą klas. */
function rawEdges(d: DistEntry): number[] {
  if (d.lo < 0 && d.hi > 0) {
    const neg = shareBelow(d, 0);
    const kNeg = Math.min(CLASSES - 1, Math.max(1, Math.round(neg * CLASSES)));
    const kPos = CLASSES - kNeg;
    const out: number[] = [];
    for (let j = 1; j < kNeg; j++) out.push(histogramQuantile(d, (neg * j) / kNeg));
    out.push(0);
    for (let j = 1; j < kPos; j++) out.push(histogramQuantile(d, neg + ((1 - neg) * j) / kPos));
    return out;
  }
  return Array.from({ length: CLASSES - 1 }, (_, i) => histogramQuantile(d, (i + 1) / CLASSES));
}

/** Pasma legendy dla rozkładu; null, gdy rozkład nie pozwala wyznaczyć co najmniej dwóch klas. */
export function legendBands(d: DistEntry): LegendBands | null {
  if (d.hi <= d.lo || !d.b.length) return null;
  // Wąski rozrzut (np. 104–112) wymaga dokładniejszego zaokrąglenia niż zwykłe dwie cyfry.
  const digits = 2 + Math.max(0, Math.floor(Math.log10(Math.max(Math.abs(d.lo), Math.abs(d.hi)) / (d.hi - d.lo))));
  const rounded = rawEdges(d).map((e) => (e === 0 ? 0 : roundSignificant(e, digits)));
  // Powtórzone progi (np. dużo jednakowych wartości) zlewają klasy.
  const edges = rounded.filter((e, i) => i === 0 || e > rounded[i - 1]);
  if (!edges.length) return null;
  const n = edges.length + 1;
  const diverging = edges.includes(0) && d.lo < 0;
  const bands = Array.from({ length: n }, (_, i): LegendBand => ({
    from: i === 0 ? 0 : axisPos(d, edges[i - 1]),
    to: i === n - 1 ? 1 : axisPos(d, edges[i]),
    token: classColorToken(i, n, diverging ? 'diverging' : 'sequential', edges),
    low: i === 0 ? null : edges[i - 1],
    high: i === n - 1 ? null : edges[i],
  }));
  const classOf = (value: number) => edges.filter((e) => value >= e).length;
  return { edges, bands, classOf };
}

/** Progi do podpisania pod osią: pomija te, które stałyby za blisko poprzedniego (pozycje 0–1, minimalny odstęp `gap`). */
export function labelledEdges(d: DistEntry, edges: number[], gap = 0.16): { pos: number; value: number }[] {
  const out: { pos: number; value: number }[] = [];
  for (const value of edges) {
    const pos = axisPos(d, value);
    if (pos <= 0.04 || pos >= 0.96) continue;
    if (!out.length || pos - out[out.length - 1].pos >= gap) out.push({ pos, value });
  }
  return out;
}

/** Podpis klasy z legendy: „od 12 do 20” / „poniżej 5” / „powyżej 40”. */
export function bandText(band: LegendBand, fmt: (v: number) => string): string {
  if (band.low === null && band.high !== null) return `poniżej ${fmt(band.high)}`;
  if (band.high === null && band.low !== null) return `powyżej ${fmt(band.low)}`;
  return `od ${fmt(band.low ?? 0)} do ${fmt(band.high ?? 0)}`;
}

/** Gładki profil rozkładu: punkty (pozycja 0–1, wysokość 0–1) w środkach przedziałów, z zerem na obu końcach. */
export function profilePoints(d: DistEntry): { x: number; h: number }[] {
  const max = Math.max(...d.b, 1);
  const n = d.b.length;
  return [{ x: 0, h: 0 }, ...d.b.map((c, i) => ({ x: (i + 0.5) / n, h: c / max })), { x: 1, h: 0 }];
}
