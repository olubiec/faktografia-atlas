import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { buildRankingPage, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingHeadings } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W39-S01: opis rankingu (meta description) zaczyna się od odpowiedzi „gdzie najwięcej / najmniej”.
// Dane: units.json i nagrany profil województwa 12 (prawdziwe wartości GUS).
const units = unitsData as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const ctx = (list = indicators): RankingContext => ({
  units,
  paths: buildUnitPaths(units),
  headings: rankingHeadings(units),
  indicators: list,
  explanations: explanationsData.items,
  indexGminy: false,
});

type ProfileFixture = {
  generatedAt: string;
  years: Record<string, number[]>;
  units: Record<string, { indicatorId: string; series: (number | null)[] }[]>;
};
const profile = profileData as unknown as ProfileFixture;

/** Serie z profilu 12 w kształcie public/data/values/<id>.json (opcjonalnie pod innym id). */
function valuesFromProfile(id: string, as = id): IndicatorValues {
  const values: Record<string, (number | null)[]> = {};
  for (const [teryt, items] of Object.entries(profile.units)) {
    const item = items.find((i) => i.indicatorId === id);
    if (item) values[teryt] = item.series;
  }
  return { indicatorId: as, years: profile.years[id] ?? [], values, fetchedAt: profile.generatedAt };
}

const malopolska = units.find((u) => u.teryt === '12')!;
const indicator = (id: string) => indicators.find((i) => i.id === id)!;
const spec = (ind: RankingContext['indicators'][number], level: RankingSpec['level'], voiv = false): RankingSpec => ({
  indicatorId: ind.id,
  level,
  voivodeship: voiv ? malopolska.teryt : null,
  path: voiv ? rankingPath(ind, level, malopolska) : rankingPath(ind, level),
});

describe('W39-S01 opis rankingu z liderem', () => {
  it('ranking województw: opis zaczyna się od „Najwięcej: <lider> – <wartość>”, ma 70–160 znaków i rok', () => {
    const ind = indicator('dwelling-area-per-person');
    const page = buildRankingPage(spec(ind, 'woj'), valuesFromProfile(ind.id), ctx());
    const first = page.top[0]!;
    expect(page.year).not.toBeNull();
    expect(page.description.startsWith(`Najwięcej: ${first.name} – ${first.value}`)).toBe(true);
    expect(page.description).toContain(String(page.year));
    expect(page.description).toContain('GUS');
    expect(page.description.length).toBeGreaterThanOrEqual(70);
    expect(page.description.length).toBeLessThanOrEqual(160);
  });

  it('wskaźnik „niżej lepiej” (stopa bezrobocia): opis zaczyna się od „Najmniej: …” z wartością 1. miejsca', () => {
    const ind = indicator('unemployment-rate');
    expect(ind.higherIsBetter).toBe(false);
    for (const level of ['woj', 'pow'] as const) {
      const page = buildRankingPage(spec(ind, level), valuesFromProfile(ind.id), ctx());
      const first = page.top[0]!;
      expect(page.description.startsWith(`Najmniej: ${first.name} – ${first.value}`)).toBe(true);
      expect(page.description).not.toContain('Najwięcej');
    }
  });

  it('ranking gmin w województwie z długą nazwą wskaźnika: opis nadal ≤ 160 znaków (wariant zapasowy)', () => {
    // Prawdziwe wartości stopy bezrobocia pod sztucznie długą nazwą – nowy wariant na pewno się nie zmieści.
    const long = { ...indicator('unemployment-rate'), id: 'long-name', name: 'Udział bezrobotnych zarejestrowanych w liczbie ludności w wieku produkcyjnym według płci i wieku (%)' };
    const page = buildRankingPage(spec(long, 'gmi', true), valuesFromProfile('unemployment-rate', long.id), ctx([...indicators, long]));
    expect(page.total).toBeGreaterThan(0);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.description.length).toBeGreaterThanOrEqual(70);
    expect(page.description.startsWith('Najmniej:')).toBe(false);
  });

  it('ranking bez danych dla poziomu („GUS nie podaje…”): opis bez zmian', () => {
    const ind = indicator('dwelling-area-per-person');
    const page = buildRankingPage(spec(ind, 'gmi'), { indicatorId: ind.id, years: [2024], values: {}, fetchedAt: profile.generatedAt }, ctx());
    expect(page.total).toBe(0);
    expect(page.description).toBe(`${page.indicatorName}: ranking gmin w Polsce. GUS nie podaje tego wskaźnika dla gmin – zobacz ranking powiatów.`);
    expect(page.description).not.toMatch(/Najwięcej|Najmniej/);
  });
});
