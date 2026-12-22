import { describe, expect, it } from 'vitest';
import { legacyRedirect, libraryRedirect } from '../../src/core/url/legacy-links';

// B03: stare linki `/?u=…` prowadzą na `/mapa` z tym samym zapisem; goły `/` to ekran startowy.
describe('legacyRedirect (B03)', () => {
  const cases: Array<[string, string, string | null]> = [
    ['/', '', null],
    ['/', '?logo=znak', null],
    ['/', '?e2e', null],
    ['/', '?tune', null],
    ['/', '?x=1', null],
    ['/', '?u=1217', '/mapa?u=1217'],
    ['/', '?i=density', '/mapa?i=density'],
    ['/', '?y=2023', '/mapa?y=2023'],
    ['/', '?l=pow', '/mapa?l=pow'],
    ['/', '?c=1217,1801', '/mapa?c=1217,1801'],
    ['/', '?sheet=full', '/mapa?sheet=full'],
    ['/', '?u=1217&i=density&y=2023&l=pow&e2e', '/mapa?u=1217&i=density&y=2023&l=pow&e2e'],
    ['/', '?e2e&logo=znak&tune=1&u=12', '/mapa?e2e&logo=znak&tune=1&u=12'],
    ['/', '?foo=bar&u=12&zzz', '/mapa?foo=bar&u=12&zzz'],
    ['/mapa', '?u=1217', null],
    ['/mapa', '', null],
    ['/o-projekcie', '?u=12', null],
    ['/rankingi', '?u=12', null],
    ['/biblioteka', '?i=density', null],
    ['/porownaj', '?c=1,2', null],
  ];
  it.each(cases)('%s%s → %s', (pathname, search, expected) => {
    expect(legacyRedirect(pathname, search)).toBe(expected);
  });

  it('wynik przekierowania nie przekierowuje ponownie (brak pętli)', () => {
    const target = legacyRedirect('/', '?u=12&i=density');
    expect(target).not.toBeNull();
    const url = new URL(target!, 'https://x.test');
    expect(legacyRedirect(url.pathname, url.search)).toBeNull();
  });
});

// PRODUKT §4d: strony Biblioteki nie ma, stare linki prowadzą do wyboru danych albo wskaźnika na mapie.
describe('libraryRedirect', () => {
  const cases: Array<[string, string, string]> = [
    ['/biblioteka', '', '/mapa?menu=dane'],
    ['/biblioteka/', '', '/mapa?menu=dane'],
    ['/biblioteka', '?k=1', '/mapa?menu=dane'],
    ['/biblioteka', '?q=', '/mapa?menu=dane'],
    ['/biblioteka', '?k=1&q=ludnosc', '/mapa?q=ludnosc&menu=dane'],
    ['/biblioteka/101', '', '/mapa?i=b101'],
    ['/biblioteka/101', '?q=x&k=2', '/mapa?i=b101'],
    ['/biblioteka/abc', '', '/mapa?menu=dane'],
  ];
  it.each(cases)('%s%s → %s', (pathname, search, expected) => {
    expect(libraryRedirect(pathname, search)).toBe(expected);
  });
});
