// Układ wykresów kart ról: szerokość viewBox, margines i przeliczenie wartości na pozycję.
import { axisPos } from '../../core/facts/chart-axis';
import type { DistEntry } from '../../core/facts/percentile-types';

export const W = 320;
export const PAD = 12;

/** Pozycja pozioma wartości na osi wykresu (od 1. do 99. percentyla gmin). */
export const xOf = (d: DistEntry, v: number) => PAD + axisPos(d, v) * (W - 2 * PAD);

/** Kotwica podpisu: przy krawędzi wyrównujemy do niej, żeby napis nie wychodził poza pole. */
export const anchorOf = (x: number): 'start' | 'middle' | 'end' => (x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle');

/** Gładka ścieżka (krzywa Catmull-Rom) przez punkty; wartości y nie schodzą poniżej linii podstawy. */
export function smoothPath(pts: { x: number; y: number }[], base: number): string {
  const cl = (y: number) => Math.min(base, y);
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: cl(p1.y + (p2.y - p0.y) / 6) };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: cl(p2.y - (p3.y - p1.y) / 6) };
    d += ` C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Klasy Tailwind muszą stać w kodzie w całości, dlatego tabele zamiast składania nazw. */
const FILL: Record<string, string> = {
  '--seq-1': 'fill-seq-1', '--seq-2': 'fill-seq-2', '--seq-3': 'fill-seq-3', '--seq-4': 'fill-seq-4', '--seq-5': 'fill-seq-5',
  '--div-1': 'fill-div-1', '--div-2': 'fill-div-2', '--div-3': 'fill-div-3', '--div-4': 'fill-div-4', '--div-5': 'fill-div-5',
};
const BG: Record<string, string> = {
  '--seq-1': 'bg-seq-1', '--seq-2': 'bg-seq-2', '--seq-3': 'bg-seq-3', '--seq-4': 'bg-seq-4', '--seq-5': 'bg-seq-5',
  '--div-1': 'bg-div-1', '--div-2': 'bg-div-2', '--div-3': 'bg-div-3', '--div-4': 'bg-div-4', '--div-5': 'bg-div-5',
};

export const fillOf = (token: string) => FILL[token] ?? 'fill-linia';
export const bgOf = (token: string) => BG[token] ?? 'bg-linia';
