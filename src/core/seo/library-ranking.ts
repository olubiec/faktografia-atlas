// Rankingi zmiennych z biblioteki (W41-S11, docs/SEO.md D13, D19): wpisy `libraryRankings` z config/seo.json.
// Tylko województwa i powiaty (do `minLevel`), bez mapy i profilu; tytuł z potocznego tematu, opis od lidera.
import type { IndicatorValues } from '../profile/profile';
import type { Unit } from '../units/types';
import { shortIndicatorName } from './sentences';
import { searchTitles, searchTopic } from './ranking-title';
import type { PageIndicator } from './unit-page';

type Level = Unit['level'];
const TITLE_MAX = 65;

/** Wpis `libraryRankings` z config/seo.json: zmienna z biblioteki z własnym rankingiem. */
export interface LibraryRanking extends PageIndicator {
  bdlVarId: number;
  /** Najniższy poziom z rankingiem (`pow` = województwa i powiaty, bez gmin). */
  minLevel: Level;
  /** Potoczny temat do tytułu i lider do opisu („Największe mieszkania: …”). */
  topic: string;
  leader: string;
  /** Rankingi wskaźników głównych na tym samym poziomie, linkowane w obie strony („Zobacz też”). */
  seeAlso: string[];
  /** Zdania do „O wskaźniku”: co to znaczy i na co uważać. */
  explain?: string;
  howToRead?: string;
  /** Pierwszy rok porównywalny z obecnymi zasadami liczenia; wcześniejszych lat strona nie używa. */
  seriesFrom?: number;
}

/** Dane bez lat sprzed zmiany zasad (`seriesFrom`): żadnych „od 2015 r.” ani awansów przez taką zmianę. */
export function comparableSeries(values: IndicatorValues, lib: Pick<LibraryRanking, 'seriesFrom'> | undefined): IndicatorValues {
  const from = lib?.seriesFrom === undefined ? 0 : values.years.findIndex((y) => y >= lib.seriesFrom!);
  if (from <= 0) return values;
  return { ...values, years: values.years.slice(from), values: Object.fromEntries(Object.entries(values.values).map(([t, row]) => [t, row.slice(from)])) };
}

const ALL = ['woj', 'pow', 'gmi'] as const;

/** Poziomy rankingu zmiennej z biblioteki: od województw do `minLevel`. */
export const libraryLevels = (lib: Pick<LibraryRanking, 'minLevel'>): Level[] => ALL.slice(0, ALL.indexOf(lib.minLevel) + 1);

/** Tytuł = H1 (D11): „Powierzchnia mieszkania w województwach 2025 – ranking GUS”, do 65 znaków. */
export function libraryTitle(lib: LibraryRanking, level: Level, year: number | null): string {
  const options = searchTitles(lib.topic, level, null, year);
  return options.find((o) => o.length <= TITLE_MAX) ?? options.at(-1)!;
}

type Leader = { name: string; value: string };

/** Pierwsze zdanie strony i opisu (D19): lider, wartość z jednostką, GUS i rok. */
export const libraryLead = (lib: LibraryRanking, leader: Leader, year: number) => `${lib.leader}: ${leader.name} – ${leader.value} (GUS, ${year}).`;

/** Warianty opisu od najdłuższego; zaczynają się od `libraryLead`. */
export function libraryDescriptions(lib: LibraryRanking, leader: Leader, year: number, rest: { count: string; gen: string; where: string; short: string }): string[] {
  const head = libraryLead(lib, leader, year);
  return [`${head} Ranking ${rest.count} ${rest.gen} ${rest.where} według wskaźnika „${rest.short}”.`, `${head} Ranking ${rest.gen} ${rest.where}.`];
}

/** Sekcja „O wskaźniku”, gdy explanations.json nie ma wpisu: nazwa urzędowa i numer zmiennej BDL. */
export const libraryExplanation = (lib: LibraryRanking) => ({
  indicatorId: lib.id,
  short: lib.explain ? `${lib.explain} Zmienna ${lib.bdlVarId} z Banku Danych Lokalnych GUS.` : `${shortIndicatorName(lib.name, lib.unit)} (${lib.unit}) – zmienna ${lib.bdlVarId} z Banku Danych Lokalnych GUS.`,
  howToRead: lib.howToRead ?? null,
  definitionUrl: null,
});

/** „Zobacz też”: zmienna z biblioteki ↔ wskaźniki z `seeAlso`, ten sam poziom; nazwa linku = potoczny temat. */
export function seeAlsoTargets(id: string, level: Level, library: readonly LibraryRanking[], indicators: readonly PageIndicator[]): { ind: PageIndicator; topic: string }[] {
  const libs = library.filter((l) => libraryLevels(l).includes(level));
  const own = libs.find((l) => l.id === id);
  const targets: PageIndicator[] = own ? own.seeAlso.flatMap((s) => indicators.filter((i) => i.id === s)) : libs.filter((l) => l.seeAlso.includes(id));
  return targets.map((t) => ({ ind: t, topic: 'topic' in t ? (t as LibraryRanking).topic : (searchTopic(t.id) ?? shortIndicatorName(t.name, t.unit)) }));
}
