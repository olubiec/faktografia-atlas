import { describe, expect, it, vi } from 'vitest';
import indicators from '../../config/indicators.json';
import seo from '../../config/seo.json';
import { fetchIndicatorValues, fetchList } from '../../scripts/data/fetch-values.mjs';

// W41-S11 etap 1: zmienna z biblioteki (BDL 60572) na liście robota danych (D13), bez mapy i profilu.
// Bez sieci: odpowiedzi BDL podaje zmyślony fetchFn; sprawdzamy tylko, o co robot pyta.

describe('W41-S11 config/seo.json – lista libraryRankings', () => {
  it('jeden wpis b60572: zmienna 60572, poziomy woj i pow (minLevel pow), temat i lider do tytułu', () => {
    expect(seo.indexGminy).toBe(false);
    expect(seo.libraryRankings).toHaveLength(1);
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
  it('bez --only: wszystkie wskaźniki z indicators.json i b60572 (bez powtórzeń)', () => {
    const list = fetchList(indicators, seo, null);
    expect(list.map((i) => i.id)).toEqual([...indicators.map((i) => i.id), 'b60572']);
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
