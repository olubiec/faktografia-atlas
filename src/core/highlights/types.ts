// Wyróżniki miejsca (docs/CIEKAWOSTKI.md): wspólny mechanizm ciekawostek strony startowej, profilu i stron miejsc.
// Wyróżnik to rekord (typ, wskaźnik, rok, wartość, porównanie, punkty); zdanie składa sentences.ts.
import type { AnomalySource } from '../facts/anomaly-sources';
import type { FactUnit, Level, NeighbourRing } from '../facts/types';
import type config from '../../../config/highlights.json';

/** K – na tle kraju, R – rzadkość, M – wobec typowego miejsca, Z – zmiana w 10 lat, S – na tle sąsiadów, W – w województwie, T – typowo, P – profil typowy, J – jedyne w Polsce (combos.ts). */
export type HighlightType = 'K' | 'R' | 'M' | 'Z' | 'S' | 'W' | 'T' | 'P' | 'J';
export const HIGHLIGHT_TYPES: readonly HighlightType[] = ['K', 'R', 'M', 'Z', 'S', 'W', 'T', 'P', 'J'];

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
  | { kind: 'P'; typical: number; of: number }
  | ComboCompare;

/** J – jedyne w Polsce (combos.ts): skrajne 5% dwóch niepowiązanych wskaźników, żadna inna jednostka poziomu nie ma obu. */
export type ComboType = Extract<HighlightType, 'J'>;

/** Porównanie J: dir/second/secondDir = kierunki skrajności obu wskaźników; count z total jednostek ma obie; r = |r| pary. */
export interface ComboCompare {
  kind: 'J';
  dir: Dir;
  second: string;
  secondDir: Dir;
  secondYear: number;
  secondValue: number;
  count: number;
  total: number;
  r: number;
}

/** Wyróżnik J: indicatorId/year/value dotyczą pierwszego wskaźnika pary (wybranego K/R miejsca). */
export interface ComboHighlight extends Omit<Highlight, 'type' | 'indicatorId' | 'compare'> {
  type: ComboType;
  indicatorId: string;
  compare: ComboCompare;
}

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
  /** Ile procent pozostałych jednostek kraju ma wartość niższą i wyższą (K/R/T/J); brak w starszych plikach. */
  share?: [below: number, above: number];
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
  /** Pełny zestaw miejsca (4–8, z J) w kolejności kart. */
  byUnit: Map<string, Highlight[]>;
  /** Wybrane wyróżniki J po TERYT (te same są też w byUnit, który ma ≤ maxCount pozycji razem z J). */
  combos: Map<string, ComboHighlight[]>;
  meta: Map<string, SourceMeta>;
  /** Rozkład kraju (wskaźnik → poziom → [mediana, p1, p99, 20 przedziałów]) – pasek „Na tle kraju”. */
  dist: Map<string, Partial<Record<Level, DistTuple>>>;
  /** Wartości kraju i miejsca na końcach skali (wskaźnik → poziom) – do „wyżej niż X% gmin” (§C9). */
  scale?: Map<string, Partial<Record<Level, { sorted: readonly number[]; ends: EndsTuple }>>>;
}

/** Końce skali: [miejsce z najniższą wartością albo liczba miejsc przy remisie, wartość, miejsce z najwyższą albo liczba, wartość]. */
export type EndsTuple = [low: string | number, lowValue: number, high: string | number, highValue: number];

export type DistTuple = [median: number, p1: number, p99: number];
