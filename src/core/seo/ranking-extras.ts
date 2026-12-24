// Składa tło strony rankingu (skala, zmiana, województwa) i dane wyszukiwarki miejsca (docs/SEO.md D24).
import type { IndicatorValues } from '../profile/profile';
import { finderData, finderFile } from './place-finder';
import { rankingBackground, type RankingBackground } from './ranking-background';
import { rankingPath, type RankingContext, type RankingPage } from './ranking-page';
import type { SlugUnit } from './slug';

/** Tło strony (D24): skala, zmiana w czasie, województwa i plik wyszukiwarki miejsca. */
export interface RankingExtras { background: RankingBackground | null; finder: string | null }

/** Tło strony i plik wyszukiwarki; ranking gmin w województwie korzysta z pliku ogólnopolskiego. */
export function rankingExtras(page: RankingPage, values: IndicatorValues, ctx: RankingContext): { extras: RankingExtras; finder: string | null } {
  const { level, voivodeship, indicatorId } = page.spec;
  const ind = ctx.indicators.find((i) => i.id === indicatorId) ?? ctx.library!.find((l) => l.id === indicatorId)!;
  const base = { values, units: ctx.units, year: page.year, ind, headings: ctx.headings, pathByTeryt: ctx.paths.pathByTeryt };
  const background = rankingBackground({ ...base, level, voivodeship, ...(level === 'gmi' ? { areaPath: (v: SlugUnit) => rankingPath(ind, 'gmi', v) } : {}) });
  if (level === 'woj' || page.year === null) return { extras: { background, finder: null }, finder: null };
  return { extras: { background, finder: finderFile(rankingPath(ind, level)) }, finder: voivodeship ? null : JSON.stringify(finderData({ ...base, level, year: page.year })) };
}
