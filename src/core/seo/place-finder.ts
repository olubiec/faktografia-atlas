// „Znajdź swoją gminę / swój powiat” (docs/SEO.md D24): formularz na rankingu i plik z wartościami wszystkich jednostek.
// Plik wczytuje public/place-finder.js dopiero po dotknięciu pola albo z adresu `#m-<TERYT>` (linki ze stron miejsc).
// Bez JavaScriptu formularz jest ukryty, a tabela i linki do województw zostają.
import type { IndicatorValues } from '../profile/profile';
import { rankUnits } from '../ranking/ranking';
import type { Unit } from '../units/types';
import { escapeAttr as attr, escapeHtml as text } from './html';
import { medianOf } from './ranking-background';
import type { RankingLevel } from './ranking-page';
import { showValue } from './sentences';
import type { SlugUnit } from './slug';

export const FINDER_SCRIPT = '/place-finder.js';
export const FINDER_FILE = 'miejsca.json';
type FinderLevel = Exclude<RankingLevel, 'woj'>;

export const finderFile = (rankingPath: string) => `${rankingPath}/${FINDER_FILE}`;
/** Adres rankingu z zaznaczonym miejscem. */
export const withPlace = (rankingPath: string, teryt: string) => `${rankingPath}#m-${teryt}`;

export interface FinderData {
  year: number;
  /** true = 1. miejsce ma najniższa wartość. */
  asc: boolean;
  typical: string;
  /** [TERYT, nazwa, adres strony, wartość, miejsce w Polsce, −1/0/1 względem typowej]. */
  rows: [string, string, string, string, number, -1 | 0 | 1][];
}

export interface FinderInput {
  values: IndicatorValues;
  units: readonly SlugUnit[];
  level: FinderLevel;
  year: number;
  ind: { unit: string; higherIsBetter: boolean | null };
  headings: ReadonlyMap<string, string>;
  pathByTeryt: ReadonlyMap<string, string>;
}

/** Dane wyszukiwarki dla całej Polski: te same miejsca co w tabeli rankingu. */
export function finderData(x: FinderInput): FinderData {
  const ranked = [...rankUnits({ values: x.values, units: x.units.filter((u) => u.level === x.level) as unknown as Unit[], level: x.level, year: x.year, higherIsBetter: x.ind.higherIsBetter })];
  const mid = medianOf(ranked.map((r) => r.value)) ?? 0;
  return {
    year: x.year,
    asc: x.ind.higherIsBetter === false,
    typical: showValue(mid, x.ind.unit),
    rows: ranked.map((r) => [r.teryt, x.headings.get(r.teryt) ?? r.name, x.pathByTeryt.get(r.teryt) ?? '', showValue(r.value, x.ind.unit), r.rank, Math.sign(r.value - mid) as -1 | 0 | 1]),
  };
}

const LABEL: Record<FinderLevel, string> = { gmi: 'Znajdź swoją gminę', pow: 'Znajdź swój powiat lub miasto' };

/** Formularz; `file` = adres pliku z `finderData`. */
export function finderForm(level: FinderLevel, file: string): string {
  return `<form id="znajdz" hidden data-file="${attr(file)}" data-level="${level}" class="mt-6 max-w-prose border border-tusz bg-arkusz p-4">
<label class="block font-bold">${text(LABEL[level])}<input name="miejsce" type="search" autocomplete="off" placeholder="Wpisz nazwę" class="mt-2 block min-h-[44px] w-full border border-tusz bg-arkusz px-3 text-base font-normal text-tusz focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tusz"></label>
<ul class="mt-2"></ul><div role="status"></div></form>
<script defer src="${FINDER_SCRIPT}"></script>`;
}
