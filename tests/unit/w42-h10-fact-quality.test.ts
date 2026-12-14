// W42-H10: jakość faktów gminnych – odsetki z małej podstawy odpadają, ten sam temat w jednym miejscu raz (najnowszy rok).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import type { Level } from '@/core/facts/types';
import { prepareAll } from '@/core/highlights/prepare';
import { QUALITY, isSmallBaseShare, isSmallFraction, subjectKey } from '@/core/highlights/quality';
import { buildHighlights } from '@/core/highlights/select';
import { mainSources, mergeSources, type MainIndicator } from '@/core/highlights/sources';
import type { HighlightSource, HighlightsInput } from '@/core/highlights/types';

const fx = JSON.parse(readFileSync(new URL('../fixtures/highlights/national-sample.json', import.meta.url), 'utf8')) as {
  units: [string, Level, string][];
  names: Record<string, string>;
  indicators: MainIndicator[];
  values: Record<string, { years: number[]; values: Record<string, (number | null)[]> }>;
  library: HighlightSource[];
  rings: HighlightsInput['neighbours'];
};
function input(extra: HighlightSource[] = []): HighlightsInput {
  const units = fx.units.map(([teryt, level, parent]) => ({ teryt, level, parent: parent || null, name: fx.names[teryt] ?? teryt }));
  const pop = fx.values.population;
  const last = pop.years.length - 1;
  const population = Object.fromEntries(Object.entries(pop.values).map(([t, r]) => [t, r[last] as number]));
  return { sources: [...mergeSources(mainSources(fx.indicators, fx.values), fx.library), ...extra], units, neighbours: fx.rings, population, config };
}
const gmi = fx.units.filter(([, l]) => l === 'gmi').map(([t]) => t).sort();
const N = gmi.length;
const src = (id: string, name: string, unit: string, year: number, value: (i: number) => number): HighlightSource =>
  ({ id, name, unit, topic: `test ${id}`, derived: false, path: '', years: [year], values: Object.fromEntries(gmi.map((t, i) => [t, [value(i)]])) }) as HighlightSource;

describe('W42-H10 odsetek z małej podstawy', () => {
  it('proste ułamki (50%, 33,3%, 75%, 20%) rozpoznane; 0, 100 i zwykłe wartości – nie', () => {
    for (const v of [50, 33.3, 66.7, 75, 25, 20, 40, 60, 80]) expect(isSmallFraction(v)).toBe(true);
    for (const v of [0, 100, 9.1, 47.3, 12.5, 2.3]) expect(isSmallFraction(v)).toBe(false);
  });

  it('wskaźnik z wieloma ułamkami (jak „Kocioł/piec na biopaliwa” w gminach: 100%, 33,3%, 75%) jest z małej podstawy', () => {
    const tiny = Array.from({ length: 1000 }, (_, i) => [100, 50, 33.3, 25, 66.7][i % 5] * (i % 3 === 0 ? 1 : 0) || (i % 97) / 3 + 0.37);
    expect(tiny.filter(isSmallFraction).length / tiny.length).toBeGreaterThanOrEqual(QUALITY.smallBaseShare);
    expect(isSmallBaseShare('%', tiny)).toBe(true);
  });

  it('odsetek z dużej podstawy zostaje, także z wieloma 0 i 100 (ludność miejska: wsie 0%, miasta 100%)', () => {
    const urban = Array.from({ length: 1000 }, (_, i) => (i < 400 ? 0 : i < 600 ? 100 : 10 + (i * 0.0713) % 80));
    expect(isSmallBaseShare('%', urban)).toBe(false);
    // Nie-odsetek (np. „na 1000 mieszkańców”) nie jest sprawdzany.
    expect(isSmallBaseShare('na 1000 mieszkańców', Array(100).fill(50))).toBe(false);
  });

  it('prepareAll: wskaźnik z małej podstawy nie jest porównywany na poziomie gmin; ciągły odsetek – tak', () => {
    const tiny = src('b9101', 'Testowy kocioł na biopaliwa', '%', 2025, (i) => [100, 50, 33.3, 75, 25, 9 + (i % 40) * 0.37][i % 6]);
    const fine = src('b9102', 'Testowy odsetek ludności miejskiej', '%', 2025, (i) => (i % 5 === 0 ? 0 : i % 7 === 0 ? 100 : 5 + ((i * 7.31) % 90)));
    const { list } = prepareAll(input([tiny, fine]));
    expect(list.some((p) => p.meta.id === 'b9101' && p.level === 'gmi')).toBe(false);
    expect(list.some((p) => p.meta.id === 'b9102' && p.level === 'gmi')).toBe(true);
    // Prawdziwy odsetek z nagranych danych (lesistość) zostaje (to samo sito nie zabiera dobrych faktów).
    expect(list.some((p) => p.meta.id === 'forest-cover' && p.level === 'gmi')).toBe(true);
  });
});

describe('W42-H10 ten sam temat w jednym miejscu raz', () => {
  it('klucz tematu: warianty „dzieci w żłobkach” to jeden temat, liczba żłobków, odsetek i inne powierzchnie – nie', () => {
    const unit = 'na 1000 mieszkańców';
    const k = subjectKey('Dzieci w żłobkach', unit);
    expect(subjectKey('Dzieci objęte opieką w żłobkach', unit)).toBe(k);
    expect(subjectKey('Dzieci przebywające w ciągu roku w żłobkach', unit)).toBe(k);
    expect(subjectKey('Żłobki i kluby dziecięce', unit)).not.toBe(k);
    expect(subjectKey('Odsetek dzieci objętych opieką w żłobkach', '%')).not.toBe(k);
    expect(subjectKey('Powierzchnia terenów zieleni ogółem na 1 mieszkańca', 'm2')).not.toBe(subjectKey('Powierzchnia użytkowa mieszkań oddanych do użytkowania na 1 mieszkańca', 'm2'));
    expect(subjectKey('Zgony – nowotwory ogółem', '%')).not.toBe(subjectKey('Zgony – choroby układu krążenia ogółem', '%'));
  });

  // Dwa niezależne wskaźniki o tym samym temacie, w których gmina X jest 1. w kraju: 2022 i 2025.
  const X = gmi[500];
  const hashA = (i: number) => ((i * 7919) % N) + 1;
  const hashB = (i: number) => ((i * 104729) % N) + 1;
  const older = src('b9201', 'Dzieci przebywające w ciągu roku w żłobkach testowych', '', 2022, (i) => (gmi[i] === X ? 10 * N : hashA(i)));
  const newer = src('b9202', 'Dzieci objęte opieką w żłobkach testowych', '', 2025, (i) => (gmi[i] === X ? 10 * N : hashB(i)));
  const ids = (b: ReturnType<typeof buildHighlights>) => (b.byUnit.get(X) ?? []).map((h) => h.indicatorId);

  it('każdy z dwóch wskaźników osobno daje gminie X wyróżnik (kontrola układu)', () => {
    expect(ids(buildHighlights(input([older])))).toContain('b9201');
    expect(ids(buildHighlights(input([newer])))).toContain('b9202');
  });

  it('razem: zostaje tylko nowszy (2025), a liczba wyróżników się nie zmienia', () => {
    const both = buildHighlights(input([older, newer]));
    expect(ids(both)).toContain('b9202');
    expect(ids(both)).not.toContain('b9201');
    expect(both.byUnit.get(X)?.length).toBe(buildHighlights(input([newer])).byUnit.get(X)?.length);
  });

  it('na nagranych danych żadne miejsce nie ma dwóch wyróżników o tym samym temacie', () => {
    const b = buildHighlights(input());
    const dup = [...b.byUnit].filter(([, hs]) => {
      const keys = hs.filter((h) => h.indicatorId !== null).map((h) => {
        const m = b.meta.get(h.indicatorId as string);
        return subjectKey(m?.name ?? '', m?.unit ?? '');
      });
      return new Set(keys).size < keys.length;
    });
    expect(dup.map(([t]) => t)).toEqual([]);
  });
});
