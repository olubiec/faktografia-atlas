import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import { highlightCards } from '../../src/core/highlights/cards';
import { highlightsSection, highlightTitle, mainHighlight, placeTitle } from '../../src/core/seo/highlight-page';
import { unitHeading } from '../../src/core/seo/sentences';
import type { SlugUnit } from '../../src/core/seo/slug';

// W40-S03: tytuły stron miejsc z faktu – kolejne wyróżniki, krótsze nazwy, miejsce w rankingu (nagrany plik woj. małopolskiego).
const units = unitsData as SlugUnit[];
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const teryts = Object.keys(shard.u).sort();
const heading = (teryt: string) => unitHeading(units.find((u) => u.teryt === teryt)!, units);

/** Tytuły wszystkich jednostek pliku po kolei, ze wspólnym zbiorem użytych (jak przy budowie stron). */
function titles(pick: (teryt: string, used: Set<string>) => string | null): (string | null)[] {
  const used = new Set<string>();
  return teryts.map((teryt) => {
    const t = pick(teryt, used);
    if (t) used.add(t);
    return t;
  });
}
const share = (list: (string | null)[]) => list.filter(Boolean).length / list.length;

describe('W40-S03 tytuły miejsc z faktu', () => {
  it('≥ 90% jednostek pliku województwa ma tytuł z faktu (wcześniej sam fakt główny: 95 z 206, teraz 195 z 206)', () => {
    const before = titles((t, used) => {
      const main = mainHighlight(highlightCards(shard, t));
      return main ? highlightTitle(heading(t), shard, main.highlight, used) : null;
    });
    const after = titles((t, used) => highlightsSection(t, heading(t), { shard, usedTitles: used })?.title ?? null);
    expect(share(before)).toBeLessThan(0.9);
    expect(share(after)).toBeGreaterThanOrEqual(0.9);
    expect(after.filter(Boolean).length).toBeGreaterThan(before.filter(Boolean).length);
  });

  it('wszystkie tytuły ≤ 65 znaków, różne w obrębie zbioru i zaczynają się od nazwy miejsca', () => {
    const list = titles((t, used) => placeTitle(heading(t), shard, highlightCards(shard, t), used));
    const found = list.filter((t): t is string => t !== null);
    expect(found.every((t) => t.length <= 65)).toBe(true);
    expect(new Set(found).size).toBe(found.length);
    expect(list.filter((t, i) => t !== null && !t.startsWith(`${heading(teryts[i])}: `))).toEqual([]);
  });

  it('kolejny wyróżnik, gdy tytuł faktu głównego jest już użyty', () => {
    const cards = highlightCards(shard, '1219053');
    const first = placeTitle('Gmina Wieliczka', shard, cards)!;
    const second = placeTitle('Gmina Wieliczka', shard, cards, new Set([first]));
    expect(second).not.toBeNull();
    expect(second).not.toBe(first);
  });

  it('wzór z miejscem w rankingu, gdy jednostka jest w pierwszej dziesiątce, a inne próby są zajęte', () => {
    const main = mainHighlight(highlightCards(shard, '1219053'))!;
    const top = { ...main, highlight: { ...main.highlight, compare: { kind: 'K' as const, dir: 1 as const, rank: 3, total: 2477, beyond: 2 } } };
    const blocked = new Set<string>();
    let t = placeTitle('Gmina Wieliczka', shard, [top], blocked);
    while (t && !t.includes('w Polsce –')) {
      blocked.add(t);
      t = placeTitle('Gmina Wieliczka', shard, [top], blocked);
    }
    expect(t).toBe(`Gmina Wieliczka: 3. miejsce w Polsce – zwiedzający muzea (${main.highlight.year})`);
    // Poza dziesiątką (11. miejsce) wzoru nie ma.
    const far = { ...top, highlight: { ...top.highlight, compare: { ...top.highlight.compare, beyond: 10 } } };
    blocked.clear();
    const seen: string[] = [];
    for (let x = placeTitle('Gmina Wieliczka', shard, [far], blocked); x; x = placeTitle('Gmina Wieliczka', shard, [far], blocked)) {
      seen.push(x);
      blocked.add(x);
    }
    expect(seen.some((x) => x.includes('miejsce w Polsce –'))).toBe(false);
  });

  it('jednostka bez wyróżników nadal dostaje null (fallback pageTitle)', () => {
    expect(placeTitle('Gmina Nigdzie', shard, [])).toBeNull();
    expect(highlightsSection('9999999', 'Gmina Nigdzie', { shard })).toBeNull();
  });
});
