// Jakość faktów (W42-H10): odsetki liczone z bardzo małej podstawy i powtórzony temat w jednym miejscu.
// Reguły ogólne (bez wyjątków dla konkretnych wskaźników); progi tutaj, do config/highlights.json, gdy właściciel zechce je stroić.

/** Progi: mianownik ≤ maxDenominator rozpoznawany po wartości k/d; odsetek „ziarnisty” przy ≥ smallBaseShare jednostek. */
export const QUALITY = { maxDenominator: 5, smallBaseShare: 0.08, tolerance: 0.051 } as const;

/** Czy odsetek wygląda na k/d przy małym d (50%, 33,3%, 75%, 20%…), bez 0 i 100 (te bywają prawdziwe: 100% ludności w mieście). */
export function isSmallFraction(v: number, maxD: number = QUALITY.maxDenominator): boolean {
  for (let d = 2; d <= maxD; d++) {
    const k = Math.round((v * d) / 100);
    if (k > 0 && k < d && Math.abs((k * 100) / d - v) < QUALITY.tolerance) return true;
  }
  return false;
}

/**
 * Odsetek z małej podstawy: wartości jednostek poziomu to często proste ułamki (1/2, 1/3, 3/4…), czyli mianownik
 * ma kilka sztuk (np. „mieszkania oddane z kotłem na biopaliwa” w gminie z 1–3 nowymi mieszkaniami → 100%, 33,3%).
 * Przy ciągłym odsetku z dużej podstawy takich wartości jest ok. 1%; przy małej podstawie – kilkanaście i więcej procent.
 */
export function isSmallBaseShare(unit: string, values: readonly number[]): boolean {
  if (unit !== '%' || values.length === 0) return false;
  let hits = 0;
  for (const v of values) if (isSmallFraction(v)) hits++;
  return hits / values.length >= QUALITY.smallBaseShare;
}

/** Słowa bez znaczenia dla tematu (spójniki, przyimki, „ogółem”). */
const STOP = new Set(['ogółem', 'razem', 'łącznie', 'oraz', 'ciągu', 'roku']);

/**
 * Klucz tematu do wykrywania powtórzeń w jednym miejscu: jednostka miary + pierwszy i ostatni rdzeń nazwy (5 liter).
 * „Dzieci w żłobkach”, „Dzieci objęte opieką w żłobkach”, „Dzieci przebywające w ciągu roku w żłobkach” (na 1000
 * mieszkańców) → ten sam temat; „Żłobki i kluby dziecięce” albo „Odsetek dzieci…” (%) – inny. Przelicznik z nazwy
 * („na 1 mieszkańca”) odcięty: „Powierzchnia terenów zieleni na 1 mieszkańca” i „Powierzchnia użytkowa mieszkań… na 1
 * mieszkańca” to różne tematy.
 */
export function subjectKey(name: string, unit: string): string {
  // Przelicznik w nazwie („… na 1 mieszkańca”, „na 1000 ludności”) nie mówi o temacie – odcinamy go.
  const words = name.toLocaleLowerCase('pl').replace(/\s+na\s+\d[\s\S]*$/u, '').split(/[^\p{L}]+/u).filter((w) => w.length >= 3 && !STOP.has(w));
  if (words.length === 0) return `${unit}|${name}`;
  const stem = (w: string) => w.slice(0, 5);
  return `${unit}|${stem(words[0])}|${stem(words[words.length - 1])}`;
}
