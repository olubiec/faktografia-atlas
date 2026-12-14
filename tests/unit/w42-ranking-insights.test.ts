import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import unitsData from '../fixtures/seo/units.json';
import valuesSample from '../fixtures/start/values-sample.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { findViolations } from '../../src/core/facts/tone-guard';
import { buildRankingPage, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingInsights, type InsightOptions } from '../../src/core/seo/ranking-insights';
import { buildRankingSite, rankingHeadings, renderRankingPage } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W42-S13: „Co ciekawego w tym rankingu” – obserwacje liczone z danych rankingu, tylko powyżej progu.
// Dane: nagrane wartości GUS dla 16 województw (start/values-sample.json, lata 2023–2025) i prawdziwy spis jednostek.
const units = unitsData as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const headings = rankingHeadings(units);
const paths = buildUnitPaths(units);
const FETCHED = '2026-11-17T10:00:00.000Z';
const sample = valuesSample.values as unknown as Record<string, Omit<IndicatorValues, 'fetchedAt'>>;
const voivValues = (id: string): IndicatorValues => ({ ...sample[id]!, fetchedAt: FETCHED });
const ind = (id: string) => indicators.find((i) => i.id === id)!;
const woj = units.filter((u) => u.level === 'woj');
const opts = (id: string, extra: Partial<InsightOptions> = {}): InsightOptions => ({
  unit: ind(id).unit,
  higherIsBetter: ind(id).higherIsBetter ?? null,
  groupBy: 0,
  names: headings,
  ...extra,
});
const kinds = (list: { kind: string }[]) => list.map((x) => x.kind).sort();

/** Sztuczne wartości jednego roku dla podanych jednostek (TERYT z prawdziwego spisu). */
function oneYear(byTeryt: Record<string, number>, year = 2025): IndicatorValues {
  return { indicatorId: 'avg-wage', years: [year], values: Object.fromEntries(Object.entries(byTeryt).map(([t, v]) => [t, [v]])), fetchedAt: FETCHED };
}

describe('W42-S13 rankingInsights', () => {
  it('nagrane wartości dwóch wskaźników dają różne zestawy obserwacji', () => {
    const years = { year: 2025, since: 2015 };
    const population = rankingInsights(voivValues('population'), woj, years, opts('population'));
    const wage = rankingInsights(voivValues('avg-wage'), woj, years, opts('avg-wage'));
    expect(kinds(population)).not.toEqual(kinds(wage));
    // Mazowieckie (5,5 mln) ma ok. 29% więcej mieszkańców niż śląskie (4,3 mln) – zdanie o przewadze.
    const gap = population.find((x) => x.kind === 'lead-gap');
    expect(gap?.teryt).toEqual(['14', '24']);
    expect(gap?.sentence).toContain('Województwo mazowieckie');
    // Średnie wynagrodzenie: mazowieckie o ok. 13,5% przed małopolskim – poniżej progu 20%.
    expect(wage.some((x) => x.kind === 'lead-gap')).toBe(false);
  });

  it('każde zdanie ma liczbę, rok i „GUS” oraz przechodzi słownik tonu', () => {
    const all = ['population', 'density', 'unemployment-rate', 'avg-wage'].flatMap((id) =>
      rankingInsights(voivValues(id), woj, { year: 2025, since: 2023 }, opts(id)),
    );
    expect(all.length).toBeGreaterThan(0);
    for (const x of all) {
      expect(x.sentence).toMatch(/\d/);
      expect(x.sentence).toContain('2025');
      expect(x.sentence).toContain('GUS');
      expect(findViolations(x.sentence)).toEqual([]);
      expect(x.teryt.length).toBeGreaterThan(0);
    }
  });

  it('lider z przewagą 5% nie daje zdania o przewadze; z przewagą 25% – daje', () => {
    const near = rankingInsights(oneYear({ '14': 10500, '12': 10000, '02': 9000 }), woj, { year: 2025, since: 2015 }, opts('avg-wage'));
    expect(near.some((x) => x.kind === 'lead-gap')).toBe(false);
    const far = rankingInsights(oneYear({ '14': 12500, '12': 10000, '02': 9000 }), woj, { year: 2025, since: 2015 }, opts('avg-wage'));
    const gap = far.find((x) => x.kind === 'lead-gap');
    expect(gap?.sentence).toContain('25%');
    expect(gap?.teryt).toEqual(['14', '12']);
  });

  it('przy wskaźniku „niżej = lepiej” przewaga lidera to niższa wartość', () => {
    const list = rankingInsights(oneYear({ '30': 3, '14': 4, '02': 9 }), woj, { year: 2025, since: 2015 }, opts('unemployment-rate'));
    const gap = list.find((x) => x.kind === 'lead-gap');
    expect(gap?.teryt).toEqual(['30', '14']);
    expect(gap?.sentence).toMatch(/mniej/);
  });

  it('awans i spadek w rankingu od roku bazowego, gdy skok przekracza próg', () => {
    const terc = woj.map((u) => u.teryt);
    // 2015: kolejność według TERYT; 2025: pierwsze województwo spada na koniec, ostatnie awansuje na początek.
    const values: IndicatorValues = {
      indicatorId: 'avg-wage',
      years: [2015, 2025],
      values: Object.fromEntries(terc.map((t, i) => [t, [100 - i, i === 0 ? 1 : i === terc.length - 1 ? 200 : 100 - i]])),
      fetchedAt: FETCHED,
    };
    const list = rankingInsights(values, woj, { year: 2025, since: 2015 }, opts('avg-wage'));
    const up = list.find((x) => x.kind === 'rank-up');
    const down = list.find((x) => x.kind === 'rank-down');
    expect(up?.teryt).toEqual([terc.at(-1)]);
    expect(up?.sentence).toContain('z 16. na 1. miejsce');
    expect(down?.teryt).toEqual([terc[0]]);
    expect(down?.sentence).toContain('2015');
    // Małe przesunięcia (o 1 miejsce) nie dają zdań.
    const calm: IndicatorValues = { ...values, values: Object.fromEntries(terc.map((t, i) => [t, [100 - i, i < 2 ? 100 - (1 - i) : 100 - i]])) };
    expect(rankingInsights(calm, woj, { year: 2025, since: 2015 }, opts('avg-wage')).filter((x) => x.kind.startsWith('rank-'))).toEqual([]);
  });

  it('rozrzut w województwie i miejsce „na przekór” w rankingu powiatów', () => {
    const pow = units.filter((u) => u.level === 'pow');
    // Wszystkie powiaty: 100 + numer województwa; w lubuskim (08) jeden powiat 400, drugi 10 – rozrzut i miejsce na przekór.
    const lub = pow.filter((u) => u.teryt.startsWith('08'));
    const byTeryt: Record<string, number> = Object.fromEntries(pow.map((u) => [u.teryt, 200 - Number(u.teryt.slice(0, 2))]));
    byTeryt[lub[0]!.teryt] = 400;
    byTeryt[lub[1]!.teryt] = 10;
    for (const u of pow.filter((p) => p.teryt.startsWith('08')).slice(2)) byTeryt[u.teryt] = 50;
    const list = rankingInsights(oneYear(byTeryt), pow, { year: 2025, since: 2015 }, opts('avg-wage', { groupBy: 2 }));
    const spread = list.find((x) => x.kind === 'spread');
    expect(spread?.sentence).toContain('województwo lubuskie');
    expect(spread?.teryt).toEqual([lub[1]!.teryt, lub[0]!.teryt]);
    const contrary = list.find((x) => x.kind === 'contrary');
    expect(contrary?.teryt).toEqual([lub[0]!.teryt]);
    expect(contrary?.sentence).toContain('1. miejsce');
    // Ten sam ranking bez wyróżnionych powiatów: brak obu obserwacji.
    const flat = rankingInsights(oneYear(Object.fromEntries(pow.map((u) => [u.teryt, 200 - Number(u.teryt.slice(0, 2))]))), pow, { year: 2025, since: 2015 }, opts('avg-wage', { groupBy: 2 }));
    expect(flat.some((x) => x.kind === 'spread' || x.kind === 'contrary')).toBe(false);
  });
});

describe('W42-S13 sekcja na stronie rankingu', () => {
  const ctx: RankingContext = { units, paths, headings, indicators: [ind('population'), ind('avg-wage')], explanations: explanationsData.items, indexGminy: true };
  const spec = (id: string): RankingSpec => ({ indicatorId: id, level: 'woj', voivodeship: null, path: rankingPath(ind(id), 'woj') });

  it('sekcja „Co ciekawego” stoi nad tabelą i linkuje do stron miejsc', () => {
    const page = buildRankingPage(spec('population'), voivValues('population'), ctx);
    const insights = rankingInsights(voivValues('population'), woj, { year: 2025, since: 2015 }, opts('population'));
    const html = renderRankingPage(page, { css: [] }, insights, ctx);
    expect(html).toContain('Co ciekawego w tym rankingu');
    expect(html.indexOf('Co ciekawego')).toBeLessThan(html.indexOf('id="tabela"'));
    const section = html.slice(html.indexOf('Co ciekawego'), html.indexOf('id="tabela"'));
    expect(section).toContain(`href="${paths.pathByTeryt.get('14')}"`);
    expect(section).toContain(`href="${paths.pathByTeryt.get('24')}"`);
  });

  it('bez obserwacji nie ma sekcji; buildRankingSite liczy obserwacje osobno dla każdego wskaźnika', () => {
    const page = buildRankingPage(spec('avg-wage'), voivValues('avg-wage'), ctx);
    expect(renderRankingPage(page, { css: [] }, [], ctx)).not.toContain('Co ciekawego');
    const site = buildRankingSite({ population: voivValues('population'), 'avg-wage': voivValues('avg-wage') }, ctx, { css: [] });
    const html = (id: string) => site.find((p) => p.path === rankingPath(ind(id), 'woj'))!.html;
    expect(html('population')).toContain('Co ciekawego w tym rankingu');
    const pick = (h: string) => h.slice(h.indexOf('Co ciekawego'), h.indexOf('id="tabela"'));
    expect(pick(html('population'))).not.toEqual(pick(html('avg-wage')));
  });
});
