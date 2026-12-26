import { readFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { describe, expect, it } from 'vitest';
import { pngRenderer, withFontRuns } from '../../scripts/seo/ranking-images.mjs';
import indicatorsData from '../../config/indicators.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { auditPages, readPage } from '../../src/core/seo/audit';
import { embedCode, MAPS_PATH } from '../../src/core/seo/downloads';
import { gminyNote, type IndexState } from '../../src/core/seo/index-state';
import { buildMonthlyPage } from '../../src/core/seo/monthly-page';
import { buildRankingPage, type RankingContext } from '../../src/core/seo/ranking-page';
import { buildRankingSite, rankingHeadings, type RankingGeo } from '../../src/core/seo/ranking-template';
import { isIndexed } from '../../src/core/seo/sitemap';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// Pobieranie map i tabel oraz próg dla gmin (docs/SEO.md D16, D25, D10).
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const units = read('public/data/units.json') as SlugUnit[];
const paths = buildUnitPaths(units);
const headings = rankingHeadings(units);
const income = read('public/data/values/income-per-capita.json') as IndicatorValues;
const topo = read('public/geo/admin.topo.json');
const geo = Object.fromEntries(['woj', 'pow', 'gmi'].map((l) => [l, (feature(topo, topo.objects[l]) as unknown as { features: unknown[] }).features])) as RankingGeo;
const ctx: RankingContext = { units, paths, headings, indicators: (indicatorsData as RankingContext['indicators'][number][]).filter((i) => i.id === 'income-per-capita'), explanations: [], indexGminy: false, images: true };
const site = buildRankingSite({ 'income-per-capita': income }, ctx, { css: [] }, geo);
const page = (end: string) => site.find((p) => p.path.endsWith(end))!;
const lines = (csv: string) => csv.replace('\uFEFF', '').trim().split('\r\n').map((l) => l.split(';'));

describe('1. Tabela CSV', () => {
  it('ranking gmin ma wszystkie gminy z danymi, choć strona pokazuje tylko 100 pierwszych i 100 ostatnich', () => {
    const at = income.years.length - 1;
    const withData = units.filter((u) => u.level === 'gmi' && typeof income.values[u.teryt]?.[at] === 'number').length;
    expect(withData).toBeGreaterThan(2000);
    expect(lines(page('/gminy').csv!)).toHaveLength(withData + 1);
  });

  it('kolumny: miejsce, TERYT, nazwa, województwo i lata od 2015; ostatnia wartość zgadza się z danymi', () => {
    const [head, first] = lines(page('/powiaty').csv!);
    expect(head!.slice(0, 5)).toEqual([`Miejsce (${income.years.at(-1)})`, 'TERYT', 'Powiat lub miasto', 'Województwo', '2015']);
    const teryt = first![1]!;
    expect(first![head!.indexOf(String(income.years.at(-1)))]).toBe(String(income.values[teryt]!.at(-1)).replace('.', ','));
    expect(first![3]).toBe(units.find((u) => u.teryt === teryt.slice(0, 2))!.name);
    expect(first!.at(-1)).toBe('GUS, Bank Danych Lokalnych, opracowanie faktografia.eu (CC BY 4.0)');
  });

  it('ranking gmin w województwie ma tylko jego gminy; województwa nie powtarzają kolumny z województwem', () => {
    expect(lines(page('/gminy/opolskie').csv!).slice(1).every((r) => r[1]!.startsWith('16'))).toBe(true);
    expect(lines(page('/wojewodztwa').csv!)[0]!.filter((c) => c === 'Województwo')).toHaveLength(1);
  });

  it('bezrobocie miesięczne: miesiące zamiast lat i link do tabeli na stronie', () => {
    const pow = units.filter((u) => u.level === 'pow').slice(0, 3);
    const file = { unit: '%', periods: ['2026-10', '2026-11'], values: Object.fromEntries(pow.map((u, i) => [u.teryt, [5 + i, 6 + i]])), fetchedAt: '2026-12-24T00:00:00Z' };
    const p = buildMonthlyPage(file, 'pow', { units, paths, headings, yearly: { woj: '/a', pow: '/b' } }, { css: [] })!;
    expect(lines(p.csv)[0]!.slice(3, 6)).toEqual(['Województwo', '2026-10', '2026-11']);
    expect(p.html).toContain('href="/bezrobocie/powiaty/dane.csv" download=');
  });
});

describe('2. Sekcja na stronie i strona z mapami', () => {
  it('mapa PNG tylko tam, gdzie powstaje plik; ranking gmin w Polsce ma samą tabelę', () => {
    expect(page('/powiaty').html).toContain('/powiaty/mapa.png" download=');
    expect(page('/powiaty').imageSvg).toBeTruthy();
    expect(page('/gminy/opolskie').imageSvg).toBeUndefined();
    expect(page('/gminy/opolskie').html).not.toContain('mapa.png');
    expect(page('/gminy').html).toContain('dane.csv" download=');
    expect(page('/gminy').html).not.toContain('mapa.svg');
  });

  it('kod do osadzenia: obrazek z pełnym adresem i linkiem do rankingu, a nazwa nie tworzy znaczników', () => {
    const code = embedCode({ path: '/ranking/x/powiaty', title: '"><script>', period: '2025', map: 'png' });
    expect(code).toContain('<a href="https://faktografia.eu/ranking/x/powiaty"><img src="https://faktografia.eu/ranking/x/powiaty/mapa.png"');
    expect(code).not.toContain('<script>');
    expect(page('/powiaty').html).toContain('&lt;a href=');
  });

  it('Dataset podaje Google adres tabeli', () => {
    expect(page('/powiaty').html).toContain('"distribution":[{"@type":"DataDownload","encodingFormat":"text/csv","contentUrl":"https://faktografia.eu/ranking/');
  });

  it('strona z mapami ma obie mapy wskaźnika, jest w indeksie i linkuje do niej spis rankingów', () => {
    const maps = site.find((p) => p.path === MAPS_PATH)!;
    expect(maps.indexable).toBe(true);
    for (const level of ['wojewodztwa', 'powiaty']) expect(maps.html).toMatch(new RegExp(`/${level}/mapa\\.png" download=`));
    expect(maps.html).not.toContain('/gminy');
    expect(page('/ranking').html).toContain(`href="${MAPS_PATH}"`);
  });

  it('audyt nie bierze pliku do pobrania za martwy link, ale zwykły zły link nadal łapie', () => {
    const codes = (link: string) => auditPages([readPage('/x', link)], []).map((i) => i.code);
    expect(codes('<a href="/x/dane.csv" download="a.csv">')).not.toContain('dead-link');
    expect(codes('<a href="/x/nie-ma" class="download">')).toContain('dead-link');
  });
});

describe('3. Próg dla gmin (D10)', () => {
  const gate = { indexGminy: { minPopulation: 10_000, minHighlights: 6 } };
  const gmina = (population: number | null, highlights: number) => isIndexed({ level: 'gmi', indexable: true, population, highlights }, gate);

  it('próg wpuszcza tylko większe gminy z dość wyróżnikami, a powiatów nie dotyczy', () => {
    expect([gmina(10_001, 6), gmina(10_000, 6), gmina(50_000, 5), gmina(null, 9)]).toEqual([true, false, false, false]);
    expect(isIndexed({ level: 'pow', indexable: true }, gate)).toBe(true);
    expect(isIndexed({ level: 'gmi', indexable: false, population: 50_000, highlights: 9 }, gate)).toBe(false);
  });

  it('przy progu do Google wchodzi ranking gmin w Polsce, a rankingi w województwach nie', () => {
    const at = (voivodeship: string | null) => buildRankingPage({ indicatorId: 'income-per-capita', level: 'gmi', voivodeship, path: '/r' }, income, { ...ctx, ...gate }).indexable;
    expect([at(null), at('16')]).toEqual([true, false]);
  });

  const urls = Array.from({ length: 10 }, (_, i) => `https://faktografia.eu/${i % 2 ? 'miasto' : 'powiat'}/x${i}`);
  const states = (checked: number, indexed: number) => new Map<string, IndexState>(urls.slice(0, checked).map((u, i) => [u, { indexed: i < indexed, crawled: '' }]));

  it('robot mówi „można włączyć” dopiero przy 80% stron i sprawdzeniu większości', () => {
    expect(gminyNote(states(10, 8), urls)).toContain('Można włączyć');
    expect(gminyNote(states(10, 7), urls)).toContain('Gminy czekają');
    expect(gminyNote(states(5, 5), urls)).toContain('Gminy czekają');
  });

  it('bez danych z Google i po wpuszczeniu gmin zdania nie ma', () => {
    expect(gminyNote(new Map(), urls)).toBe('');
    expect(gminyNote(states(10, 10), [...urls, 'https://faktografia.eu/gmina/x'])).toBe('');
  });
});

describe('4. Polskie litery w obrazkach PNG', () => {
  const svg = (word: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="60"><g font-weight="800"><text x="5" y="40" font-size="32">${word}</text></g></svg>`;

  it('każda litera ma własny kształt (brakująca wychodziła jako ten sam pusty kwadrat), a napis nie znika', async () => {
    const toPng = (await pngRenderer())!;
    const shapes = [...'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ'].map((c) => toPng(svg(c)).toString('base64'));
    expect(new Set([...shapes, toPng(svg('')).toString('base64')]).size).toBe(19);
    expect(toPng(svg('Źródło')).equals(toPng(svg('')))).toBe(false);
  });

  it('kawałki napisu stoją jeden za drugim, a pozycja liczy encję jako jeden znak', () => {
    const out = withFontRuns(svg('a&amp;ł'), () => 0.5);
    expect([...out.matchAll(/ x="([\d.]+)"/g)].map((m) => m[1])).toEqual(['5.00', '37.00']);
    expect(out).toContain('a&amp;</text>');
  });
});
