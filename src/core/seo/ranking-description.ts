// Opis rankingu w wynikach Google (meta description): warianty od najpełniejszego do najkrótszego.
import { libraryDescriptions, type LibraryRanking } from './library-ranking';

type Edge = { name: string; value: string };
export interface RankingDescriptionInput {
  lib: LibraryRanking | undefined;
  first: Edge | undefined;
  last: Edge | undefined;
  /** 1. miejsce ma najniższa wartość. */
  asc: boolean;
  year: number | null;
  count: string;
  gen: string;
  where: string;
  short: string;
}

/** Warianty opisu: najpierw sama odpowiedź („gdzie najwięcej/najmniej”, W39-S01), dalej zapasowe. */
export function rankingDescriptions({ lib, first, last, asc, year, count, gen, where, short }: RankingDescriptionInput): string[] {
  if (!first || !last) return [`${short}: ranking ${gen} ${where}. GUS nie podaje tego wskaźnika dla ${gen} – zobacz ranking powiatów.`];
  const y = year === null ? '' : ` ${year}`;
  return [
    ...(lib && year !== null ? libraryDescriptions(lib, first, year, { count, gen, where, short }) : []),
    `${asc ? 'Najmniej' : 'Najwięcej'}: ${first.name} – ${first.value} (GUS,${y}). Ranking ${count} ${gen} ${where} według wskaźnika „${short}”.`,
    `Ranking ${count} ${gen} ${where} według wskaźnika „${short}” (GUS,${y}): 1. ${first.name} – ${first.value}, ostatnie ${last.name} – ${last.value}.`,
    `${short}: ranking ${count} ${gen} ${where} według danych GUS za${y} r. Miejsca, wartości i mediana.`,
  ];
}
