// Podpisy osi wykresów kart ról: realne liczby (początek skali, mediana, koniec skali), bez nakładania się napisów.
// Czysta logika: widok tylko rozmieszcza gotowe znaczniki.
import type { DistEntry } from './percentile-types';
import { fmtNumber } from './anomaly-cards';

export interface AxisTick {
  kind: 'lo' | 'median' | 'hi';
  /** Pozycja 0–1 na osi (ucięta do krawędzi). */
  pos: number;
  /** Liczba bez jednostki – jednostka stoi w podpisie karty. */
  text: string;
}

/** Pozycja (0–1) wartości na osi od 1. do 99. percentyla. */
export const axisPos = (d: DistEntry, v: number): number => (d.hi <= d.lo ? 0.5 : Math.min(1, Math.max(0, (v - d.lo) / (d.hi - d.lo))));

/** Odstęp (część osi), poniżej którego mediana zasłoniłaby napis końca skali – wtedy ten koniec znika. */
const GAP = 0.3;

/** Znaczniki osi: koniec skali pomijamy tylko wtedy, gdy mediana stoi tuż przy nim (jej liczba jest wtedy najbliższym odniesieniem). */
export function axisTicks(d: DistEntry): AxisTick[] {
  const mp = axisPos(d, d.m);
  const ticks: AxisTick[] = [];
  if (mp >= GAP) ticks.push({ kind: 'lo', pos: 0, text: fmtNumber(d.lo) });
  ticks.push({ kind: 'median', pos: mp, text: fmtNumber(d.m) });
  if (mp <= 1 - GAP) ticks.push({ kind: 'hi', pos: 1, text: fmtNumber(d.hi) });
  return ticks;
}
