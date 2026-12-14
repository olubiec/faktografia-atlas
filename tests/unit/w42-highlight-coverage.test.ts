// W42-H09: gminy porównywane na większej części biblioteki – próg liczby jednostek z configu, czytany w prepareAll na każdym poziomie.
import { describe, expect, it } from 'vitest';
import config from '../../config/highlights.json';
import { prepareAll } from '@/core/highlights/prepare';
import type { Level } from '@/core/facts/types';
import type { HighlightSource, HighlightsConfig } from '@/core/highlights/types';

// Mała sztuczna „Polska”: po 10 jednostek na każdym poziomie (TERYT 2, 4 i 7 znaków).
const ids: Record<Level, string[]> = {
  woj: Array.from({ length: 10 }, (_, i) => String(10 + i * 2)),
  pow: Array.from({ length: 10 }, (_, i) => String(1001 + i)),
  gmi: Array.from({ length: 10 }, (_, i) => String(1001011 + i * 10)),
};
const units = (Object.keys(ids) as Level[]).flatMap((level) => ids[level].map((teryt) => ({ teryt, level, parent: null, name: teryt })));

/** Wskaźnik, w którym w roku `year` wartość ma `n` jednostek każdego poziomu. */
function source(id: string, n: number, year = 2025): HighlightSource {
  const values: Record<string, (number | null)[]> = {};
  for (const list of Object.values(ids)) list.forEach((t, i) => (values[t] = [i < n ? i + 1 : null]));
  return { id, name: `Wskaźnik ${id}`, unit: 'osoba', topic: 'test', years: [year], values, derived: false };
}

const withMin = (m: Record<Level, number>): HighlightsConfig => ({
  ...config,
  levels: { woj: { minUnits: m.woj }, pow: { minUnits: m.pow }, gmi: { minUnits: m.gmi } },
});

const prepared = (cfg: HighlightsConfig, sources: HighlightSource[]) =>
  prepareAll({ sources, units, neighbours: {}, population: {}, config: cfg }).list.map((p) => `${p.src.id}:${p.level}`).sort();

describe('próg liczby jednostek z config/highlights.json', () => {
  it('gminy: próg obniżony z 1 500 do 1 000 (więcej wskaźników biblioteki), powiaty i województwa bez zmian', () => {
    expect(config.levels.gmi.minUnits).toBe(1000);
    expect(config.levels.pow.minUnits).toBe(250);
    expect(config.levels.woj.minUnits).toBe(14);
    expect(config.maxAgeYears).toBe(4);
  });

  it.each(['woj', 'pow', 'gmi'] as Level[])('poziom %s: wskaźnik przechodzi tylko, gdy wartość ma ≥ minUnits jednostek tego poziomu', (level) => {
    const others = { woj: 1, pow: 1, gmi: 1 };
    const sources = [source('a', 6), source('b', 8)];
    const at = (min: number) => prepared(withMin({ ...others, [level]: min }), sources).filter((k) => k.endsWith(`:${level}`));
    expect(at(6)).toEqual([`a:${level}`, `b:${level}`]);
    expect(at(7)).toEqual([`b:${level}`]);
    expect(at(9)).toEqual([]);
    // Próg jednego poziomu nie zmienia innych poziomów.
    const rest = prepared(withMin({ ...others, [level]: 9 }), sources).filter((k) => !k.endsWith(`:${level}`));
    expect(rest).toHaveLength(4);
  });

  it('porównanie obejmuje tylko jednostki z wartością (liczba do zdania „wśród N gmin”)', () => {
    const p = prepareAll({ sources: [source('a', 6)], units, neighbours: {}, population: {}, config: withMin({ woj: 1, pow: 1, gmi: 5 }) }).list.find(
      (x) => x.level === 'gmi',
    );
    expect(p?.at.size).toBe(6);
    expect(p?.sorted).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('za stary wskaźnik odpada: rok < najnowszy − maxAgeYears na danym poziomie', () => {
    const cfg = withMin({ woj: 1, pow: 1, gmi: 1 });
    const keys = prepared(cfg, [source('new', 5, 2025), source('edge', 5, 2025 - cfg.maxAgeYears), source('old', 5, 2024 - cfg.maxAgeYears)]);
    expect(keys.filter((k) => k.endsWith(':gmi'))).toEqual(['edge:gmi', 'new:gmi']);
  });
});
