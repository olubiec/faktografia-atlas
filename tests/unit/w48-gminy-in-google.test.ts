import { describe, expect, it } from 'vitest';
import unitsData from '../fixtures/seo/units.json';
import { basicsTitle } from '../../src/core/seo/place-basics';
import { gminyNote, inspectionOrder, withoutGminy, type IndexState } from '../../src/core/seo/index-state';
import { unitHeading } from '../../src/core/seo/sentences';
import type { SlugUnit } from '../../src/core/seo/slug';

// D26: pierwsza partia gmin w Google – tytuły od liczby mieszkańców i powiatu, robot sprawdza też gminy.
const units = unitsData as SlugUnit[];
const gmina = (teryt: string, name: string): SlugUnit => ({ teryt, name, level: 'gmi', parent: teryt.slice(0, 4) }) as SlugUnit;
const title = (u: SlugUnit, heading: string, value: number, county: string, used?: Set<string>) => basicsTitle(u, heading, { value, year: 2025 }, 'x', used, county);

describe('D26 tytuł gminy', () => {
  it('gmina miejska to samo miasto: sama nazwa, jak ludzie szukają', () => {
    const bochnia = units.find((u) => u.teryt === '1201011')!;
    expect(title(bochnia, unitHeading(bochnia, units), 28187, 'bocheński')).toBe('Bochnia – 28 tys. mieszkańców, powiat bocheński (GUS 2025)');
  });

  it('gmina wiejska i miejsko-wiejska zostaje „Gminą”, bo liczba dotyczy całej gminy; za długi tytuł skraca „powiat”', () => {
    expect(title(gmina('3204023', 'Goleniów'), 'Gmina Goleniów', 37250, 'goleniowski')).toBe('Gmina Goleniów – 37 tys. mieszkańców, pow. goleniowski (GUS 2025)');
    expect(title(gmina('1201022', 'Bochnia'), 'Gmina wiejska Bochnia', 20500, 'bocheński')).toBe('Gmina wiejska Bochnia – 21 tys. mieszkańców, powiat bocheński');
  });

  it('mała gmina ma jedno miejsce po przecinku, równe tysiące bez „,0”', () => {
    const t = (v: number) => title(gmina('0000002', 'Lipa'), 'Gmina Lipa', v, 'x')!.split(' – ')[1]!.split(' tys.')[0];
    expect([8696, 1127, 6990, 9949, 9950, 10_400].map(t)).toEqual(['8,7', '1,1', '7', '9,9', '10', '10']);
  });

  it('powtórzona nazwa: bez podwójnego powiatu; każdy tytuł ≤ 65 znaków i nieużyty, a gdy się nie da – null', () => {
    const u = gmina('0000002', 'Dąbrowa');
    const first = title(u, 'Gmina wiejska Dąbrowa (pow. mogileński)', 4500, 'mogileński')!;
    expect(first.match(/mogileński/g)).toHaveLength(1);
    const used = new Set<string>();
    for (let t: string | null = first; t; t = title(u, 'Gmina wiejska Dąbrowa (pow. mogileński)', 4500, 'mogileński', used)) {
      expect(t.length).toBeLessThanOrEqual(65);
      expect(used.has(t)).toBe(false);
      used.add(t);
    }
    expect(used.size).toBeGreaterThan(1);
  });
});

describe('D26 robot listy dnia', () => {
  const other = ['https://faktografia.eu/ranking/x/powiaty', 'https://faktografia.eu/temat/praca'];
  const gminy = Array.from({ length: 450 }, (_, i) => `https://faktografia.eu/gmina/g${i}`);
  const states = (checked: number, indexed: number) => new Map<string, IndexState>(gminy.slice(0, checked).map((u, i) => [u, { indexed: i < indexed, crawled: '' }]));

  it('najpierw reszta serwisu, potem gminy od innego miejsca każdego dnia; żaden adres nie ginie', () => {
    const urls = [...gminy, ...other];
    const [a, b] = ['2026-12-28', '2026-12-29'].map((d) => inspectionOrder(urls, d));
    expect(a!.slice(0, 2)).toEqual(other);
    expect(b!.slice(0, 2)).toEqual(other);
    expect(a![2]).not.toBe(b![2]);
    expect([...a!].sort()).toEqual([...urls].sort());
    expect(inspectionOrder(other, '2026-12-28')).toEqual(other);
    expect(withoutGminy(urls)).toEqual(other);
  });

  it('osobne zdanie o gminach; następna partia dopiero przy 80% i sprawdzeniu większości', () => {
    expect(gminyNote(states(450, 100), gminy)).toContain('Gminy w Google: 100 z 450 sprawdzonych');
    expect(gminyNote(states(450, 100), gminy)).toContain('Następna partia czeka');
    expect(gminyNote(states(450, 360), gminy)).toContain('Można dodać następną partię');
    expect(gminyNote(states(100, 100), gminy)).toContain('Następna partia czeka');
    expect(gminyNote(new Map(), gminy)).toBe('');
  });
});
