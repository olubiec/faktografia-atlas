import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import valuesSample from '../fixtures/start/values-sample.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { buildRankingPage, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingHeadings } from '../../src/core/seo/ranking-template';
import { plNumber, shortIndicatorName } from '../../src/core/seo/sentences';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W39-S01: opis strony rankingu od razu podaje lidera i jego wartość (odpowiedź na „gdzie najwięcej”).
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

describe('W39-S01 opis rankingu z liderem', () => {
  it('ranking województw: opis zaczyna się od „Najwięcej: <lider> – <wartość>”, ma 70–160 znaków i rok', () => {
    const page = buildRankingPage(spec('avg-wage', 'woj'), voivValues('avg-wage'), ctx);
    expect(page.total).toBe(16);
    const first = page.top[0]!;
    expect(page.description.startsWith(`Najwięcej: ${first.name} – ${first.value}`)).toBe(true);
    expect(page.description.length).toBeGreaterThanOrEqual(70);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.description).toContain(`(GUS, ${page.year})`);
    expect(page.description).toContain(`Ranking ${plNumber(16)} województw w Polsce według wskaźnika „${shortIndicatorName(ind('avg-wage').name, ind('avg-wage').unit)}”.`);
  });

  it('wskaźnik „niżej lepiej” (stopa bezrobocia): opis zaczyna się od „Najmniej: …” z najniższą wartością', () => {
    expect(ind('unemployment-rate').higherIsBetter).toBe(false);
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), voivValues('unemployment-rate'), ctx);
    const first = page.top[0]!;
    expect(page.description.startsWith(`Najmniej: ${first.name} – ${first.value}`)).toBe(true);
    expect(page.description).not.toContain('Najwięcej');
    expect(page.description.length).toBeLessThanOrEqual(160);
  });

  it('ranking gmin w województwie z długą nazwą wskaźnika: nowy wariant > 160 znaków → zapasowy, opis mieści się w 160', () => {
    const id = 'unemployed-share-working-age';
    const page = buildRankingPage(spec(id, 'gmi', '12'), profileValues(id), ctx);
    const short = shortIndicatorName(ind(id).name, ind(id).unit);
    const first = page.top[0]!;
    const answer = `Najmniej: ${first.name} – ${first.value} (GUS, ${page.year}). Ranking ${plNumber(page.total)} gmin w województwie małopolskim według wskaźnika „${short}”.`;
    expect(answer.length).toBeGreaterThan(160);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.description.length).toBeGreaterThanOrEqual(70);
    expect(page.description).not.toMatch(/^Najmniej/);
    // Pełne zdanie zapasowe, nie ucięte.
    expect(page.description.endsWith('.')).toBe(true);
  });

  it('pozostałe długie nazwy wskaźników w rankingu gmin woj. 12 mieszczą się z odpowiedzią', () => {
    for (const id of ['dwelling-area-per-person', 'library-readers-per-1000']) {
      const page = buildRankingPage(spec(id, 'gmi', '12'), profileValues(id), ctx);
      expect(page.description.startsWith(`Najwięcej: ${page.top[0]!.name} – ${page.top[0]!.value}`)).toBe(true);
      expect(page.description.length).toBeLessThanOrEqual(160);
    }
  });

  it('ranking bez danych dla poziomu („GUS nie podaje…”) ma opis bez zmian', () => {
    const empty: IndicatorValues = { indicatorId: 'avg-wage', years: [2025], values: {}, fetchedAt: FETCHED };
    const page = buildRankingPage(spec('avg-wage', 'gmi'), empty, ctx);
    const short = shortIndicatorName(ind('avg-wage').name, ind('avg-wage').unit);
    expect(page.total).toBe(0);
    expect(page.description).toBe(`${short}: ranking gmin w Polsce. GUS nie podaje tego wskaźnika dla gmin – zobacz ranking powiatów.`);
    expect(page.description).not.toMatch(/^Najwięcej|^Najmniej/);
  });
});
