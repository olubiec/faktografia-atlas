import { describe, expect, it, vi } from 'vitest';
import indicators from '../../config/indicators.json';
import seo from '../../config/seo.json';
import { fetchIndicatorValues, fetchList } from '../../scripts/data/fetch-values.mjs';
import { readFileSync } from 'node:fs';
import unitsData from '../fixtures/seo/units.json';
import type { Indicator, IndicatorValues } from '../../src/core/profile/profile';
import { auditIndicators } from '../../src/core/indicators/reachability';
import type { LibraryRanking } from '../../src/core/seo/library-ranking';
import { buildRankingPage, rankingPath, type RankingContext, type RankingPage } from '../../src/core/seo/ranking-page';
import { rankingHeadings, rankingSpecs } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

const num = (v: string) => Number(v.replace(/[^\d,−-]/g, '').replace(',', '.').replace('−', '-'));

// W41-S11 etap 1: zmienna z biblioteki (BDL 60572) na liście robota danych (D13), bez mapy i profilu.
// Bez sieci: odpowiedzi BDL podaje zmyślony fetchFn; sprawdzamy tylko, o co robot pyta.

describe('W41-S11 config/seo.json – lista libraryRankings', () => {
  it('pierwszy wpis b60572 (dalsze: w45-package3): zmienna 60572, poziomy woj i pow (minLevel pow), temat i lider do tytułu', () => {
    expect(seo.indexGminy).toEqual({ minPopulation: 10_000, minHighlights: 6 }); // D26: pierwsza partia gmin
    const entry = seo.libraryRankings[0]!;
    expect(entry).toMatchObject({ id: 'b60572', bdlVarId: 60572, unit: 'm²', minLevel: 'pow', topic: 'Powierzchnia mieszkania', leader: 'Największe mieszkania' });
    expect(entry.seeAlso).toEqual(['dwelling-area-per-person']);
  });

  it('zmienna nie trafia do config/indicators.json (mapa i profil bez zmian), a ranking „na osobę” istnieje', () => {
    expect(indicators.some((i) => i.id === 'b60572' || i.bdlVarId === 60572)).toBe(false);
    expect(indicators.some((i) => i.id === 'dwelling-area-per-person')).toBe(true);
  });
});

describe('W41-S11 fetchList – co pobiera robot', () => {
  it('bez --only: wszystkie wskaźniki z indicators.json i zmienne z biblioteki (bez powtórzeń)', () => {
    const list = fetchList(indicators, seo, null);
    expect(list.map((i) => i.id)).toEqual([...indicators.map((i) => i.id), ...seo.libraryRankings.map((l) => l.id)]);
  });

  it('--only=b60572 zostawia tylko zmienną z biblioteki; --only=population tylko wskaźnik główny', () => {
    expect(fetchList(indicators, seo, new Set(['b60572'])).map((i) => i.id)).toEqual(['b60572']);
    expect(fetchList(indicators, seo, new Set(['population'])).map((i) => i.id)).toEqual(['population']);
  });

  it('brak klucza libraryRankings = sama lista z indicators.json; id już obecne nie dubluje się', () => {
    expect(fetchList(indicators, { indexGminy: false }, null)).toHaveLength(indicators.length);
    const dup = { libraryRankings: [{ ...seo.libraryRankings[0]!, id: 'population' }] };
    expect(fetchList(indicators, dup, null)).toHaveLength(indicators.length);
  });

  it('dla b60572 robot pyta BDL tylko o województwa (poziom 2) i powiaty (poziom 5), o zmienną 60572', async () => {
    const urls: string[] = [];
    const fetchFn = vi.fn<(url: string) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>>(async (url) => {
      urls.push(url);
      return { ok: true, status: 200, json: async () => ({ results: [] }) };
    });
    const entry = fetchList(indicators, seo, new Set(['b60572']))[0]!;
    const result = await fetchIndicatorValues(entry, [], 'KLUCZ_TESTOWY', { fetchFn, sleepFn: async () => {}, intervalMs: 0 });
    expect(result.indicatorId).toBe('b60572');
    expect(urls).toHaveLength(2);
    expect(urls.every((u) => u.includes('/60572'))).toBe(true);
    expect(urls.map((u) => new URL(u).searchParams.get('unit-level'))).toEqual(['2', '5']);
  });
});

// Etap 2: strony rankingu b60572 (województwa i powiaty). Wartości: plik pobrany przez robota (public/data/values/b60572.json).
const units = unitsData as SlugUnit[];
const library = seo.libraryRankings as LibraryRanking[];
const lib = library[0]!;
const libValues = JSON.parse(readFileSync('public/data/values/b60572.json', 'utf8')) as IndicatorValues;
const perPerson = JSON.parse(readFileSync('public/data/values/dwelling-area-per-person.json', 'utf8')) as IndicatorValues;
const rankingCtx = (withLibrary = true): RankingContext => ({
  units,
  paths: buildUnitPaths(units),
  headings: rankingHeadings(units),
  indicators: indicators as RankingContext['indicators'][number][],
  explanations: [],
  indexGminy: false,
  ...(withLibrary ? { library } : {}),
});
const libSpec = (level: 'woj' | 'pow') => ({ indicatorId: 'b60572', level, voivodeship: null, path: rankingPath(lib, level) });

describe('W41-S11 strony rankingu b60572', () => {
  it('spis rankingów: tylko województwa i powiaty, bez rankingu gmin', () => {
    const own = rankingSpecs(rankingCtx().indicators, units, library).filter((s) => s.indicatorId === 'b60572');
    expect(own.map((s) => s.level)).toEqual(['woj', 'pow']);
    expect(own.every((s) => s.voivodeship === null)).toBe(true);
  });

  it('tytuł i H1: „Powierzchnia mieszkania w województwach <rok> – ranking GUS” (powiaty: „w powiatach”), ≤ 65 znaków', () => {
    const woj = buildRankingPage(libSpec('woj'), libValues, rankingCtx());
    const pow = buildRankingPage(libSpec('pow'), libValues, rankingCtx());
    expect(woj.title).toBe(`Powierzchnia mieszkania w województwach ${woj.year} – ranking GUS`);
    expect(pow.title).toBe(`Powierzchnia mieszkania w powiatach ${pow.year} – ranking GUS`);
    expect(woj.h1).toBe(woj.title);
    for (const p of [woj, pow]) expect(p.title.length).toBeLessThanOrEqual(65);
    expect(woj.year).toBe(libValues.years.at(-1));
  });

  it('opis i pierwsze zdanie strony zaczynają się od lidera z wartością w m², rokiem i GUS; opis 70–160 znaków', () => {
    for (const level of ['woj', 'pow'] as const) {
      const page = buildRankingPage(libSpec(level), libValues, rankingCtx());
      const leader = page.top[0]!;
      expect(leader.value).toMatch(/\d\s?m²$/u);
      expect(page.description.startsWith(`Największe mieszkania: ${leader.name} – ${leader.value} (GUS, ${page.year})`)).toBe(true);
      expect(page.lead[0]).toBe(`Największe mieszkania: ${leader.name} – ${leader.value} (GUS, ${page.year}).`);
      expect(page.description.length).toBeGreaterThanOrEqual(70);
      expect(page.description.length).toBeLessThanOrEqual(160);
      // Lider = największa wartość w roku strony.
      const i = libValues.years.indexOf(page.year!);
      const max = Math.max(...units.filter((u) => u.level === level).map((u) => libValues.values[u.teryt]?.[i] ?? -Infinity));
      expect(num(leader.value)).toBe(max);
    }
  });

  it('„Zobacz też”: b60572 ↔ ranking „na osobę” na tym samym poziomie; „Ten sam wskaźnik” bez gmin', () => {
    const perPersonInd = indicators.find((i) => i.id === 'dwelling-area-per-person')!;
    for (const level of ['woj', 'pow'] as const) {
      const own = buildRankingPage(libSpec(level), libValues, rankingCtx());
      const other = buildRankingPage({ indicatorId: perPersonInd.id, level, voivodeship: null, path: rankingPath(perPersonInd, level) }, perPerson, rankingCtx());
      const see = (p: RankingPage) => p.related.find((r) => r.id === 'zobacz-tez')?.links.map((l) => l.path) ?? [];
      expect(see(own)).toEqual([rankingPath(perPersonInd, level)]);
      expect(see(other)).toEqual([rankingPath(lib, level)]);
      const same = own.related.find((r) => r.id === 'ten-sam')!.links.map((l) => l.path);
      expect(same).toEqual([rankingPath(lib, level === 'woj' ? 'pow' : 'woj')]);
      expect(same.some((p) => p.includes('/gminy'))).toBe(false);
    }
  });

  it('bez pliku wartości (brak w library) nie ma stron b60572 ani linków „Zobacz też” do nich', () => {
    const perPersonInd = indicators.find((i) => i.id === 'dwelling-area-per-person')!;
    const ctx = rankingCtx(false);
    expect(rankingSpecs(ctx.indicators, units, ctx.library).some((s) => s.indicatorId === 'b60572')).toBe(false);
    const other = buildRankingPage({ indicatorId: perPersonInd.id, level: 'woj', voivodeship: null, path: rankingPath(perPersonInd, 'woj') }, perPerson, ctx);
    expect(other.related.some((r) => r.id === 'zobacz-tez')).toBe(false);
  });

  it('strażnik osiągalności: plik b60572 jest zarejestrowany (libraryRankings), obcy plik nadal jest błędem', () => {
    const base = { main: indicators as Indicator[], available: null };
    const ids = [...indicators.map((i) => i.id), 'b60572'];
    expect(auditIndicators({ ...base, valuesFileIds: ids }).problems).toEqual([]);
    expect(auditIndicators({ ...base, valuesFileIds: ids, libraryRankingIds: [] }).problems).toContain('plik bez wpisu w config: b60572');
  });
});
