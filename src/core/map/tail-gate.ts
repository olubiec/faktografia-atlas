// Bramka dla korekt ogona: czyste kwantyle (ok. 20% jednostek na klasę) są domyślne.
// Ogon ruszamy tylko wtedy, gdy skrajna klasa obejmuje ≥ TAIL_SPAN zakresu, i wtedy wydzielamy
// wyłącznie skrajną klasę (naturalna przerwa albo 12,5% jednostek), a resztę dzielimy znów kwantylami.
// Wynik zostaje, tylko gdy klasy są wyważone (BALANCE_*); inaczej wracają czyste kwantyle.
// Czysta logika, bez importów z calibrate.ts i classes.ts (unikamy cyklu importów).
import { capTail, guardTail, jenksBreaks, legendFit, TAIL_MIN_SHARE, TAIL_SPAN } from './tail';

/** Żadna klasa nie może mieć mniej jednostek niż ten ułamek ... */
export const BALANCE_MIN_SHARE = 0.1;

/** ... ani więcej niż ten ułamek. */
export const BALANCE_MAX_SHARE = 0.35;

/** Skrajna klasa „ogona” (garstka jednostek) jest z dolnej granicy zwolniona: ma być mała z założenia. */
export const TAIL_CLASS_MAX_SHARE = 0.05;

/** Udział jednostek w skrajnej klasie przy wariancie „tylko skrajny próg” (dolna granica wyważenia). */
export const EDGE_SHARE = 0.1;

/** Pojedyncze odstające jednostki (poniżej tego udziału, np. sama Warszawa) nie przeliczają kwantyli reszty. */
export const OUTLIER_SHARE = 0.01;

/** Udział jednostek w skrajnej klasie, gdy naturalna przerwa nie wydziela garstki (środek zakresu 10–15%). */
export const TAIL_CLASS_FALLBACK_SHARE = 0.125;

/**
 * Czy każda klasa mieści od BALANCE_MIN_SHARE do BALANCE_MAX_SHARE jednostek. Skrajna klasa „ogona”
 * (najwyżej TAIL_CLASS_MAX_SHARE jednostek) jest z dolnej granicy zwolniona.
 */
export function isBalanced(valid: number[], breaks: number[]): boolean {
  if (valid.length === 0 || breaks.length === 0) return true;
  const counts = new Array<number>(breaks.length + 1).fill(0);
  for (const v of valid) {
    let i = 0;
    while (i < breaks.length && v >= breaks[i]) i++;
    counts[i]++;
  }
  const last = counts.length - 1;
  return counts.every((c, i) => {
    const tail = (i === 0 || i === last) && c <= valid.length * TAIL_CLASS_MAX_SHARE;
    return c <= valid.length * BALANCE_MAX_SHARE && (tail || c >= valid.length * BALANCE_MIN_SHARE);
  });
}

/** Próg skrajnej klasy: naturalna przerwa, gdy wydziela garstkę jednostek, inaczej ok. 12,5% jednostek. */
function edgeCut(sorted: number[], from: number, top: boolean): number | null {
  const n = sorted.length;
  const minCount = Math.max(1, Math.floor(n * TAIL_MIN_SHARE));
  // Jenks (2 klasy) liczymy w obrębie wartości od progu `from` w stronę skrajności.
  const part = top ? sorted.filter((v) => v >= from) : sorted.filter((v) => v < from);
  const split = jenksBreaks(part, 2, minCount);
  const natural = split.length === 1 ? split[0] : null;
  const share = natural === null ? 1 : (top ? sorted.filter((v) => v >= natural).length : sorted.filter((v) => v < natural).length) / n;
  if (natural !== null && share <= TAIL_CLASS_MAX_SHARE) return natural;
  const rank = Math.round(n * (top ? 1 - EDGE_SHARE : EDGE_SHARE));
  return sorted[Math.min(n - 1, Math.max(0, rank))] ?? null;
}

/** Kwantylowe progi (`classes` − 1 sztuk) dla posortowanej reszty (korpusu). */
function quantiles(body: number[], classes: number): number[] {
  const q: number[] = [];
  for (let i = 1; i < classes; i++) {
    const pos = (body.length - 1) * (i / classes);
    const lo = Math.floor(pos);
    q.push(body[lo] + (pos - lo) * ((body[lo + 1] ?? body[lo]) - body[lo]));
  }
  return q;
}

/**
 * Korekta ogona na progach kwantylowych: gdy skrajna klasa obejmuje ≥ TAIL_SPAN zakresu, wydziela ją
 * (tylko skrajny próg), a korpus dzieli kwantylami na pozostałe klasy. Gdy wynik nie jest wyważony,
 * próbuje samego przesunięcia skrajnego progu; gdy i to nie wychodzi – zostawia czyste kwantyle.
 */
export function adjustTail(valid: number[], breaks: number[]): number[] {
  const k = breaks.length;
  if (k < 3 || valid.length < 20) return breaks;
  const fit = legendFit(valid, breaks);
  const top = fit.topSpan >= TAIL_SPAN;
  const bottom = fit.bottomSpan >= TAIL_SPAN;
  if (!top && !bottom) return breaks;
  const sorted = [...valid].sort((a, b) => a - b);
  const n = sorted.length;
  const hi = top ? edgeCut(sorted, breaks[k - 2], true) : null;
  const lo = bottom ? edgeCut(sorted, breaks[1], false) : null;
  const edgeOnly = [...(lo !== null ? [lo] : breaks.slice(0, 1)), ...breaks.slice(1, k - 1), ...(hi !== null ? [hi] : breaks.slice(k - 1))];
  // Wariant „tylko skrajny próg” z progiem na stałym udziale jednostek (bez przeliczania kwantyli reszty).
  const share = (top: boolean) => sorted[Math.min(n - 1, Math.max(0, Math.round(n * (top ? 1 - EDGE_SHARE : EDGE_SHARE))))];
  const edgeShare = [...(bottom ? [share(false)] : breaks.slice(0, 1)), ...breaks.slice(1, k - 1), ...(top ? [share(true)] : breaks.slice(k - 1))];
  const cuts = (hi !== null ? 1 : 0) + (lo !== null ? 1 : 0);
  const body = sorted.filter((v) => (lo === null || v >= lo) && (hi === null || v < hi));
  const requantiled = [...(lo !== null ? [lo] : []), ...quantiles(body, k + 1 - cuts), ...(hi !== null ? [hi] : [])];
  const increasing = (b: number[]) => b.length === k && b.every((x, i) => i === 0 || x > b[i - 1]);
  // Najpierw samo przesunięcie skrajnego progu (pozostałe kwantyle bez zmian), dopiero potem przeliczenie reszty.
  // Garstka liderów (≥ OUTLIER_SHARE) to prawdziwy ogon: wtedy najpierw przeliczamy kwantyle reszty.
  const hiShare = hi === null ? 0 : sorted.filter((v) => v >= hi).length / n;
  const ordered = hiShare >= OUTLIER_SHARE ? [edgeOnly, requantiled, edgeShare] : [edgeOnly, edgeShare, requantiled];
  const candidates = ordered.flatMap((c) => [c, capTail(valid, c)]).filter(increasing);
  return candidates.find((c) => isBalanced(valid, c)) ?? breaks;
}

/**
 * Straż ogona po zaokrągleniu: ostatni próg nie może być oderwany od przedostatniego (guardTail).
 * Obniżenie progu powiększa tylko górną klasę, więc to jedyna korekta stosowana także do czystych kwantyli.
 */
export const guardRatio = (rounded: number[]): number[] => guardTail(rounded);
