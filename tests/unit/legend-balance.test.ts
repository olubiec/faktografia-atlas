// Równowaga klas legendy kartogramu: progi kwantylowe mają dawać zbliżone liczności klas
// (ok. 20% jednostek na klasę), bez ginących klas i bez klasy z połową jednostek.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { classCounts } from '../../src/core/map/calibrate';
import { legendBreaks } from '../../src/core/map/classes';

const DIR = 'public/data/values/';
const LEVELS = [['województwa', 2], ['powiaty', 4], ['gminy', 7]] as const;

interface Combo { id: string; level: string; year: number; values: number[] }

/** Wszystkie wskaźniki × poziomy × ostatnie 3 lata z danych strony. */
function combos(): Combo[] {
  const out: Combo[] = [];
  for (const f of readdirSync(DIR).filter((n) => n.endsWith('.json'))) {
    const d = JSON.parse(readFileSync(DIR + f, 'utf8')) as { indicatorId: string; years: number[]; values: Record<string, (number | null)[]> };
    for (let yi = Math.max(0, d.years.length - 3); yi < d.years.length; yi++) {
      for (const [level, len] of LEVELS) {
        const values = Object.entries(d.values)
          .filter(([t]) => t.length === len)
          .map(([, a]) => a[yi])
          .filter((v): v is number => typeof v === 'number');
        if (values.length >= 5) out.push({ id: d.indicatorId, level, year: d.years[yi], values });
      }
    }
  }
  return out;
}

/** Deterministyczny generator (mulberry32), żeby test nie zależał od losowania. */
function prng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const shares = (values: number[], breaks: number[]) =>
  classCounts(values, breaks).map((c) => c / values.length);

/** Saldo migracji zagranicznych gmin: 24% zer, ujemne z długim ogonem (min −8,61), dodatnie (max 4,50). */
function migrationLike(zeroShare: number, n = 2479): number[] {
  const rnd = prng(745534);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const r = rnd();
    if (r < zeroShare) out.push(0);
    else if (r < zeroShare + (1 - zeroShare) / 2) out.push(-Math.round((0.02 + 8.59 * rnd() ** 4) * 100) / 100);
    else out.push(Math.round((0.02 + 4.48 * rnd() ** 3) * 100) / 100);
  }
  out[0] = -8.61;
  out[1] = 4.5;
  return out;
}

describe('równowaga klas legendy – dane z public/data', () => {
  const ALL = combos();
  // „Zdrowa” seria: dużo różnych wartości i mało zer – kwantyle mają tu działać bez wyjątków.
  const healthy = ALL.filter((c) => new Set(c.values).size > 50 && c.values.filter((v) => v === 0).length < c.values.length * 0.2);

  test('są zdrowe serie do sprawdzenia', () => {
    expect(healthy.length).toBeGreaterThan(20);
  });

  test('żadna klasa nie ma ponad 40% ani poniżej 5% jednostek (poza skrajną klasą ogona)', () => {
    const bad = healthy.filter((c) => {
      const s = shares(c.values, legendBreaks(c.values));
      // Skrajna klasa „ogona” (wydzielone rekordy) może być mała; reszta ma być wyważona.
      const inner = s.filter((x, i) => !((i === 0 || i === s.length - 1) && x <= 0.05));
      return Math.max(...s) > 0.4 || Math.min(...inner) < 0.05;
    });
    expect(bad.map((c) => `${c.id} ${c.level} ${c.year}: ${shares(c.values, legendBreaks(c.values)).map((x) => Math.round(x * 100)).join('/')}`)).toEqual([]);
  });

  test('zdrowe serie dostają 5 klas', () => {
    expect(healthy.filter((c) => legendBreaks(c.values).length !== 4).map((c) => `${c.id} ${c.level} ${c.year}`)).toEqual([]);
  });
});

describe('równowaga klas legendy – schemat rozbieżny (syntetyczne)', () => {
  test('saldo migracji zagranicznych: 24% zer, klasa „0” + po dwie klasy z każdej strony, ok. 20% każda', () => {
    const values = migrationLike(0.24);
    const breaks = legendBreaks(values);
    expect(breaks).toHaveLength(4);
    expect(breaks[1]).toBe(0);
    const s = shares(values, breaks);
    expect(s).toHaveLength(5);
    for (const x of s) {
      expect(x).toBeGreaterThan(0.12);
      expect(x).toBeLessThan(0.28);
    }
  });

  test('mało zer (3%): zero w klasie „od 0”, 5 klas po 10–35%', () => {
    const values = migrationLike(0.03);
    const breaks = legendBreaks(values);
    expect(breaks).toContain(0);
    const s = shares(values, breaks);
    expect(s).toHaveLength(5);
    for (const x of s) {
      expect(x).toBeGreaterThan(0.1);
      expect(x).toBeLessThan(0.35);
    }
  });

  test('klasy rozdzielane proporcjonalnie do liczności stron: przewaga ujemnych', () => {
    const rnd = prng(7);
    const neg = Array.from({ length: 900 }, () => -(1 + rnd() * 50));
    const pos = Array.from({ length: 100 }, () => 1 + rnd() * 50);
    const breaks = legendBreaks([...neg, ...pos]);
    const s = shares([...neg, ...pos], breaks);
    expect(s).toHaveLength(5);
    expect(breaks.filter((b) => b < 0).length).toBeGreaterThanOrEqual(3);
    expect(Math.max(...s)).toBeLessThan(0.35);
  });

  test('strona z garstką wartości dostaje co najmniej jedną klasę', () => {
    const rnd = prng(11);
    const neg = Array.from({ length: 500 }, () => -(1 + rnd() * 20));
    const values = [...neg, 2, 3, 5];
    const breaks = legendBreaks(values);
    const s = classCounts(values, breaks);
    expect(breaks).toContain(0);
    expect(s.every((c) => c > 0)).toBe(true);
    expect(s[s.length - 1]).toBe(3);
  });

  test('zero tylko po jednej stronie progu: bez pustych klas i bez powtórzonych progów', () => {
    const values = [-5, -4, -3, -2, -1, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
    const breaks = legendBreaks(values);
    expect(new Set(breaks).size).toBe(breaks.length);
    expect(classCounts(values, breaks).every((c) => c > 0)).toBe(true);
  });
});
