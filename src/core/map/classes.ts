import { adjustTail, guardRatio } from './tail-gate';
import { calibrateBreaks, classCounts, cleanBreaks, divergingToken } from './calibrate';
import { divergingBreaks } from './diverging';

export { cleanBreaks } from './calibrate';

export type ClassificationMethod = 'quantile' | 'equal';
export type ClassificationScheme = 'sequential' | 'diverging';
export type ClassifyResult = number | 'no-data';

/**
 * Oblicza n - 1 progów podziału dla podanych wartości wskaźnika.
 * Wartości null oraz NaN są pomijane.
 * `nice` = progi do legendy: skalibrowane zaokrąglenie, a gdy są wartości ujemne
 * i dodatnie (kwantyle) – zero jako granica klas (patrz calibrate.ts).
 */
export function computeBreaks(
  values: (number | null | undefined)[],
  method: ClassificationMethod,
  n: number,
  options: { nice?: boolean } = {}
): number[] {
  if (options.nice && method === 'quantile' && n > 1) {
    const valid = values.filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
    if (valid.some((v) => v < 0) && valid.some((v) => v > 0)) return divergingBreaks(valid);
  }
  const raw = computeRawBreaks(values, method, n);
  if (!options.nice) return raw;
  // Ogon rozkładu: wydzielamy tylko skrajną klasę i tylko gdy klasy zostają wyważone (tail-gate.ts).
  const valid = values.filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
  if (method !== 'quantile') return niceBreaks(raw, values);
  const adjusted = adjustTail(valid, raw);
  // Straż po zaokrągleniu: ostatni próg nie może być oderwany od przedostatniego.
  return guardRatio(niceBreaks(adjusted, values));
}

/** Progi legendy dla mapy i kart: kwantyle, 5 klas, skalibrowane (jeden automat dla całej strony). */
export function legendBreaks(values: (number | null | undefined)[], n = 5): number[] {
  const valid = values.filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
  return dropEmptyClasses(valid, computeBreaks(values, 'quantile', n, { nice: true }));
}

/**
 * Mało jednostek z wieloma remisami (np. 16 województw, inflacja z dokładnością do 0,1):
 * zaokrąglony próg może wypaść między dwie równe wartości i zostawić pustą klasę.
 * Pustą klasę łączymy z sąsiednią – legenda ma wtedy mniej klas, ale każda coś pokazuje.
 */
function dropEmptyClasses(valid: number[], breaks: number[]): number[] {
  if (valid.length === 0) return breaks;
  let b = breaks;
  for (let empty = classCounts(valid, b).indexOf(0); empty !== -1 && b.length > 0; empty = classCounts(valid, b).indexOf(0)) {
    b = b.filter((_, i) => i !== Math.min(empty, b.length - 1));
  }
  return b;
}

/**
 * Zaokrągla progi do czytelnej postaci (zwykle 2 cyfry znaczące: 46 206,8 → 46 000), a gdy
 * wszystkie wartości są całkowite – do liczb całkowitych. Gdy takie zaokrąglenie zlałoby klasy
 * lub przesunęło wiele jednostek (wąski rozrzut, np. 104–112), bierze kolejne cyfry.
 */
export function niceBreaks(breaks: number[], values: (number | null | undefined)[]): number[] {
  const valid = values.filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
  return calibrateBreaks(breaks, valid);
}

function computeRawBreaks(
  values: (number | null | undefined)[],
  method: ClassificationMethod,
  n: number
): number[] {
  const validValues = values.filter(
    (v): v is number => typeof v === 'number' && !Number.isNaN(v)
  );

  if (validValues.length === 0 || n <= 1) {
    return [];
  }

  const sorted = [...validValues].sort((a, b) => a - b);
  const breaks: number[] = [];

  if (method === 'equal') {
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const step = (max - min) / n;

    for (let i = 1; i < n; i++) {
      breaks.push(min + i * step);
    }
  } else if (method === 'quantile') {
    const len = sorted.length;
    for (let i = 1; i < n; i++) {
      const p = i / n;
      const pos = (len - 1) * p;
      const base = Math.floor(pos);
      const rest = pos - base;

      if (base + 1 < len) {
        breaks.push(sorted[base] + rest * (sorted[base + 1] - sorted[base]));
      } else {
        breaks.push(sorted[base]);
      }
    }
  }

  const min = sorted[0];
  const cleaned = cleanBreaks(breaks, min);
  // Dużo wartości równych minimum (np. same zera): minimum dostaje własną klasę,
  // a pozostałe wartości dzielimy kwantylami na resztę klas.
  if (method === 'quantile' && cleaned.length < n - 1) {
    const rest = sorted.filter((v) => v > min);
    if (rest.length > 0) {
      const restBreaks = computeRawBreaks(rest, 'quantile', n - 1);
      return cleanBreaks([rest[0], ...restBreaks], min);
    }
  }
  return cleaned;
}

/**
 * Przypisuje wartość do klasy o indeksie 0...n-1 na podstawie wyznaczonych progów,
 * lub zwraca 'no-data' dla brakujących wartości (null / NaN).
 */
export function classify(
  value: number | null | undefined,
  breaks: number[]
): ClassifyResult {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'no-data';
  }

  let index = 0;
  while (index < breaks.length && value >= breaks[index]) {
    index++;
  }

  return index;
}

/**
 * Zwraca nazwę zmiennej CSS tokenu koloru (np. --seq-1, --div-3, --no-data)
 * dla podanego indeksu klasy i schematu kolorów. Przy schemacie rozbieżnym podaj
 * progi (`breaks`): klasy poniżej zera dostają ciepłe kolory, powyżej – chłodne.
 */
export function classColorToken(
  index: ClassifyResult,
  n: number,
  scheme: ClassificationScheme,
  breaks?: number[]
): string {
  if (index === 'no-data') {
    return '--no-data';
  }
  // Progi z zerem: kolor zależy od strony zera, nie od numeru klasy.
  if (scheme === 'diverging' && breaks) {
    const token = divergingToken(index, breaks);
    if (token) return token;
  }

  const maxClasses = Math.min(Math.max(n, 1), 5);
  const tokenIndex =
    maxClasses === 1
      ? 1
      : Math.min(5, Math.max(1, 1 + Math.round((index / (maxClasses - 1)) * 4)));

  const prefix = scheme === 'sequential' ? '--seq' : '--div';
  return `${prefix}-${tokenIndex}`;
}
