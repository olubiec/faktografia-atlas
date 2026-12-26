import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import { pngRenderer, woffToSfnt } from '../../scripts/seo/ranking-images.mjs';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { renderPlacesPage } from '../../src/core/seo/places-page';
import { everydayFacts, popularFirst } from '../../src/core/seo/place-lead';
import { renderUnitPage } from '../../src/core/seo/page-template';
import { imageTitle, IMAGE_FONT, rankingImageSrc, rankingImageSvg } from '../../src/core/seo/ranking-og';
import { buildRankingPage, rankingPath, type RankingContext } from '../../src/core/seo/ranking-page';
import { rankingAnswerLead } from '../../src/core/seo/ranking-questions';
import { rankingHeadings, renderRankingPage } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { injectStartShell, renderStartShell } from '../../src/core/seo/start-shell';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// Pakiet 2 (docs/SEO.md D21): góra stron miejsc i rankingów, wygląd na telefonie, obrazki. Bez sieci.
const units = unitsData as SlugUnit[];
const paths = buildUnitPaths(units);
const profile = profileData as unknown as PageProfile;
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const ASSETS = { css: ['/assets/index.css'] };
const page = (teryt: string) => buildUnitPage(units.find((u) => u.teryt === teryt)!, profile, { units, paths, indicators, highlights: { shard, names: new Map(units.map((u) => [u.teryt, u.name])) } });

describe('1. Wstęp strony miejsca', () => {
  it('powiat: ludność, potem pensja i bezrobocie z miejscem w kraju', () => {
    const { lead } = page('1206');
    const wage = profile.units['1206']!.find((i) => i.indicatorId === 'avg-wage')!;
    expect(lead[0]).toMatch(/mieszka/);
    expect(lead[1]).toMatch(/^Średnia pensja: [\d\s]+zł brutto \(\d{4}\)/u);
    expect(lead[1]).toContain(`${wage.rankNational}. miejsce na ${wage.totalNational} powiatów, licząc od najwyższej`);
    expect(lead[2]).toMatch(/^Bezrobocie: [\d,]+\s%.*licząc od najniższego\.$/u);
  });

  it('gmina nie dostaje pensji ani bezrobocia swojego powiatu', () => {
    expect(page('1219053').lead.join(' ')).not.toMatch(/Średnia pensja|Bezrobocie:/);
    const own = { indicatorId: 'avg-wage', value: 8000, year: 2025, rankNational: 1, totalNational: 380 };
    const other = { indicatorId: 'unemployment-rate', value: 5, year: 2025 };
    expect(everydayFacts('pow', [own, other])).toHaveLength(2);
    expect(everydayFacts('pow', [{ ...own, fromParent: '12' }, other])).toEqual([]);
  });

  it('karty: znane wskaźniki, codzienne tematy, na końcu ciekawostki; żadna nie znika', () => {
    const card = (indicatorId: string | null, theme: string | null) => ({ indicatorId, theme });
    const [bus, deaths, wage, area] = [card('b32555', 'transport'), card('b450541', 'ludnosc'), card('avg-wage', 'pieniadze'), card('b60572', 'mieszkania')];
    expect(popularFirst([bus, deaths, wage, area])).toEqual([wage, area, deaths, bus]);
    expect(page('1206').highlights!.cards).toHaveLength(shard.u['1206']!.length);
  });
});

const unemployment = indicators.find((i) => i.id === 'unemployment-rate')!;
const values = JSON.parse(readFileSync('public/data/values/unemployment-rate.json', 'utf8')) as IndicatorValues;
const ctx: RankingContext = { units, paths, headings: rankingHeadings(units), indicators: indicators as RankingContext['indicators'][number][], explanations: [], indexGminy: false };
const ranking = buildRankingPage({ indicatorId: 'unemployment-rate', level: 'pow', voivodeship: null, path: rankingPath(unemployment, 'pow') }, values, ctx);

describe('2. Ranking: odpowiedź na początku, filtr nad tabelą', () => {
  it('pierwsze zdanie podaje najwyższe i najniższe bezrobocie z tabeli', () => {
    const [low, high] = [ranking.top[0]!, ranking.top.at(-1)!];
    expect(ranking.lead[0]).toBe(`Najwyższe bezrobocie w Polsce ma ${high.name} (${high.value}), a najniższe bezrobocie – ${low.name} (${low.value}). Dane GUS za ${ranking.year} r.`);
    expect(rankingAnswerLead('nie-ma', 'w Polsce', high, low, 2025)).toBeNull();
  });

  it('filtr tylko przy rankingu powiatów, ukryty bez JavaScriptu, z 16 województwami z listy jednostek', () => {
    const html = renderRankingPage(ranking, ASSETS, [], ctx);
    expect(html).toContain('<form id="filtr" hidden');
    expect(html.match(/<option value="\d{2}"/g)).toHaveLength(units.filter((u) => u.level === 'woj').length);
    expect(html.match(/<tr data-w="\d{2}"/g)).toHaveLength(ranking.top.length);
    const woj = buildRankingPage({ ...ranking.spec, level: 'woj', path: rankingPath(unemployment, 'woj') }, values, ctx);
    expect(renderRankingPage(woj, ASSETS, [], ctx)).not.toContain('id="filtr"');
  });

  it('skrypt filtra: województwo i nazwa bez polskich znaków', () => {
    const rows = [['04', 'Łódź'], ['04', 'Powiat żniński'], ['12', 'Kraków']].map(([w, name]) => ({ hidden: false, cells: [{}, { textContent: name }], getAttribute: () => w }));
    const on: Record<string, (e?: unknown) => void> = {};
    const status = { textContent: '' };
    const form = { hidden: true, elements: { woj: { value: '' }, nazwa: { value: '' } }, querySelector: () => status, addEventListener: (type: string, fn: () => void) => { on[type] = fn; } };
    runInNewContext(readFileSync('public/ranking-filter.js', 'utf8'), { document: { getElementById: () => form, querySelectorAll: () => rows } });
    expect(form.hidden).toBe(false);
    form.elements.woj.value = '04';
    on.input!();
    expect(rows.map((r) => r.hidden)).toEqual([false, false, true]);
    form.elements.nazwa.value = 'ZNIN';
    on.input!();
    expect(rows.map((r) => r.hidden)).toEqual([true, false, true]);
    expect(status.textContent).toContain('Pokazuję 1 z 3');
  });
});

describe('3. Obrazek rankingu', () => {
  const input = { features: [], values: ranking.mapValues, title: ranking.h1, unit: ranking.unit, year: ranking.year };

  it('tytuł łamie się na linie bez „– ranking GUS”; znaki specjalne są escapowane', () => {
    expect(imageTitle('Bezrobocie w powiatach 2025 – ranking GUS')).toEqual(['Bezrobocie w', 'powiatach 2025']);
    expect(rankingImageSvg({ ...input, title: 'A <b> & c' })).toContain('A &lt;b&gt; &amp; c');
  });

  it('PNG 1200×630 z polskimi znakami powstaje z pakietów, które już mamy', async () => {
    const toPng = await pngRenderer(IMAGE_FONT);
    expect(toPng).not.toBeNull();
    const png = toPng!(rankingImageSvg(input));
    expect(png.toString('latin1', 1, 4)).toBe('PNG');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    // Krój naprawdę się wczytał: ten sam obrazek z innym tytułem ma inne piksele.
    expect(toPng!(rankingImageSvg({ ...input, title: 'Żółć' })).equals(png)).toBe(false);
    expect(() => woffToSfnt(Buffer.from('to nie jest krój'))).toThrow('WOFF');
  });

  it('og:image rankingu wskazuje jego obrazek, a bez obrazka wspólny', () => {
    const src = rankingImageSrc(ranking.path);
    expect(renderRankingPage({ ...ranking, image: src }, ASSETS)).toContain(`<meta property="og:image" content="https://faktografia.eu${src}">`);
    expect(renderRankingPage(ranking, ASSETS)).toContain('content="https://faktografia.eu/og/faktografia.png"');
  });
});

describe('4. Ramka stron', () => {
  it('nagłówek miejsca ma ten sam rozmiar co przed zmianami (styl serwisu zostaje)', () => {
    expect(renderUnitPage({ ...page('1206'), level: 'pow', centroid: null }, ASSETS)).toMatch(/<h1 class="mt-6 text-3xl md:text-4xl/);
  });

  it('/miejsca ma wspólne menu, obrazek i datę danych', () => {
    const html = renderPlacesPage([{ teryt: '12', name: 'Województwo <x>', path: '/wojewodztwo/x', children: [] }], '2026-12-20T00:00:00Z', ASSETS, '<p>dodatek</p>');
    for (const part of ['aria-label="Menu główne"', 'property="og:image"', '20 grudnia 2026', 'Województwo &lt;x&gt;', '<p>dodatek</p>']) expect(html).toContain(part);
  });

  it('strona główna: nazwa serwisu i organizacja w surowym HTML, wewnątrz powłoki zdejmowanej przez aplikację', () => {
    const shell = renderStartShell();
    const ld = JSON.parse(shell.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]!) as { '@type': string }[];
    expect(ld.map((x) => x['@type'])).toEqual(['WebSite', 'Organization']);
    expect(injectStartShell('<head></head><div id="root"></div>').match(/application\/ld\+json/g)).toHaveLength(1);
  });
});
