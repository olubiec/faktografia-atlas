// Układ wykresów kart ról: szerokość viewBox, margines i przeliczenie wartości na pozycję.
import { axisPos } from '../../core/facts/chart-axis';
import type { DistEntry } from '../../core/facts/percentile-types';

export const W = 320;
export const PAD = 12;

/** Pozycja pozioma wartości na osi wykresu (od 1. do 99. percentyla gmin). */
export const xOf = (d: DistEntry, v: number) => PAD + axisPos(d, v) * (W - 2 * PAD);

/** Kotwica podpisu: przy krawędzi wyrównujemy do niej, żeby napis nie wychodził poza pole. */
export const anchorOf = (x: number): 'start' | 'middle' | 'end' => (x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle');
