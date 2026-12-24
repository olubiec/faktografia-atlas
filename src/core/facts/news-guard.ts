// Zabezpieczenie automatycznej publikacji „Nowe dane GUS” (docs/SEO.md D22): strona powstaje bez akceptacji,
// więc podejrzane dane zatrzymujemy tu. Czysta funkcja; pusta lista = można publikować.
import type { FactUnit, IndicatorValues } from './types';
import type { NewsEntry } from './news';

/** Nowy rok musi mieć co najmniej tyle jednostek, co poprzedni (część). */
export const MIN_COVERAGE = 0.9;
/** Gdy połowa miejsc zmieniła się o więcej niż tyle, to raczej zmiana definicji albo błąd niż wydarzenie. */
export const MAX_MEDIAN_CHANGE = 0.35;
/** Poniżej tylu porównanych jednostek nie ma czego opisywać. */
const MIN_UNITS = 16;

const percent = (v: number) => `${Math.round(v * 100)}%`;

/** Powody, dla których strony nie publikujemy sami (po polsku, do podsumowania przebiegu). */
export function newsProblems(entry: NewsEntry, data: IndicatorValues | undefined, units: readonly FactUnit[]): string[] {
  const at = data?.years.indexOf(entry.year) ?? -1;
  if (!data || at < 1) return ['brak roku w danych'];
  const problems: string[] = [];
  for (const [level, name] of [['woj', 'województw'], ['pow', 'powiatów'], ['gmi', 'gmin']] as const) {
    const rows = units.filter((u) => u.level === level).map((u) => data.values[u.teryt]).filter((r) => r?.[at - 1] != null);
    if (rows.length < MIN_UNITS) continue;
    const both = rows.filter((r) => r![at] != null);
    if (both.length < MIN_COVERAGE * rows.length) problems.push(`dane ma tylko ${both.length} z ${rows.length} ${name}`);
    // Saldo migracji i przyrost naturalny przechodzą przez zero, więc zmiana w procentach nic tam nie znaczy.
    if (both.some((r) => r![at - 1]! < 0 || r![at]! < 0)) continue;
    const changes = both.filter((r) => r![at - 1]! > 0).map((r) => Math.abs(r![at]! / r![at - 1]! - 1)).sort((a, b) => a - b);
    const median = changes[Math.floor(changes.length / 2)] ?? 0;
    if (median > MAX_MEDIAN_CHANGE) problems.push(`połowa ${name} zmieniła się o ponad ${percent(median)}`);
  }
  if (data.values && units.filter((u) => data.values[u.teryt]?.[at] != null).length < MIN_UNITS) problems.push('za mało jednostek z danymi');
  return problems;
}
