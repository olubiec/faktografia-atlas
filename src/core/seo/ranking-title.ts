// Tytuł i H1 stron rankingów (W40-S10, docs/SEO.md D11, D19): potoczne nazwy tematów z rokiem i „GUS”.
// Słowa, które ludzie wpisują w wyszukiwarkę, bez skrótów urzędowych; nazwa urzędowa zostaje w opisie i tabeli.
// Slugi adresów liczy dalej indicatorSlug z nazwy urzędowej – adresy się nie zmieniają.
import { titleIndicatorName } from './title-names';

const TITLE_MAX = 65;

/** Najdłuższa nazwa: „<nazwa>, woj. warmińsko-mazurskie (GUS 2025)” mieści się w 65 znakach. */
export const SEARCH_TOPIC_MAX = 28;

// Bez wpisu (dotychczasowy wzór): lesistość i gęstość zaludnienia – nazwa już potoczna, H1 pilnuje test s10;
// czytelnicy bibliotek – test F04 wymaga pełnej nazwy urzędowej w H1.
const TOPICS: Readonly<Record<string, string>> = {
  population: 'Liczba mieszkańców',
  'natural-increase': 'Przyrost naturalny',
  'migration-balance': 'Saldo migracji',
  'share-65plus': 'Odsetek seniorów 65+',
  'median-age': 'Mediana wieku',
  'unemployment-rate': 'Bezrobocie',
  'unemployed-share-working-age': 'Odsetek bezrobotnych',
  'avg-wage': 'Średnie wynagrodzenie',
  'income-per-capita': 'Dochody gmin na mieszkańca',
  'spending-per-capita': 'Wydatki gmin na mieszkańca',
  'regon-per-10k': 'Liczba firm na 10 tys. osób',
  'dwellings-per-1000': 'Nowe mieszkania na 1000 osób',
  'dwelling-area-per-person': 'Metraż mieszkania na osobę',
  'sewerage-share': 'Dostęp do kanalizacji',
  'preschool-3-6': 'Dzieci w przedszkolach',
  'tourist-nights-per-1000': 'Noclegi turystów',
  'cars-per-1000': 'Samochody na 1000 osób',
  inflation: 'Inflacja',
  'inflation-food': 'Wzrost cen żywności',
  'inflation-housing': 'Wzrost cen mieszkania',
  'inflation-transport': 'Wzrost cen transportu',
};

/** Potoczna nazwa tematu albo null (zostaje dotychczasowy wzór tytułu). */
export function searchTopic(indicatorId: string): string | null {
  return TOPICS[indicatorId] ?? null;
}

const WHERE = { woj: 'w województwach', pow: 'w powiatach', gmi: 'w gminach' } as const;

/**
 * Warianty tytułu od najdłuższego: „Bezrobocie w województwach 2025 – ranking GUS”,
 * dla gmin w województwie „… w gminach, woj. małopolskie 2025 – ranking GUS”. Zawsze z „GUS”, rok gdy jest.
 */
export function searchTitles(topic: string, level: keyof typeof WHERE, voivName: string | null, year: number | null): string[] {
  const y = year === null ? '' : ` ${year}`;
  const gus = year === null ? 'GUS' : `GUS ${year}`;
  if (!voivName) return [`${topic} ${WHERE[level]}${y} – ranking GUS`, `${topic} ${WHERE[level]} (${gus})`];
  return [
    `${topic} w gminach, woj. ${voivName}${y} – ranking GUS`,
    `${topic} w gminach, woj. ${voivName} (${gus})`,
    `${topic}, gminy woj. ${voivName} (${gus})`,
    `${topic}, woj. ${voivName} (${gus})`,
  ];
}

const pick = (options: string[]) => options.find((o) => o.length <= TITLE_MAX) ?? options[options.length - 1]!;

export interface RankingTitleInput {
  ind: { id: string; name: string; unit: string };
  /** Nazwa wskaźnika bez jednostki (shortIndicatorName). */
  short: string;
  level: keyof typeof WHERE;
  /** Dopełniacz poziomu („województw”), miejsce („w Polsce”, „w województwie małopolskim”). */
  gen: string;
  where: string;
  voivName: string | null;
  year: number | null;
}

/** H1 i tytuł: z nazwą potoczną oba równe (D11); bez niej H1 pełny, tytuł skracany do 65 znaków. */
export function rankingTitle({ ind, short, level, gen, where, voivName, year }: RankingTitleInput): { h1: string; title: string } {
  const topic = searchTopic(ind.id);
  if (topic !== null) {
    const title = pick(searchTitles(topic, level, voivName, year));
    return { h1: title, title };
  }
  const y = year === null ? '' : ` ${year}`;
  const h1 = `${short} – ranking ${gen} ${where}${y}`;
  // Krótka nazwa wskaźnika tylko wtedy, gdy pełna nie mieści się w 65 znakach (H1 zostaje pełny).
  const compact = titleIndicatorName(ind);
  const title = pick(
    voivName
      ? [h1, `${short} – ranking gmin, woj. ${voivName}${y}`, `${short} – gminy, woj. ${voivName}`, `${compact} – ranking gmin, woj. ${voivName}${y}`, `${compact} – gminy, woj. ${voivName}`]
      : [h1, `${short} – ranking ${gen}${y}`, `${short} – ranking ${gen}`, `${compact} – ranking ${gen} w Polsce${y}`, `${compact} – ranking ${gen}${y}`],
  );
  return { h1, title };
}
