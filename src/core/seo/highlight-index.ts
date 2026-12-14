// Indeks faktów głównych i „podobne miejsca” (wydzielone z highlight-page.ts – limit linii).
import { highlightCards } from '../highlights/cards';
import type { HighlightsShard } from '../highlights/codec';
import { mainHighlight, mainKey, type HighlightsContext } from './highlight-page';

/** Indeks faktów głównych wszystkich województw: klucz → TERYT-y (kolejność plików). */
export function buildMainIndex(shards: readonly HighlightsShard[]): Map<string, string[]> {
  const index = new Map<string, string[]>();
  for (const shard of shards) {
    for (const teryt of Object.keys(shard.u)) {
      const main = mainHighlight(highlightCards(shard, teryt));
      if (!main) continue;
      const key = mainKey(main.highlight);
      index.set(key, [...(index.get(key) ?? []), teryt]);
    }
  }
  return index;
}

/** Do 3 jednostek tego samego poziomu z tym samym faktem głównym: najpierw to samo województwo, tylko istniejące adresy. */
export function similarUnits(teryt: string, key: string, ctx: HighlightsContext): { teryt: string; path: string }[] {
  const pool = (ctx.index?.get(key) ?? []).filter((t) => t !== teryt && t.length === teryt.length && ctx.pathByTeryt?.get(t));
  const ordered = [...pool.filter((t) => t.startsWith(teryt.slice(0, 2))), ...pool.filter((t) => !t.startsWith(teryt.slice(0, 2)))];
  const ownPath = ctx.pathByTeryt?.get(teryt);
  return ordered
    .map((t) => ({ teryt: t, path: ctx.pathByTeryt?.get(t) as string }))
    .filter((x) => x.path !== ownPath)
    .slice(0, 3);
}
