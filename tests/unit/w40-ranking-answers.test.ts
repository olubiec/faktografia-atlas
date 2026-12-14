import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import unitsData from '../fixtures/seo/units.json';
import valuesSample from '../fixtures/start/values-sample.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { buildRankingPage, median, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingHeadings, renderRankingPage } from '../../src/core/seo/ranking-template';
import { showValue } from '../../src/core/seo/sentences';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W40-S02: sekcja „Pytania i odpowiedzi” na stronie rankingu (docs/SEO.md D11, D12).
// Dane: nagrane wartości GUS dla 16 województw (start/values-sample.json, lata 2023–2025).
const units = unitsData as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const ctx = (extra: Partial<RankingContext> = {}): RankingContext => ({
  units,
  paths: buildUnitPaths(units),
  headings: rankingHeadings(units),
  indicators,
  explanations: explanationsData.items,
  indexGminy: true,
  ...extra,
});
const ASSETS = { css: ['/assets/index-abc.css'] };
const FETCHED = '2026-11-17T10:00:00.000Z';
const sample = valuesSample.values as unknown as Record<string, Omit<IndicatorValues, 'fetchedAt'>>;
const voivValues = (id: string): IndicatorValues => ({ ...sample[id]!, fetchedAt: FETCHED });
const ind = (id: string) => indicators.find((i) => i.id === id)!;
const spec = (id: string, level: RankingSpec['level']): RankingSpec => ({ indicatorId: id, level, voivodeship: null, path: rankingPath(ind(id), level) });

/** Nagrane wartości z dopisanym rokiem 2015 dla `withOld` pierwszych województw (wartość 2015 = ostatnia − przesunięcie). */
function with2015(id: string, withOld: number): { values: IndicatorValues; shift: Map<string, number> } {
  const base = voivValues(id);
  const shift = new Map<string, number>();
  const values: Record<string, (number | null)[]> = {};
  Object.entries(base.values).forEach(([teryt, series], i) => {
    const last = series.at(-1) as number;
    const delta = (i + 1) * 0.5;
    if (i < withOld) shift.set(teryt, delta);
    values[teryt] = [i < withOld ? last - delta : null, ...series];
  });
  return { values: { ...base, years: [2015, ...base.years], values }, shift };
}

describe('W40-S02 pytania i odpowiedzi w rankingu', () => {
  it('ranking województw: 3 odpowiedzi; 1. lider z tabeli z wartością i rokiem, 2. ostatni, 3. mediana z leadu', () => {
    const page = buildRankingPage(spec('avg-wage', 'woj'), voivValues('avg-wage'), ctx());
    expect(page.total).toBe(16);
    expect(page.answers.length).toBeGreaterThanOrEqual(3);
    expect(page.answers.length).toBeLessThanOrEqual(4);
    const [most, least, mid] = page.answers;
    const first = page.top[0]!;
    const last = page.top.at(-1)!;
    expect(most!.q).toMatch(/^Które województwo .*najwyższą/);
    expect(most!.a).toContain(first.name);
    expect(most!.a).toContain(first.value);
    expect(most!.a).toContain(`(GUS, ${page.year})`);
    expect(least!.q).toContain('najniższą');
    expect(least!.a).toContain(last.name);
    expect(least!.a).toContain(last.value);
    expect(least!.a).toContain(`(GUS, ${page.year})`);
    // Mediana ta sama co w leadzie.
    const values = Object.values(voivValues('avg-wage').values).map((s) => s.at(-1) as number).sort((a, b) => a - b);
    const med = showValue(median(values)!, ind('avg-wage').unit);
    expect(page.lead.join(' ')).toContain(med);
    expect(mid!.q).toContain('mediana województw');
    expect(mid!.a).toContain(med);
    expect(mid!.a).toContain(`(GUS, ${page.year})`);
    // Bez danych z 2015 r. nie ma pytania o zmianę.
    expect(page.answers).toHaveLength(3);
    expect(page.answers.some((x) => x.q.includes('2015'))).toBe(false);
  });

  it('„niżej lepiej” (stopa bezrobocia): najwyższa wartość to ostatni wiersz tabeli, najniższa – pierwszy', () => {
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), voivValues('unemployment-rate'), ctx());
    expect(page.answers[0]!.a).toContain(page.top.at(-1)!.name);
    expect(page.answers[1]!.a).toContain(page.top[0]!.name);
  });

  it('odpowiedź 4: z danymi z 2015 r. dla wszystkich jednostek – jednostka z największą zmianą (pkt proc.)', () => {
    const { values, shift } = with2015('unemployment-rate', 16);
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), values, ctx());
    expect(page.answers).toHaveLength(4);
    const change = page.answers[3]!;
    expect(change.q).toContain('od 2015 r.');
    const [bestTeryt] = [...shift.entries()].sort((a, b) => b[1] - a[1])[0]!;
    expect(change.a).toContain(rankingHeadings(units).get(bestTeryt)!);
    expect(change.a).toMatch(/8(,0)? pkt proc\./);
    expect(change.a).toContain(`(GUS, ${page.year})`);
  });

  it('odpowiedź 4 nie pojawia się, gdy 2015 r. ma mniej niż 90% jednostek (14 z 16)', () => {
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), with2015('unemployment-rate', 14).values, ctx());
    expect(page.answers).toHaveLength(3);
    expect(page.answers.some((x) => x.q.includes('2015'))).toBe(false);
    // 15 z 16 (≥ 90%) – jest.
    expect(buildRankingPage(spec('unemployment-rate', 'woj'), with2015('unemployment-rate', 15).values, ctx()).answers).toHaveLength(4);
  });

  it('HTML: sekcja „pytania” po tabeli, h3 + p, bez FAQPage, znaki < i & w nazwach zakodowane', () => {
    const v = voivValues('avg-wage');
    const leader = buildRankingPage(spec('avg-wage', 'woj'), v, ctx()).top[0]!;
    const teryt = units.find((u) => u.level === 'woj' && rankingHeadings(units).get(u.teryt) === leader.name)!.teryt;
    const headings = new Map(rankingHeadings(units)).set(teryt, 'Test <b> & Co');
    const page = buildRankingPage(spec('avg-wage', 'woj'), v, ctx({ headings }));
    const html = renderRankingPage(page, ASSETS);
    expect(html).toContain('<section id="pytania"');
    expect(html).toContain('Pytania i odpowiedzi</h2>');
    expect(html.indexOf('id="pytania"')).toBeGreaterThan(html.indexOf('id="tabela"'));
    const section = html.slice(html.indexOf('<section id="pytania"'), html.indexOf('</section>', html.indexOf('<section id="pytania"')));
    expect(section.match(/<h3/g)).toHaveLength(page.answers.length);
    expect(section.match(/<p/g)).toHaveLength(page.answers.length);
    expect(section).toContain('Test &lt;b&gt; &amp; Co');
    expect(section).not.toContain('<b>');
    expect(html).not.toContain('FAQPage');
  });

  it('ranking bez danych („GUS nie podaje…”) nie ma odpowiedzi ani sekcji', () => {
    const empty: IndicatorValues = { indicatorId: 'avg-wage', years: [2025], values: {}, fetchedAt: FETCHED };
    const page = buildRankingPage(spec('avg-wage', 'gmi'), empty, ctx());
    expect(page.answers).toEqual([]);
    const html = renderRankingPage(page, ASSETS);
    expect(html).toContain('GUS nie podaje');
    expect(html).not.toContain('id="pytania"');
    expect(html).not.toContain('Pytania i odpowiedzi');
  });
});
