import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { findViolations } from '@/core/facts/tone-guard';
import { highlightCards } from '@/core/highlights/cards';
import type { HighlightsShard } from '@/core/highlights/codec';
import { highlightSentence } from '@/core/highlights/sentences';
import type { Highlight } from '@/core/highlights/types';

// H06: zdanie mówi wprost, które to miejsce w Polsce („68. miejsce”, „w pierwszych 3%”, „8. największy spadek”).
const read = (rel: string) => readFileSync(new URL(`../../${rel}`, import.meta.url), 'utf8');
const ctx = { subject: 'Lesistość', unit: '%' };

const k = (rank: number, beyond: number, dir: 1 | -1 = 1): Highlight => ({
  type: 'K', indicatorId: 'x', level: 'gmi', year: 2025, value: 5, score: 1, compare: { kind: 'K', dir, rank, total: 2455, beyond },
});

describe('K: miejsce w Polsce', () => {
  it('rank 1, beyond 0, 5, 150 – cztery zdania z liczbą jednostek i „w Polsce”', () => {
    const got = [k(1, 0), k(3, 0), k(6, 5), k(151, 150)].map((h) => highlightSentence(h, ctx));
    expect(got).toEqual([
      'Lesistość: 5% (2025) – najwięcej spośród 2455 gmin w Polsce.',
      'Lesistość: 5% (2025) – wspólne 1. miejsce wśród 2455 gmin w Polsce (od najwyższej wartości).',
      'Lesistość: 5% (2025) – 6. miejsce wśród 2455 gmin w Polsce (od najwyższej wartości).',
      'Lesistość: 5% (2025) – w pierwszych 7% spośród 2455 gmin w Polsce z najwyższą wartością.',
    ]);
    for (const s of got) {
      expect(s).toContain('2455 gmin');
      expect(s).toContain('w Polsce');
    }
  });
  it('od dołu: „najniższej”, procent zaokrąglony w górę (68 z 2455 → pierwsze 3%)', () => {
    expect(highlightSentence(k(68, 67, -1), ctx)).toBe('Lesistość: 5% (2025) – 68. miejsce wśród 2455 gmin w Polsce (od najniższej wartości).');
    expect(highlightSentence(k(101, 100), ctx)).toBe('Lesistość: 5% (2025) – w pierwszych 5% spośród 2455 gmin w Polsce z najwyższą wartością.');
    expect(highlightSentence(k(200, 199, -1), ctx)).toBe('Lesistość: 5% (2025) – w pierwszych 9% spośród 2455 gmin w Polsce z najniższą wartością.');
  });
});

describe('Z: miejsce zmiany', () => {
  const z = (dir: 1 | -1, value: number, rank: number): Highlight => ({
    type: 'Z', indicatorId: 'x', level: 'gmi', year: 2025, value, score: 1, compare: { kind: 'Z', dir, fromYear: 2015, fromValue: 10, rank, total: 2328, absolute: true },
  });
  it('wzrost i spadek, rank 1 i rank 8', () => {
    expect(highlightSentence(z(1, 12, 1), ctx)).toBe('Lesistość: 10% w 2015 → 12% w 2025 (+2 pkt proc.). Największy wzrost spośród 2328 gmin w Polsce.');
    expect(highlightSentence(z(1, 12, 8), ctx)).toBe('Lesistość: 10% w 2015 → 12% w 2025 (+2 pkt proc.). 8. największy wzrost wśród 2328 gmin.');
    expect(highlightSentence(z(-1, 8, 1), ctx)).toBe('Lesistość: 10% w 2015 → 8% w 2025 (−2 pkt proc.). Największy spadek spośród 2328 gmin w Polsce.');
    expect(highlightSentence(z(-1, 8, 8), ctx)).toBe('Lesistość: 10% w 2015 → 8% w 2025 (−2 pkt proc.). 8. największy spadek wśród 2328 gmin.');
  });
  it('mniejszy spadek → „8. najmniejszy spadek”', () => {
    expect(highlightSentence(z(1, 8, 8), ctx)).toBe('Lesistość: 10% w 2015 → 8% w 2025 (−2 pkt proc.). 8. najmniejszy spadek wśród 2328 gmin.');
  });
});

describe('zdania z pliku małopolskiego', () => {
  const shard = JSON.parse(read('tests/fixtures/highlights/shard-12.json')) as HighlightsShard;
  const units = JSON.parse(read('public/data/units.json')) as { teryt: string; name: string }[];
  const names = new Map(units.map((u) => [u.teryt, u.name]));
  const all = Object.keys(shard.u).flatMap((t) => highlightCards(shard, t, names)).map((c) => c.sentence);
  it('bez „wartość ma” i „Większy … ma”, słownik tonu pusty', () => {
    expect(all.length).toBeGreaterThan(1000);
    expect(all.filter((s) => /wartość ma|Większy [^.]* ma|Mniejszy [^.]* ma/.test(s))).toEqual([]);
    expect(all.flatMap((s) => findViolations(s))).toEqual([]);
    expect(all.some((s) => /\d\. miejsce wśród/.test(s))).toBe(true);
  });
});
