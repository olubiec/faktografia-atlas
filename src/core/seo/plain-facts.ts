// Fakty do opisu strony miejsca zrozumiałe bez definicji (docs/SEO.md D20): płaca, bezrobocie, zmiana ludności, mieszkania.
// Opis w Google to zachęta do kliknięcia, więc wskaźniki specjalistyczne zostają na samej stronie. Liczby z profilu.
import { plNumber, showValue } from './sentences';

/** Wyróżniki, które mogą trafić do opisu jako pierwsze. */
export const PLAIN_INDICATORS: ReadonlySet<string> = new Set(['avg-wage', 'unemployment-rate', 'dwellings-per-1000', 'dwelling-area-per-person', 'b60572']);

type PopulationInput = { value: number; before: { value: number; year: number } | null };
type Item = { indicatorId: string; value: number | null; year: number | null; fromParent?: unknown };

/** Własna wartość miejsca (gmina nie dostaje płacy ani bezrobocia swojego powiatu). */
const ownValue = (items: readonly Item[], id: string) => {
  const i = items.find((x) => x.indicatorId === id);
  return i && !i.fromParent && i.value !== null && i.year !== null ? { value: i.value, year: i.year } : null;
};

/** Zmiana ludności w procentach; null bez danych albo gdy zaokrągla się do zera. */
function populationChange({ value, before }: PopulationInput): string | null {
  if (!before || before.value <= 0) return null;
  const percent = Math.round(((value - before.value) / before.value) * 1000) / 10;
  if (percent === 0) return null;
  return `od ${before.year} r. ${percent > 0 ? 'przybyło' : 'ubyło'} ${plNumber(Math.abs(percent), 1)}% mieszkańców`;
}

const sentence = (parts: readonly string[]) => {
  const s = parts.join(', ');
  return `${s.charAt(0).toUpperCase()}${s.slice(1)}.`;
};

/** Zdania od najpełniejszego do najkrótszego; do opisu trafia pierwsze, które się mieści. */
export function plainFacts(items: readonly Item[], population: PopulationInput): string[] {
  const w = ownValue(items, 'avg-wage');
  const u = ownValue(items, 'unemployment-rate');
  const wage = w && `średnia pensja ${showValue(w.value, 'zł')} brutto (${w.year})`;
  const unemployment = u && `bezrobocie ${showValue(u.value, '%')} (${u.year})`;
  const change = populationChange(population);
  const sets = [[wage, unemployment, change], [wage, unemployment], [unemployment, change], [wage], [change], [unemployment]];
  return sets.filter((set): set is string[] => set.every(Boolean)).map(sentence);
}
