// Wyróżniki miejsca (docs/KONCEPT-WYROZNIKI.md): wspólny mechanizm ciekawostek strony startowej, profilu i stron miejsc.
// Wyróżnik to rekord (typ, wskaźnik, rok, wartość, porównanie, punkty); zdanie składa sentences.ts.
import type { AnomalySource } from '../facts/anomaly-sources';
import type { FactUnit, Level, NeighbourRing } from '../facts/types';
import type config from '../../../config/highlights.json';

/** K – na tle kraju, R – rzadkość, M – wobec typowego miejsca, Z – zmiana w 10 lat, S – na tle sąsiadów, W – w województwie, T – typowo, P – profil typowy. */
export type HighlightType = 'K' | 'R' | 'M' | 'Z' | 'S' | 'W' | 'T' | 'P';
export const HIGHLIGHT_TYPES: readonly HighlightType[] = ['K', 'R', 'M', 'Z', 'S', 'W', 'T', 'P'];

export type Dir = 1 | -1;

/** Porównanie zależne od typu. `total` = liczba jednostek poziomu z wartością. */
export type HighlightCompare =
  /** rank liczy remisy na niekorzyść (do punktów); beyond = ile jednostek ma wartość ściśle dalej (do zdania). */
  | { kind: 'K'; dir: Dir; rank: number; total: number; beyond: number }
  | { kind: 'R'; dir: Dir; threshold: number; count: number; total: number }
  | { kind: 'M'; median: number; ratio: number }
  /** dir = strona rozkładu zmian (1 = większy wzrost albo mniejszy spadek niż prawie wszędzie). */
  | { kind: 'Z'; dir: Dir; fromYear: number; fromValue: number; rank: number; total: number; absolute: boolean }
  | { kind: 'S'; dir: Dir; count: number; min: number; max: number }
  | { kind: 'W'; dir: Dir; rank: number; total: number }
  | { kind: 'T'; median: number }
  | { kind: 'P'; typical: number; of: number };

export interface Highlight {
  type: HighlightType;
  /** null tylko dla karty P (profil typowy). */
  indicatorId: string | null;
  level: Level;
  year: number;
  value: number;
  compare: HighlightCompare;
  /** Punkty po wagach i karach (KONCEPT §3). */
  score: number;
}

/**
 * Źródło: wskaźnik główny albo zmienna z biblioteki, wartości wszystkich poziomów po TERYT (2, 4, 7 znaków).
 * Ten sam kształt co źródła anomalii strony startowej (AnomalySource), z polami pomocniczymi.
 */
export interface HighlightSource extends AnomalySource {
  /** Ścieżka katalogu GUS („DZIAŁ > grupa > temat”) – do kategorii. */
  path?: string;
  /** Id zmiennej BDL – do usuwania powtórzeń wskaźnika głównego i zmiennej z biblioteki. */
  bdlVarId?: number;
}

/** Opis wskaźnika po przygotowaniu: kategoria, waga, kierunek „lepiej”. */
export interface SourceMeta {
  id: string;
  name: string;
  unit: string;
  topic: string;
  category: string;
  weight: number;
  valence: 'u' | 'd' | '';
  derived: boolean;
}

export type HighlightsConfig = typeof config;

export interface HighlightsInput {
  sources: readonly HighlightSource[];
  units: readonly FactUnit[];
  /** Pierścienie sąsiadów z ringsFromTopology (wszystkie poziomy). */
  neighbours: Readonly<Record<string, NeighbourRing>>;
  /** Ludność po TERYT (najnowszy rok) – kara małej próby i bezpiecznik zera. */
  population: Readonly<Record<string, number>>;
  /** Lata zmian granic po TERYT (boundaries.ts); brak = bez zmian. */
  boundaryYears?: Readonly<Record<string, readonly number[]>>;
  config: HighlightsConfig;
}

/** Wynik: wyróżniki po TERYT i opis użytych wskaźników. */
export interface HighlightsBuild {
  byUnit: Map<string, Highlight[]>;
  meta: Map<string, SourceMeta>;
  /** Rozkład kraju (wskaźnik → poziom → [mediana, p1, p99, 20 przedziałów]) – pasek „Na tle kraju”. */
  dist: Map<string, Partial<Record<Level, DistTuple>>>;
}

export type DistTuple = [median: number, lo: number, hi: number, bins: number[]];
