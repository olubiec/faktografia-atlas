import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { plural } from '@/core/facts/human-scale';
import { findViolations } from '@/core/facts/tone-guard';
import { highlightCards } from '@/core/highlights/cards';
import type { HighlightsShard } from '@/core/highlights/codec';
import { highlightSentence, levelWords, wojGenitive, wojLocative } from '@/core/highlights/sentences';
import type { Highlight } from '@/core/highlights/types';

const read = (rel: string) => readFileSync(new URL(`../../${rel}`, import.meta.url), 'utf8');
// Kopia public/data/highlights/12.json (małopolskie) – fixture dla H03 i H04.
const shard = JSON.parse(read('tests/fixtures/highlights/shard-12.json')) as HighlightsShard;
const units = JSON.parse(read('public/data/units.json')) as { teryt: string; name: string }[];
const names = new Map(units.map((u) => [u.teryt, u.name]));

describe('zdania z pliku małopolskiego', () => {
  const all = Object.keys(shard.u).flatMap((t) => highlightCards(shard, t, names));
  it('każde zdanie przechodzi słownik tonu, ma ≤ 180 znaków, liczbę i rok', () => {
    expect(all.length).toBeGreaterThan(1000);
    const bad = all.filter(
      (c) => findViolations(c.sentence).length > 0 || c.sentence.length > 180 || !/\d/.test(c.sentence) || !c.sentence.includes(String(c.highlight.year)) || /NaN|undefined|lepsz|gorsz/.test(c.sentence),
    );
    expect(bad.map((c) => c.sentence)).toEqual([]);
  });
  it('Wieliczka: nowe mieszkania wobec typowej gminy', () => {
    const c = highlightCards(shard, '1219053', names).find((x) => x.highlight.indicatorId === 'dwellings-per-1000');
    expect(c?.sentence).toBe('Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców (2025) – 4,8 raza więcej niż w typowej gminie (2,8).');
    expect(c?.number).toBe('4,8 raza więcej');
    expect(c?.label).toBe('Wobec typowej gminy');
    expect(c?.source).toBe('GUS BDL, 2025 · na 1000 mieszkańców');
  });
  it('powiat tatrzański: noclegi i liczba 63 739 na karcie', () => {
    const cards = highlightCards(shard, '1217', names);
    expect(cards.length).toBeGreaterThanOrEqual(4);
    expect(cards.some((c) => /63\s739/.test(c.sentence) && c.sentence.includes('powiatów'))).toBe(true);
  });
});

describe('odmiana', () => {
  const k = (level: Highlight['level'], total: number): Highlight => ({
    type: 'K', indicatorId: 'x', level, year: 2025, value: 5, score: 1, compare: { kind: 'K', dir: 1, rank: 1, total, beyond: 0 },
  });
  it('gmina / gminy / gmin', () => {
    const forms: [string, string, string] = ['gmina', 'gminy', 'gmin'];
    expect([1, 2, 5, 22].map((n) => `${n} ${plural(n, forms)}`)).toEqual(['1 gmina', '2 gminy', '5 gmin', '22 gminy']);
  });
  it('„spośród 380 powiatów”, „spośród 16 województw”, „w typowym powiecie”', () => {
    expect(highlightSentence(k('pow', 380), { subject: 'Lesistość', unit: '%' })).toContain('spośród 380 powiatów w Polsce');
    expect(highlightSentence(k('woj', 16), { subject: 'Lesistość', unit: '%' })).toContain('spośród 16 województw w Polsce');
    expect(levelWords('pow').typical).toBe('w typowym powiecie');
    const s: Highlight = { ...k('gmi', 2479), type: 'S', compare: { kind: 'S', dir: 1, count: 7, min: 1, max: 4 } };
    expect(highlightSentence(s, { subject: 'Lesistość', unit: '%' })).toContain('więcej niż w każdej z 7 sąsiednich gmin');
  });
  it('dopełniacz i miejscownik wszystkich 16 województw', () => {
    const woj = units.filter((u) => u.teryt.length === 2);
    expect(woj.length).toBe(16);
    for (const u of woj) {
      expect(wojGenitive(u.name)).toMatch(/iego$/);
      expect(wojLocative(u.name)).toMatch(/im$/);
    }
    expect(wojGenitive('małopolskie')).toBe('małopolskiego');
    expect(wojLocative('małopolskie')).toBe('małopolskim');
    const w: Highlight = { ...k('gmi', 182), type: 'W', compare: { kind: 'W', dir: 1, rank: 2, total: 182 } };
    expect(highlightSentence(w, { subject: 'Lesistość', unit: '%', wojName: 'małopolskie' })).toBe(
      'Lesistość: 5% (2025) – druga najwyższa wartość wśród 182 gmin województwa małopolskiego.',
    );
  });
  it('zmiana: punkty procentowe dla odsetków, procent dla reszty, „Największy spadek” dla miejsca 1', () => {
    const z: Highlight = { type: 'Z', indicatorId: 'x', level: 'gmi', year: 2025, value: 7.3, score: 1, compare: { kind: 'Z', dir: -1, fromYear: 2015, fromValue: 8.7, rank: 1, total: 2329, absolute: true } };
    expect(highlightSentence(z, { subject: 'Lesistość', unit: '%' })).toBe('Lesistość: 8,7% w 2015 → 7,3% w 2025 (−1,4 pkt proc.). Największy spadek spośród 2329 gmin w Polsce.');
    const rel: Highlight = { ...z, value: 7251, compare: { kind: 'Z', dir: 1, fromYear: 2015, fromValue: 3849, rank: 34, total: 2329, absolute: false } };
    expect(highlightSentence(rel, { subject: 'Dochody', unit: 'zł' })).toBe('Dochody: 3849 zł w 2015 → 7251 zł w 2025 (+88%). 34. największy wzrost wśród 2329 gmin.');
  });
});
