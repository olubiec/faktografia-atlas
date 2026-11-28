// Linki z panelu „{Gmina} na tle Polski”: do zestawienia (strona /zestawienia z rankingiem wskaźnika)
// i do pełnego porównania (/porownaj) z wskaźnikami pokazanymi w panelu. Czysta logika, bez Reacta.
import { writeCompareSearch } from '../compare/compare-url';
import { RANKINGS_DEFAULTS, writeRankingsParams } from '../ranking/rankings-url';
import { DISCOVER_INDEX } from '../seo/topics';
import type { Level } from '../facts/types';

/** Zestawienie (ranking) wskaźnika dla całej Polski: `/zestawienia?i=…&l=…&y=…`. */
export function rankingHref(p: { indicatorId: string; year?: number; level: Level }): string {
  return `${DISCOVER_INDEX}?${writeRankingsParams({ ...RANKINGS_DEFAULTS, i: p.indicatorId, l: p.level, y: p.year ?? null })}`;
}

/** Pełne porównanie dwóch miejsc na stronie Porównaj z gotową listą wskaźników (`/porownaj?c=a,b&w=…`). */
export function comparePageHref(a: string, b: string, indicatorIds: readonly string[] = []): string {
  return `/porownaj${writeCompareSearch({ a, b }, indicatorIds)}`;
}

/** Wskaźniki pokazane w panelu, w kolejności pojawienia się, bez powtórzeń i pustych. */
export function panelIndicatorIds(...groups: readonly (readonly (string | undefined)[])[]): string[] {
  const out: string[] = [];
  for (const group of groups) for (const id of group) if (id && !out.includes(id)) out.push(id);
  return out;
}
