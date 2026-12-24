// Dwa rankingi mieszkań, które ludzie i Google mylą (docs/SEO.md D20): wielkość mieszkania (b60572) i metraż na osobę.
// Wyjaśnienie różnicy na górze strony i średnia dla Polski policzona z wartości województw.
import type { IndicatorValues } from '../profile/profile';
import { escapeHtml as text } from './html';
import { a } from './page-template';
import type { RankingPage } from './ranking-page';

export const DWELLING_AREA = 'b60572';
export const AREA_PER_PERSON = 'dwelling-area-per-person';

const NOTES: Readonly<Record<string, { text: string; more: string }>> = {
  [DWELLING_AREA]: {
    text: 'To wielkość całego mieszkania, a nie metry na jedną osobę.',
    more: 'Ile metrów przypada na osobę, pokazuje ranking:',
  },
  [AREA_PER_PERSON]: {
    text: 'To metry przypadające na jedną osobę, a nie wielkość całego mieszkania.',
    more: 'Jak duże są mieszkania, pokazuje ranking:',
  },
};

/** Wyjaśnienie „na osobę czy na mieszkanie”; null dla pozostałych wskaźników. */
export const dwellingNote = (indicatorId: string) => NOTES[indicatorId] ?? null;

/** Pytanie o średnią w Polsce dla obu rankingów. */
export const AVERAGE_QUESTION: Readonly<Record<string, string>> = {
  [DWELLING_AREA]: 'Jaka jest średnia powierzchnia mieszkania w Polsce?',
  [AREA_PER_PERSON]: 'Ile metrów mieszkania przypada średnio na osobę w Polsce?',
};

const at = (v: IndicatorValues | undefined, teryt: string, year: number): number | null => {
  const value = v?.values[teryt]?.[v.years.indexOf(year)];
  return typeof value === 'number' ? value : null;
};

/**
 * Średnia dla Polski z 16 województw. Powierzchnia wszystkich mieszkań = Σ ludność × m² na osobę;
 * liczba mieszkań = Σ (powierzchnia ÷ m² na mieszkanie). Zwykła średnia z 16 liczb byłaby błędna,
 * bo województwa mają różną wielkość. null, gdy brakuje choć jednego województwa albo wskaźnik jest inny.
 */
export function polandAverage(indicatorId: string, year: number, values: Readonly<Record<string, IndicatorValues>>): number | null {
  if (indicatorId !== DWELLING_AREA && indicatorId !== AREA_PER_PERSON) return null;
  const voivodeships = Object.keys(values.population?.values ?? {}).filter((t) => t.length === 2);
  if (voivodeships.length !== 16) return null;
  let area = 0;
  let divisor = 0;
  for (const t of voivodeships) {
    const people = at(values.population, t, year);
    const perPerson = at(values[AREA_PER_PERSON], t, year);
    const perDwelling = indicatorId === DWELLING_AREA ? at(values[DWELLING_AREA], t, year) : 1;
    if (people === null || perPerson === null || !perDwelling) return null;
    area += people * perPerson;
    divisor += indicatorId === DWELLING_AREA ? (people * perPerson) / perDwelling : people;
  }
  return divisor > 0 ? area / divisor : null;
}

/** Wyjaśnienie na górze (D20): czym jest ten wskaźnik, a czym nie, i link do drugiego rankingu. */
export const noteHtml = (note: RankingPage['note']) =>
  note ? `<p id="roznica" class="mt-4 max-w-prose"><strong>${text(note.text)}</strong>${note.link ? ` ${text(note.more)} ${a(note.link.path, note.link.name)}` : ''}</p>\n` : '';
