import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import { highlightsSection } from '../../src/core/seo/highlight-page';
import { pageTitle, unitHeading } from '../../src/core/seo/sentences';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// W40-S03: tytuł strony powiatu, miasta i województwa z faktu (nagrany plik wyróżników małopolskiego).
const shard = withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard);
const units = unitsData as SlugUnit[];
const profile = profileData as unknown as PageProfile;
const byTeryt = new Map(units.map((u) => [u.teryt, u]));
// Strony z celu zadania: województwo, powiaty i miasta na prawach powiatu (TERYT 2 i 4 znaki).
const pages = Object.keys(shard.u).filter((t) => t.length <= 4 && byTeryt.has(t));

/** Tytuły po kolei jak w budowie stron (wspólny zbiór użytych tytułów). */
function titles(s: HighlightsShard = shard) {
  const usedTitles = new Set<string>();
  return pages.map((t) => ({ teryt: t, title: highlightsSection(t, unitHeading(byTeryt.get(t)!, units), { shard: s, usedTitles })?.title ?? null }));
}

describe('W40-S03 tytuły stron miejsc z faktu', () => {
  it('≥ 90% województwa, powiatów i miast ma tytuł z faktu (przed zmianą: 7 z 23, 30%)', () => {
    const all = titles();
    expect(pages.length).toBe(23);
    const fromFact = all.filter((x) => x.title !== null).length;
    expect(fromFact / all.length).toBeGreaterThanOrEqual(0.9);
  });

  it('wszystkie tytuły ≤ 65 znaków, różne i zaczynają się od nazwy miejsca', () => {
    const got = titles().flatMap((x) => (x.title ? [x] : []));
    for (const x of got) {
      expect(x.title.length).toBeLessThanOrEqual(65);
      expect(x.title.startsWith(`${unitHeading(byTeryt.get(x.teryt)!, units)}:`)).toBe(true);
    }
    expect(new Set(got.map((x) => x.title)).size).toBe(got.length);
  });

  it('tytuł już użyty na innej stronie nie wraca – jest kolejny kandydat albo fallback', () => {
    const first = titles();
    const used = new Set(first.flatMap((x) => (x.title ? [x.title] : [])));
    const sec = highlightsSection('1217', unitHeading(byTeryt.get('1217')!, units), { shard, usedTitles: used });
    expect(sec!.title === null || !first.some((x) => x.title === sec!.title)).toBe(true);
  });

  it('wzór z miejscem w rankingu jest ostatnią próbą przed null; pierwsza i ostatnia dziesiątka kraju', () => {
    // Jedyny wyróżnik: K, 3. miejsce w Polsce. Bez krótkiej formy i z długą nazwą → żaden wzór się nie mieści.
    const long = 'Bardzo długa i techniczna nazwa zmiennej z katalogu GUS bez krótkiej formy';
    const one: HighlightsShard = { ...shard, ind: [['bx', long, 'szt.', 'x', 'u', 0]], u: { '1217': [['K', 0, 2025, 12, 500, 1, 3, 380, 2]] } };
    expect(highlightsSection('1217', 'Nowy Sącz', { shard: one })!.title).toBeNull();
    // Krótka nazwa z title-names.ts: kolejne strony z tym samym faktem dostają kolejnych kandydatów, na końcu wzór z rankingiem.
    const sequence = (s: HighlightsShard) => {
      const usedTitles = new Set<string>();
      const out: string[] = [];
      for (let t = highlightsSection('1217', 'Nowy Sącz', { shard: s, usedTitles })!.title; t; t = highlightsSection('1217', 'Nowy Sącz', { shard: s, usedTitles })!.title) out.push(t);
      return out;
    };
    const top = sequence({ ...one, ind: [['cars-per-1000', long, 'szt.', 'x', 'u', 0]] });
    expect(top.at(-1)).toBe('Nowy Sącz: 3. miejsce w Polsce – samochody na 1000 osób (2025)');
    expect(top).toContain('Nowy Sącz: samochody na 1000 osób – 3. miejsce w Polsce');
    // Ostatnia dziesiątka: miejsce liczone od góry (380 − 2 = 378).
    const low = sequence({ ...one, ind: [['cars-per-1000', long, 'szt.', 'x', 'u', 0]], u: { '1217': [['K', 0, 2025, 12, 500, -1, 3, 380, 2]] } });
    expect(low.at(-1)).toBe('Nowy Sącz: 378. miejsce w Polsce – samochody na 1000 osób (2025)');
    // Poza dziesiątką (15. miejsce) – bez wzoru z rankingiem.
    const mid = sequence({ ...one, ind: [['cars-per-1000', long, 'szt.', 'x', 'u', 0]], u: { '1217': [['K', 0, 2025, 12, 500, 1, 15, 380, 14]] } });
    expect(mid.some((t) => t.includes('(2025)'))).toBe(false);
  });

  it('jednostka bez żadnego wyróżnika nadal dostaje null, a strona – tytuł z szablonu pageTitle', () => {
    const none: HighlightsShard = { ...shard, u: { ...shard.u, '1217': [] } };
    expect(highlightsSection('1217', 'Powiat tatrzański', { shard: none })).toBeNull();
    const typicalOnly: HighlightsShard = { ...shard, u: { ...shard.u, '1217': [['P', -1, 2025, 0, 100, 5, 7]] } };
    expect(highlightsSection('1217', 'Powiat tatrzański', { shard: typicalOnly })?.title ?? null).toBeNull();
    const base = { units, paths: buildUnitPaths(units), indicators };
    const page = buildUnitPage(byTeryt.get('1217')!, profile, { ...base, highlights: { shard: none } });
    expect(page.title).toBe(buildUnitPage(byTeryt.get('1217')!, profile, base).title);
    expect(page.title).toBe(pageTitle(page.h1, null));
  });
});
