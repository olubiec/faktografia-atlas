// Progi schematu rozbieżnego (wartości ujemne i dodatnie, np. saldo migracji).
// Zero jest zawsze granicą klas. Klasy (łącznie DIVERGING_CLASSES) dzielimy między strony
// proporcjonalnie do liczności, a w obrębie strony – kwantylami, żeby liczności były zbliżone.
import { calibrateBreaks, cleanBreaks, ZERO_CLASS_SHARE, ZERO_EDGE } from './calibrate';

/** Łączna liczba klas legendy rozbieżnej (z klasą „0”, jeśli powstaje). */
export const DIVERGING_CLASSES = 5;

/** Progi kwantylowe dla `k` klas z posortowanych wartości; tylko wartości większe od `floor`. */
function quantileSide(sorted: number[], k: number, floor: number): number[] {
  const raw: number[] = [];
  const last = sorted.length - 1;
  for (let i = 1; i < k; i++) {
    const pos = last * (i / k);
    const lo = Math.floor(pos);
    const v = lo + 1 <= last ? sorted[lo] + (pos - lo) * (sorted[lo + 1] - sorted[lo]) : sorted[lo];
    // Remis z dołem zakresu (np. zera): próg przesuwamy na pierwszą większą wartość.
    raw.push(v > floor ? v : (sorted.find((x) => x > floor) ?? v));
  }
  return cleanBreaks(raw, floor);
}

/** Ile różnych wartości mieści strona – tyle klas najwyżej da się z niej zrobić. */
const capacity = (side: number[]) => new Set(side).size;

/** Dzieli `total` klas między stronę ujemną i dodatnią proporcjonalnie do liczności (min. 1 dla niepustej). */
function allocate(neg: number[], pos: number[], total: number): [number, number] {
  if (neg.length === 0) return [0, Math.min(total, capacity(pos))];
  if (pos.length === 0) return [Math.min(total, capacity(neg)), 0];
  let kNeg = Math.round((total * neg.length) / (neg.length + pos.length));
  kNeg = Math.min(Math.max(kNeg, 1), total - 1);
  let kPos = total - kNeg;
  // Strona z małą liczbą różnych wartości oddaje nadmiar klas drugiej stronie.
  if (kNeg > capacity(neg)) {
    kPos += kNeg - capacity(neg);
    kNeg = capacity(neg);
  } else if (kPos > capacity(pos)) {
    kNeg += kPos - capacity(pos);
    kPos = capacity(pos);
  }
  return [Math.min(kNeg, capacity(neg)), Math.min(kPos, capacity(pos))];
}

/**
 * Progi dla wskaźnika z wartościami ujemnymi i dodatnimi: [progi ujemne…, 0, (ZERO_EDGE)?, progi dodatnie…].
 * Gdy dokładnych zer jest co najmniej ZERO_CLASS_SHARE, zero dostaje własną klasę „0” (zabiera jedną z 5),
 * w przeciwnym razie zera wchodzą do klasy „od 0” po stronie dodatniej. Każda niepusta strona ma ≥ 1 klasę.
 */
export function divergingBreaks(valid: number[]): number[] {
  const negative = valid.filter((v) => v < 0).sort((a, b) => a - b);
  const nonNegative = valid.filter((v) => v >= 0).sort((a, b) => a - b);
  const zeros = nonNegative.filter((v) => v === 0).length;
  const zeroClass = zeros >= valid.length * ZERO_CLASS_SHARE;
  const positive = zeroClass ? nonNegative.filter((v) => v > 0) : nonNegative;
  const [kNeg, kPos] = allocate(negative, positive, DIVERGING_CLASSES - (zeroClass ? 1 : 0));
  // Dla strony ujemnej kwantyle liczymy od jej minimum, dla dodatniej – od zera (zera nie tworzą klasy).
  const negBreaks = kNeg > 1 ? calibrateBreaks(quantileSide(negative, kNeg, negative[0]), negative) : [];
  const posBreaks = kPos > 1 ? calibrateBreaks(quantileSide(positive, kPos, 0), positive) : [];
  return [...negBreaks, 0, ...(zeroClass ? [ZERO_EDGE] : []), ...posBreaks];
}
