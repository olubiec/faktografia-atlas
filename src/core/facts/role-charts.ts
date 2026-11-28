// Obliczenia do wykresów kart ról (odchylenie od mediany, kwartyle, kropki rozkładu, linia roczna).
// Czysta logika: widok tylko rysuje gotowe liczby i podpisy.
import type { IndicatorValues } from '../profile/profile';
import { fmtNumber } from './anomaly-cards';
import type { DistEntry } from './percentile-types';

const MINUS = '−';

/** Podpis odchylenia od mediany: „+37% względem mediany”; przy dużych lub nieliczalnych różnicach krotność albo różnica. */
export function deviationText(median: number, value: number): string {
  if (median > 0 && value >= 0) {
    const ratio = value / median;
    if (ratio >= 3) return `${fmtNumber(ratio)}× mediana`;
    const pct = Math.round((ratio - 1) * 100);
    if (pct === 0) return 'tyle co mediana';
    return `${pct > 0 ? '+' : MINUS}${Math.abs(pct)}% względem mediany`;
  }
  const diff = value - median;
  if (diff === 0) return 'tyle co mediana';
  return `${diff > 0 ? '+' : MINUS}${fmtNumber(Math.abs(diff))} względem mediany`;
}

/** Pozycja w rozkładzie gmin: strona („wyżej”/„niżej”) i udział gmin, które ta gmina wyprzedza albo za którymi stoi. */
export function percentileLabel(percentile: number): { higher: boolean; share: number; text: string } {
  const higher = percentile >= 50;
  const share = Math.min(99, Math.max(1, Math.round(higher ? percentile : 100 - percentile)));
  return { higher, share, text: `${higher ? 'wyżej' : 'niżej'} niż ${share}% gmin` };
}

/** Wartość, poniżej której leży dany ułamek gmin (interpolacja w histogramie od 1. do 99. percentyla). */
export function histogramQuantile(d: DistEntry, q: number): number {
  const total = d.b.reduce((s, c) => s + c, 0);
  if (!total || d.hi <= d.lo) return d.m;
  const step = (d.hi - d.lo) / d.b.length;
  let acc = 0;
  for (let i = 0; i < d.b.length; i++) {
    const next = acc + d.b[i];
    if (next >= q * total && d.b[i] > 0) return d.lo + (i + (q * total - acc) / d.b[i]) * step;
    acc = next;
  }
  return d.hi;
}

/** Granice środkowej połowy gmin (1. i 3. kwartyl). */
export const quartiles = (d: DistEntry): [number, number] => [histogramQuantile(d, 0.25), histogramQuantile(d, 0.75)];

/** Liczba kropek na przedział (od 0 do `rows`): przedział niepusty ma zawsze co najmniej jedną. */
export function dotCounts(d: DistEntry, rows = 4): number[] {
  const max = Math.max(...d.b, 1);
  return d.b.map((c) => (c > 0 ? Math.max(1, Math.round((c / max) * rows)) : 0));
}

/** Indeks przedziału, w którym leży wartość; poza zakresem – krawędź. */
export function binOf(d: DistEntry, v: number): number {
  const n = d.b.length;
  if (d.hi <= d.lo || n === 0) return 0;
  return Math.min(n - 1, Math.max(0, Math.floor(((v - d.lo) / (d.hi - d.lo)) * n)));
}

export interface SeriesPoint {
  year: number;
  value: number;
}

/**
 * Seria roczna gminy w oknie zmiany [from, to] z pliku wartości wskaźnika.
 * Null, gdy brak danych albo ostatni punkt nie zgadza się z liczbą z karty (inna jednostka lub przeliczenie) – wtedy karta rysuje dwa punkty.
 */
export function windowSeries(values: IndicatorValues | null, teryt: string, from: number, to: number, cardValue: number): SeriesPoint[] | null {
  const row = values?.values[teryt];
  if (!values || !row) return null;
  const pts: SeriesPoint[] = [];
  values.years.forEach((year, i) => {
    const v = row[i];
    if (year >= from && year <= to && typeof v === 'number' && Number.isFinite(v)) pts.push({ year, value: v });
  });
  pts.sort((a, b) => a.year - b.year);
  const last = pts[pts.length - 1];
  const tol = Math.max(Math.abs(cardValue) * 0.02, 1e-6);
  if (pts.length < 3 || last.year !== to || Math.abs(last.value - cardValue) > tol) return null;
  return pts;
}

export interface LineBox {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

/** Punkty linii w układzie wykresu; pierwsza wartość jest poziomem odniesienia. Wartość stała – linia pośrodku. `range` rozszerza oś Y (np. o sąsiednie progi legendy). */
export function linePlan(series: SeriesPoint[], box: LineBox, range?: [number, number]): { xy: { x: number; y: number }[]; refY: number; yOf: (v: number) => number } {
  const vals = series.map((p) => p.value);
  const lo = range ? range[0] : Math.min(...vals);
  const hi = range ? range[1] : Math.max(...vals);
  const yOf = (v: number) => (hi === lo ? (box.y0 + box.y1) / 2 : box.y1 - ((v - lo) / (hi - lo)) * (box.y1 - box.y0));
  const [first, last] = [series[0].year, series[series.length - 1].year];
  const xOf = (year: number) => (last === first ? box.x0 : box.x0 + ((year - first) / (last - first)) * (box.x1 - box.x0));
  return { xy: series.map((p) => ({ x: xOf(p.year), y: yOf(p.value) })), refY: yOf(series[0].value), yOf };
}
