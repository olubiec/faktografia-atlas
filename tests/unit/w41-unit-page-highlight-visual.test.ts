import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import type { Highlight } from '../../src/core/highlights/types';
import { highlightVisual, highlightsSection, type HighlightVisual } from '../../src/core/seo/highlight-page';
import { renderUnitPage } from '../../src/core/seo/page-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// S12: karty „Co wyróżnia” na stronie miejsca z tym samym obrazkiem co aplikacja (słupki M/Z/S, skala K/R/T).
const profile = profileData as unknown as PageProfile;
const units = unitsData as SlugUnit[];
const paths = buildUnitPaths(units);
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const names = new Map(units.map((u) => [u.teryt, u.name]));
const unit = (teryt: string) => units.find((u) => u.teryt === teryt)!;
const render = (teryt: string) => {
  const p = buildUnitPage(unit(teryt), profile, { units, paths, indicators, highlights: { shard, names } });
  return renderUnitPage({ ...p, level: unit(teryt).level, centroid: null }, { css: ['/assets/index.css'] });
};
const section = (html: string) => html.slice(html.indexOf('<section aria-labelledby="wyrozniki"'), html.indexOf('</section>', html.indexOf('id="wyrozniki"')));

const hl = (compare: Highlight['compare'], value: number, type = compare.kind as Highlight['type']): Highlight => ({
  type,
  indicatorId: 'x',
  level: 'gmi',
  year: 2025,
  value,
  compare,
  score: 1,
});
const bars = (v: HighlightVisual | null) => {
  if (v?.kind !== 'bars') throw new Error(`oczekiwano słupków, jest ${v?.kind}`);
  return v;
};
const scale = (v: HighlightVisual | null) => {
  if (v?.kind !== 'scale') throw new Error(`oczekiwano skali, jest ${v?.kind}`);
  return v;
};

describe('W41-S12 highlightVisual (czysta logika)', () => {
  it('M: dwa wiersze – miejsce 100% i „typowa gmina” ≈ 1/ratio', () => {
    const v = bars(highlightVisual(hl({ kind: 'M', median: 10, ratio: 4 }, 40), '%', 'Gmina A', null));
    expect(v.rows.map((r) => r.label)).toEqual(['Gmina A', 'typowa gmina']);
    expect(v.rows[0]!.width).toBe(100);
    expect(v.rows[1]!.width).toBeCloseTo(100 / 4, 0);
    expect(v.rows[0]!.me).toBe(true);
    expect(v.rows.map((r) => r.text)).toEqual(['40%', '10%']);
    expect(v.label).toContain('Gmina A');
  });

  it('Z: wiersze z latami (rok początkowy, potem ostatni)', () => {
    const v = bars(highlightVisual(hl({ kind: 'Z', dir: 1, fromYear: 2015, fromValue: 20, rank: 1, total: 100, absolute: false }, 50), '', 'Gmina A', null));
    expect(v.rows.map((r) => r.label)).toEqual(['2015', '2025']);
    expect(v.rows[1]!.width).toBe(100);
    expect(v.rows[0]!.width).toBeCloseTo(40, 0);
    expect(v.label).toContain('2015');
  });

  it('S: miejsce i sąsiad z najwyższą wartością', () => {
    const v = bars(highlightVisual(hl({ kind: 'S', dir: 1, count: 5, min: 1, max: 5 }, 10), '', 'Gmina A', null));
    expect(v.rows.map((r) => r.label)).toEqual(['Gmina A', 'sąsiednia gmina z najwyższą wartością']);
    expect(v.rows.map((r) => r.width)).toEqual([100, 50]);
  });

  it('przy wartości ujemnej bez pasków (szerokość null), wiersze z liczbami zostają', () => {
    const v = bars(highlightVisual(hl({ kind: 'Z', dir: 1, fromYear: 2015, fromValue: -3, rank: 1, total: 100, absolute: true }, 4), '', 'Gmina A', null));
    expect(v.rows).toHaveLength(2);
    expect(v.rows.every((r) => r.width === null)).toBe(true);
  });

  it('K z miejscem 1 – pasek do brzegu „najwięcej”; ostatnie miejsce – na brzegu „najmniej”', () => {
    const first = scale(highlightVisual(hl({ kind: 'K', dir: 1, rank: 1, total: 300, beyond: 0 }, 9), '', 'Gmina A', null));
    expect(first.at).toBeGreaterThanOrEqual(98);
    expect(first.at).toBeLessThanOrEqual(100);
    const low = scale(highlightVisual(hl({ kind: 'K', dir: -1, rank: 1, total: 300, beyond: 0 }, 1), '', 'Gmina A', null));
    expect(low.at).toBeLessThanOrEqual(2);
    expect(low.at).toBeGreaterThanOrEqual(0);
  });

  it('T bez udziałów: połowa skali; R z progu: „wyżej niż” tylko o tych, którzy na pewno mają mniej', () => {
    expect(scale(highlightVisual(hl({ kind: 'T', median: 5 }, 5), '', 'Gmina A', null)).at).toBe(50);
    const r = scale(highlightVisual(hl({ kind: 'R', dir: 1, threshold: 1, count: 30, total: 300 }, 5), '', 'Gmina A', { dist: [2, 0, 10], ends: null }));
    expect(r.at).toBe(90);
    expect(r.headline).toBe('Wyżej niż 90% porównanych gmin w Polsce');
  });
});

describe('W41-S12 karty w HTML strony miejsca', () => {
  const html = render('1217');
  const sec = section(html);

  it('każda karta ma obrazek role="img" z aria-label, tytułem jest nazwa wskaźnika', () => {
    const cards = sec.split('<article').slice(1);
    expect(cards).toHaveLength(shard.u['1217']!.length);
    for (const c of cards) expect(c).toMatch(/role="img" aria-label="[^"]{5,}"/);
    const model = highlightsSection('1217', 'Powiat tatrzański', { shard, names })!;
    const subjects = new Set(shard.ind.map((x) => x[1]));
    expect(model.cards.every((c) => subjects.has(c.heading))).toBe(true);
    expect(sec).toContain('najmniej');
    expect(sec).toContain('najwięcej');
    expect(sec).toContain('typowy powiat');
  });

  it('w sekcji nie ma <script, a style zawiera tylko width:/left: w %', () => {
    expect(sec).not.toMatch(/<script/i);
    const styles = [...sec.matchAll(/style="([^"]*)"/g)].map((m) => m[1]!);
    expect(styles.length).toBeGreaterThan(0);
    for (const s of styles) expect(s).toMatch(/^(width|left):\d+(\.\d+)?%$/);
  });

  it('nazwa wskaźnika z HTML w obrazku jest zescapowana', () => {
    const evil: HighlightsShard = { ...shard, ind: shard.ind.map((x) => [x[0], `${x[1]} <img src=x>`, x[2], x[3], x[4], x[5]]) };
    const p = buildUnitPage(unit('1217'), profile, { units, paths, indicators, highlights: { shard: evil, names } });
    const out = renderUnitPage({ ...p, h1: 'Powiat <b>x</b>', level: 'pow', centroid: null }, { css: [] });
    expect(out).not.toContain('<img src=x>');
  });
});
