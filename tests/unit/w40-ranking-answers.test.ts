import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import explanationsData from '../fixtures/explanations.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import valuesSample from '../fixtures/start/values-sample.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { buildRankingPage, median, rankingPath, type RankingContext, type RankingSpec } from '../../src/core/seo/ranking-page';
import { rankingHeadings, renderRankingPage } from '../../src/core/seo/ranking-template';
import { showValue } from '../../src/core/seo/sentences';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// W40-S02: sekcja „Pytania i odpowiedzi” na stronie rankingu (docs/SEO.md D12), liczona wyłącznie z danych.
// Dane: nagrane wartości GUS dla 16 województw (start/values-sample.json, lata 2023–2025)
// i wycinek profilu woj. 12 (seo/profile-12.json, serie od 2002 r., więc z rokiem 2015).
const units = unitsData as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const ctx = (headings: ReadonlyMap<string, string> = rankingHeadings(units)): RankingContext => ({
  units,
  paths: buildUnitPaths(units),
  headings,
  indicators,
  explanations: explanationsData.items,
  indexGminy: true,
});
const ASSETS = { css: ['/assets/index-abc.css'] };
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
/** Kopia serii bez wartości z 2015 r. dla podanych jednostek. */
function without2015(v: IndicatorValues, teryts: string[]): IndicatorValues {
  const i = v.years.indexOf(2015);
  const values = Object.fromEntries(Object.entries(v.values).map(([t, s]) => [t, teryts.includes(t) ? s.map((x, j) => (j === i ? null : x)) : s]));
  return { ...v, values };
}

const ind = (id: string) => indicators.find((i) => i.id === id)!;
const spec = (id: string, level: RankingSpec['level'], voivodeship: string | null = null): RankingSpec => {
  const voiv = voivodeship ? units.find((u) => u.teryt === voivodeship) : undefined;
  return { indicatorId: id, level, voivodeship, path: rankingPath(ind(id), level, voiv) };
};

describe('W40-S02 pytania i odpowiedzi na stronie rankingu', () => {
  it('ranking województw: 3 odpowiedzi; 1. lider z tabeli z wartością i rokiem, 2. ostatni, 3. mediana z lead', () => {
    const page = buildRankingPage(spec('avg-wage', 'woj'), voivValues('avg-wage'), ctx());
    expect(page.total).toBe(16);
    expect(page.answers.length).toBeGreaterThanOrEqual(3);
    expect(page.answers.length).toBeLessThanOrEqual(4);
    const [most, least, mid] = page.answers;
    const first = page.top[0]!;
    const last = page.top.at(-1)!;
    expect(most!.q).toMatch(/^Które województwo w Polsce ma najwyższą wartość/);
    expect(most!.a).toContain(first.name);
    expect(most!.a).toContain(first.value);
    expect(most!.a).toContain(`(GUS, ${page.year})`);
    expect(least!.q).toMatch(/najniższą/);
    expect(least!.a).toContain(last.name);
    expect(least!.a).toContain(last.value);
    expect(least!.a).toContain(`(GUS, ${page.year})`);
    // Mediana ta sama co w zdaniu wstępnym.
    expect(mid!.q).toContain('mediana województw');
    const medLine = page.lead.find((l) => l.startsWith('Mediana wynosi'))!;
    const med = medLine.replace('Mediana wynosi ', '').replace(/\.$/, '');
    expect(mid!.a).toContain(med);
    expect(mid!.a).toContain(`(GUS, ${page.year})`);
    // Dane 2023–2025: bez roku 2015 nie ma pytania o zmianę.
    expect(page.answers).toHaveLength(3);
    expect(page.answers.some((x) => x.q.includes('2015'))).toBe(false);
  });

  it('kierunek według wartości, nie według „niżej lepiej”: przy stopie bezrobocia „najwyższa” to ostatni wiersz tabeli', () => {
    expect(ind('unemployment-rate').higherIsBetter).toBe(false);
    const page = buildRankingPage(spec('unemployment-rate', 'woj'), voivValues('unemployment-rate'), ctx());
    const [most, least] = page.answers;
    expect(most!.q).toContain('najwyższą');
    expect(most!.a).toContain(page.top.at(-1)!.name);
    expect(least!.a).toContain(page.top[0]!.name);
  });

  it('odpowiedź 4 (zmiana od 2015 r.): jest, gdy 2015 r. ma ≥ 90% jednostek; liczona w jednostce wskaźnika', () => {
    const id = 'income-per-capita';
    const v = profileValues(id);
    const page = buildRankingPage(spec(id, 'gmi', '12'), v, ctx());
    expect(page.total).toBe(5);
    expect(page.answers).toHaveLength(4);
    const change = page.answers[3]!;
    expect(change.q).toContain('od 2015 r.');
    // Oczekiwany zwycięzca liczony w teście niezależnie: największa różnica (ostatni rok − 2015).
    const i15 = v.years.indexOf(2015);
    const iy = v.years.indexOf(page.year!);
    const gmi = units.filter((u) => u.level === 'gmi' && u.teryt.startsWith('12') && typeof v.values[u.teryt]?.[iy] === 'number');
    const best = gmi
      .map((u) => ({ u, d: v.values[u.teryt]![iy]! - v.values[u.teryt]![i15]! }))
      .sort((a, b) => b.d - a.d)[0]!;
    expect(change.a).toContain(rankingHeadings(units).get(best.u.teryt)!);
    expect(change.a).toContain(`+${showValue(best.d, 'zł')}`);
    expect(change.a).toContain(`(GUS, ${page.year})`);
  });

  it('odpowiedź 4 dla wskaźnika w % (udział 65+): różnica w punktach procentowych', () => {
    const page = buildRankingPage(spec('share-65plus', 'gmi', '12'), profileValues('share-65plus'), ctx());
    expect(page.answers).toHaveLength(4);
    expect(page.answers[3]!.a).toMatch(/\+\d+,\d pkt proc\./);
  });

  it('odpowiedź 4 znika, gdy 2015 r. ma mniej niż 90% jednostek (1 z 5 gmin bez danych = 80%)', () => {
    const id = 'income-per-capita';
    const page = buildRankingPage(spec(id, 'gmi', '12'), without2015(profileValues(id), ['1219053']), ctx());
    expect(page.total).toBe(5);
    expect(page.answers).toHaveLength(3);
    expect(page.answers.some((x) => x.q.includes('2015'))).toBe(false);
  });

  it('HTML: sekcja <section id="pytania"> po tabeli, pytania w <h3>, odpowiedzi w <p>, bez FAQPage; < i & zakodowane', () => {
    const headings = new Map(rankingHeadings(units));
    const page0 = buildRankingPage(spec('avg-wage', 'woj'), voivValues('avg-wage'), ctx());
    const leader = units.find((u) => headings.get(u.teryt) === page0.top[0]!.name)!;
    headings.set(leader.teryt, 'Województwo <b>A & B</b>');
    const page = buildRankingPage(spec('avg-wage', 'woj'), voivValues('avg-wage'), ctx(headings));
    const html = renderRankingPage(page, ASSETS);
    const section = html.slice(html.indexOf('<section id="pytania"'));
    expect(html).toContain('<section id="pytania"');
    expect(html.indexOf('<section id="pytania"')).toBeGreaterThan(html.indexOf('id="tabela"'));
    expect(section).toMatch(/<h2[^>]*>Pytania i odpowiedzi<\/h2>/);
    expect(section.match(/<h3[^>]*>/g)).toHaveLength(page.answers.length);
    expect(section).toContain('Województwo &lt;b&gt;A &amp; B&lt;/b&gt;');
    expect(html).not.toContain('<b>A & B</b>');
    expect(html).not.toContain('FAQPage');
  });

  it('ranking bez danych dla poziomu („GUS nie podaje…”) nie ma odpowiedzi ani sekcji', () => {
    const empty: IndicatorValues = { indicatorId: 'avg-wage', years: [2024, 2025], values: {}, fetchedAt: FETCHED };
    const page = buildRankingPage(spec('avg-wage', 'gmi'), empty, ctx());
    expect(page.lead[0]).toMatch(/^GUS nie podaje/);
    expect(page.answers).toEqual([]);
    expect(renderRankingPage(page, ASSETS)).not.toContain('id="pytania"');
  });

  it('mediana w odpowiedzi to funkcja median z tych samych wartości', () => {
    const v = voivValues('density');
    const page = buildRankingPage(spec('density', 'woj'), v, ctx());
    const iy = v.years.indexOf(page.year!);
    const vals = Object.values(v.values).map((s) => s[iy]).filter((x): x is number => typeof x === 'number').sort((a, b) => a - b);
    expect(page.answers[2]!.a).toContain(showValue(median(vals)!, ind('density').unit));
  });
});
