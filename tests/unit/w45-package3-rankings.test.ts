import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import seo from '../../config/seo.json';
import { fetchList } from '../../scripts/data/fetch-values.mjs';
import { NIGHTLY_REQUEST_BUDGET, planNightly, REQUESTS_PER_INDICATOR } from '../../scripts/data/library-plan.mjs';
import { classifyProbe } from '../../scripts/data/probe-new-year.mjs';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { comparableSeries, libraryLevels, libraryTitle, type LibraryRanking } from '../../src/core/seo/library-ranking';
import type { RankingContext } from '../../src/core/seo/ranking-page';
import { rankingQuestions } from '../../src/core/seo/ranking-questions';
import { buildRankingSite, rankingHeadings } from '../../src/core/seo/ranking-template';
import { indicatorSlug, buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// Pakiet 3 (docs/SEO.md D23): siedem nowych rankingów z biblioteki GUS. Wartości w teście są zmyślone; prawdziwe pobiera robot.
const library = seo.libraryRankings as LibraryRanking[];
const added = library.filter((l) => l.id !== 'b60572');
const indicators = indicatorsData as RankingContext['indicators'][number][];
const units = JSON.parse(readFileSync('public/data/units.json', 'utf8')) as SlugUnit[];

describe('1. Lista nowych rankingów', () => {
  it('siedem wpisów: id zgodne ze zmienną, tylko województwa i powiaty, bez oceny „lepiej/gorzej”', () => {
    expect(added.map((l) => l.id)).toEqual(['b149128', 'b458603', 'b450540', 'b60583', 'b475803', 'b288082', 'b410641']);
    for (const l of added) {
      expect(l.id).toBe(`b${l.bdlVarId}`);
      expect(libraryLevels(l)).toEqual(['woj', 'pow']);
      expect(l.higherIsBetter).toBeNull();
      expect(l.explain).toMatch(/\.$/);
    }
  });

  it('adresy nie powtarzają się z istniejącymi, tytuły mają do 65 znaków, „Zobacz też” wskazuje znane wskaźniki', () => {
    const slugs = [...indicators, ...library].map((i) => indicatorSlug(i.name));
    expect(new Set(slugs).size).toBe(slugs.length);
    const known = new Set(indicators.map((i) => i.id));
    for (const l of added) {
      for (const level of ['woj', 'pow'] as const) expect(libraryTitle(l, level, 2025).length).toBeLessThanOrEqual(65);
      expect(l.seeAlso.filter((s) => !known.has(s))).toEqual([]);
    }
  });

  it('każdy ma pytania potocznym językiem, a nie nazwę urzędową', () => {
    for (const l of added) expect(rankingQuestions({ id: l.id, short: 'NAZWA URZĘDOWA', level: 'pow', gen: 'powiatów', where: 'w Polsce' }).high).not.toContain('NAZWA');
  });
});

describe('2. Robot pobiera je pierwszej nocy', () => {
  it('sonda widzi zmienne bez pliku, a wszystkie mieszczą się w nocnym limicie zapytań', async () => {
    const list = fetchList(indicators, seo, null) as { id: string }[];
    const ids = new Set(added.map((l) => l.id));
    const probe = await classifyProbe(list, async (id: string) => (ids.has(id) ? null : [2024, 2025]), async () => ({ results: [] }));
    const plan = planNightly({ order: list.map((i) => i.id), probe });
    expect(plan.ids).toEqual(added.map((l) => l.id));
    expect(plan.left).toEqual([]);
    expect(plan.ids.length * REQUESTS_PER_INDICATOR).toBeLessThanOrEqual(NIGHTLY_REQUEST_BUDGET);
  });
});

describe('3. PIT: nowe zasady od 2025 r.', () => {
  const pit = added[0]!;
  const powiats = units.filter((u) => u.level !== 'gmi');
  const values: IndicatorValues = {
    indicatorId: pit.id,
    years: [2015, 2024, 2025],
    values: Object.fromEntries(powiats.map((u, i) => [u.teryt, [500 + i, 1200 + i, 3000 - i]])),
    fetchedAt: '2026-12-20T00:00:00Z',
  } as IndicatorValues;

  it('lata sprzed zmiany odpadają; bez `seriesFrom` dane zostają nietknięte', () => {
    expect(comparableSeries(values, pit).years).toEqual([2025]);
    expect(comparableSeries(values, pit).values['02']).toHaveLength(1);
    expect(comparableSeries(values, added[1])).toBe(values);
    expect(comparableSeries({ ...values, years: [2025, 2026, 2027] }, pit).years).toEqual([2025, 2026, 2027]);
  });

  it('strona nie pisze o wzroście „od 2015 r.” ani o awansach, a wyjaśnia zmianę przepisów', () => {
    const ctx: RankingContext = { units, paths: buildUnitPaths(units), headings: rankingHeadings(units), indicators: [], explanations: [], indexGminy: false, library: [pit] };
    const page = buildRankingSite({ [pit.id]: values }, ctx, { css: [] }).find((p) => p.level === 'pow')!;
    expect(page.html).not.toMatch(/od 2015 r\.|Największy awans|Największy spadek/);
    expect(page.html).toContain('nie porównujemy z wcześniejszymi latami');
    expect(page.html).toContain('data-w="02"');
  });
});
