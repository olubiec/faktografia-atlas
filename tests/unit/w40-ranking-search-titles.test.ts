import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import valuesSample from '../fixtures/start/values-sample.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { buildRankingPage, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingHeadings, rankingSpecs } from '../../src/core/seo/ranking-template';
import { searchTopic } from '../../src/core/seo/ranking-title';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W40-S10 (D19): tytuł i H1 rankingu potocznymi słowami z wyszukiwarki, z rokiem i „GUS”; adresy bez zmian.
// Dane: nagrane wartości GUS dla 16 województw (start/values-sample.json) i wycinek profilu woj. 12.
const units = unitsData as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const ctx: RankingContext = {
  units,
  paths: buildUnitPaths(units),
  headings: rankingHeadings(units),
  indicators,
  explanations: explanationsData.items,
  indexGminy: true,
};
const FETCHED = '2026-11-17T10:00:00.000Z';
const sample = valuesSample.values as unknown as Record<string, Omit<IndicatorValues, 'fetchedAt'>>;
const voivValues = (id: string): IndicatorValues => ({ ...sample[id]!, fetchedAt: FETCHED });

type ProfileFixture = { years: Record<string, number[]>; units: Record<string, { indicatorId: string; series: (number | null)[] }[]> };
const profile = profileData as unknown as ProfileFixture;
function profileValues(id: string): IndicatorValues {
  const values: Record<string, (number | null)[]> = {};
  for (const [teryt, items] of Object.entries(profile.units)) {
    const item = items.find((i) => i.indicatorId === id);
    if (item) values[teryt] = item.series;
  }
  return { indicatorId: id, years: profile.years[id] ?? [], values, fetchedAt: FETCHED };
}
const ind = (id: string) => indicators.find((i) => i.id === id)!;
const spec = (id: string, level: RankingSpec['level'], voivodeship: string | null = null): RankingSpec => {
  const voiv = voivodeship ? units.find((u) => u.teryt === voivodeship) : undefined;
  return { indicatorId: id, level, voivodeship, path: rankingPath(ind(id), level, voiv) };
};
const specs = rankingSpecs(indicators, units);
const pages = specs.map((s) => buildRankingPage(s, profileValues(s.indicatorId), ctx));

describe('W40-S10 tytuły rankingów słowami z wyszukiwarki', () => {
  it('stopa bezrobocia, ranking województw: „Bezrobocie w województwach <rok> – ranking GUS”, H1 = tytuł', () => {
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), voivValues('unemployment-rate'), ctx);
    expect(page.year).not.toBeNull();
    expect(page.title).toBe(`Bezrobocie w województwach ${page.year} – ranking GUS`);
    expect(page.h1).toBe(page.title);
  });

  it('metraż mieszkania: bez skrótu „pow.”, z rokiem i GUS (powiaty i gminy w województwie)', () => {
    const pow = buildRankingPage(spec('dwelling-area-per-person', 'pow'), profileValues('dwelling-area-per-person'), ctx);
    expect(pow.title).toBe(`Metraż mieszkania na osobę w powiatach ${pow.year} – ranking GUS`);
    const gmi = buildRankingPage(spec('dwelling-area-per-person', 'gmi', '12'), profileValues('dwelling-area-per-person'), ctx);
    // Pełny wariant ma 73 znaki → krótszy, nadal z rokiem i GUS.
    expect(gmi.title).toBe(`Metraż mieszkania na osobę w gminach, woj. małopolskie (GUS ${gmi.year})`);
    expect(gmi.h1).toBe(gmi.title);
    const jobs = buildRankingPage(spec('unemployment-rate', 'gmi', '12'), profileValues('unemployment-rate'), ctx);
    expect(jobs.title).toBe(`Bezrobocie w gminach, woj. małopolskie ${jobs.year} – ranking GUS`);
  });

  it('384 strony: tytuły ≤ 65 znaków i różne; z nazwą potoczną: tytuł = H1, rok, „GUS”, bez skrótów', () => {
    expect(pages).toHaveLength(384);
    expect(new Set(pages.map((p) => p.title)).size).toBe(384);
    const everyday = pages.filter((p) => searchTopic(p.spec.indicatorId) !== null);
    expect(everyday.length).toBeGreaterThanOrEqual(17 * 19);
    for (const p of pages) expect(p.title.length).toBeLessThanOrEqual(65);
    for (const p of everyday) {
      expect(p.h1).toBe(p.title);
      expect(p.title).toContain('GUS');
      expect(p.year === null || p.title.includes(String(p.year))).toBe(true);
      expect(p.title).not.toMatch(/pow\.|REGON|os\.|ludności/);
      expect(p.title.startsWith(searchTopic(p.spec.indicatorId)!)).toBe(true);
    }
  });

  it('nazwa potoczna: najwyżej 28 znaków i różna dla każdego wskaźnika', () => {
    const topics = indicators.map((i) => searchTopic(i.id)).filter((t): t is string => t !== null);
    for (const t of topics) expect(t.length).toBeLessThanOrEqual(28);
    expect(new Set(topics).size).toBe(topics.length);
  });

  it('adresy rankingów bez zmian (slug z urzędowej nazwy wskaźnika)', () => {
    expect(rankingPath(ind('unemployment-rate'), 'woj')).toBe('/ranking/stopa-bezrobocia-rejestrowanego/wojewodztwa');
    const malopolska = units.find((u) => u.teryt === '12')!;
    expect(rankingPath(ind('dwelling-area-per-person'), 'gmi', malopolska)).toBe(
      '/ranking/przecietna-pow-uzytkowa-mieszkania-na-osobe/gminy/malopolskie',
    );
    for (const p of pages) expect(p.path).toBe(p.spec.path);
  });

  it('ranking bez danych (brak roku): tytuł bez roku, nadal z „GUS”', () => {
    const empty: IndicatorValues = { indicatorId: 'avg-wage', years: [2025], values: {}, fetchedAt: FETCHED };
    const page = buildRankingPage(spec('avg-wage', 'gmi'), empty, ctx);
    expect(page.year).toBeNull();
    expect(page.title).toBe('Średnie wynagrodzenie w gminach – ranking GUS');
    expect(page.h1).toBe(page.title);
  });

  it('nazwa urzędowa zostaje w opisie i tabeli (lesistość, gęstość – wzór bez zmian)', () => {
    expect(searchTopic('forest-cover')).toBeNull();
    expect(searchTopic('density')).toBeNull();
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), voivValues('unemployment-rate'), ctx);
    expect(page.indicatorName).toBe('Stopa bezrobocia rejestrowanego');
    expect(page.description).toContain('„Stopa bezrobocia rejestrowanego”');
  });
});
