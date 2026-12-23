import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-router', () => ({ Link: ({ to, children }: { to: string; children: React.ReactNode }) => <a href={to}>{children}</a> }));

import indicatorsData from '../../config/indicators.json';
import lists from '../../config/lists.json';
import seo from '../../config/seo.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { START_TITLE } from '../../src/core/start/copy';
import { SITE_LINK_GROUPS } from '../../src/core/start/site-links';
import { polandAverage } from '../../src/core/seo/dwelling-rankings';
import type { LibraryRanking } from '../../src/core/seo/library-ranking';
import { plainFacts } from '../../src/core/seo/plain-facts';
import { buildRankingPage, rankingPath, type RankingContext } from '../../src/core/seo/ranking-page';
import { rankingQuestions } from '../../src/core/seo/ranking-questions';
import { rankingHeadings, renderRankingPage } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { SiteLinks } from '../../src/view/start/SiteLinks';

// Pakiet 1 (docs/SEO.md D20): strona główna, rankingi mieszkań, pytania potocznym językiem, zrozumiałe opisy.
const units = JSON.parse(readFileSync('public/data/units.json', 'utf8')) as SlugUnit[];
const indicators = indicatorsData as RankingContext['indicators'][number][];
const library = seo.libraryRankings as LibraryRanking[];
const index = readFileSync('index.html', 'utf8');
const links = SITE_LINK_GROUPS.flatMap((g) => g.links.map((l) => l.to));

describe('Strona główna: tytuł i linki', () => {
  it('index.html i aplikacja mają ten sam opisowy tytuł, do 65 znaków', () => {
    expect(index).toContain(`<title>${START_TITLE}</title>`);
    expect(START_TITLE).toContain('GUS');
    expect(START_TITLE.length).toBeLessThanOrEqual(65);
  });

  it('każdy adres istnieje: województwa, rankingi, zestawienia (z listy generatora)', () => {
    const known = new Set<string>([
      ...units.filter((u) => u.level === 'woj').map((u) => buildUnitPaths(units).pathByTeryt.get(u.teryt)!),
      ...[...indicators, ...library].map((i) => rankingPath(i, 'woj')),
      ...(lists.lists as { slug: string }[]).map((l) => `/zestawienie/${l.slug}`),
      '/ranking', '/zestawienia', '/miejsca',
    ]);
    expect(links.filter((l) => !known.has(l))).toEqual([]);
    expect(links.filter((l) => l.startsWith('/wojewodztwo/'))).toHaveLength(16);
    expect(new Set(links).size).toBe(links.length);
  });

  it('linki są w aplikacji i w zapasowej treści bez JavaScriptu', () => {
    const app = renderToString(<SiteLinks />);
    for (const l of links) {
      expect(app).toContain(`href="${l}"`);
      expect(index).toContain(`href="${l}"`);
    }
  });
});

const real = (id: string) => JSON.parse(readFileSync(`public/data/values/${id}.json`, 'utf8')) as IndicatorValues;
const values = { population: real('population'), 'dwelling-area-per-person': real('dwelling-area-per-person'), b60572: real('b60572') };

describe('Średnia dla Polski', () => {
  const v = (rows: Record<string, number>): IndicatorValues => ({ indicatorId: 'x', years: [2025], values: Object.fromEntries(Object.entries(rows).map(([t, n]) => [t, [n]])), fetchedAt: '' });
  const teryts = Array.from({ length: 16 }, (_, i) => String((i + 1) * 2).padStart(2, '0'));
  const all = (first: number, rest: number) => v(Object.fromEntries(teryts.map((t, i) => [t, i === 0 ? first : rest])));

  it('waży liczbą mieszkań i osób, nie jest zwykłą średnią z województw', () => {
    // 1. województwo: 1500 osób × 40 m² = 60 000 m², mieszkania po 100 m² (600); reszta: 100 osób × 20 m², po 50 m² (40 każde).
    const data = { population: all(1500, 100), 'dwelling-area-per-person': all(40, 20), b60572: all(100, 50) };
    expect(polandAverage('b60572', 2025, data)).toBeCloseTo((60_000 + 15 * 2000) / (600 + 15 * 40));
    expect(polandAverage('dwelling-area-per-person', 2025, data)).toBeCloseTo((60_000 + 15 * 2000) / 3000);
  });

  it('bez kompletu 16 województw, bez roku i dla innych wskaźników: null', () => {
    const data = { population: all(1, 1), 'dwelling-area-per-person': all(1, 1), b60572: all(1, 1) };
    expect(polandAverage('b60572', 2024, data)).toBeNull();
    expect(polandAverage('avg-wage', 2025, data)).toBeNull();
    expect(polandAverage('b60572', 2025, { ...data, b60572: v({ '02': 1 }) })).toBeNull();
  });

  it('na prawdziwych danych za 2025 r. zgadza się z wartością ogłoszoną przez GUS (75,7 m²)', () => {
    expect(polandAverage('b60572', 2025, values)!.toFixed(1)).toBe('75.7');
  });
});

describe('Dwa rankingi mieszkań: różnica na górze', () => {
  const ctx: RankingContext = {
    units, paths: buildUnitPaths(units), headings: rankingHeadings(units), indicators, explanations: [], indexGminy: false, library,
    polandAverage: (id, year) => polandAverage(id, year, values),
  };
  const page = (id: 'b60572' | 'dwelling-area-per-person', level: 'woj' | 'pow' = 'woj') => {
    const ind = [...indicators, ...library].find((i) => i.id === id)!;
    return buildRankingPage({ indicatorId: id, level, voivodeship: null, path: rankingPath(ind, level) }, values[id], ctx);
  };

  it.each(['woj', 'pow'] as const)('każdy (%s) mówi, czym się różni, i linkuje drugi przed tabelą', (level) => {
    const pairs = [['b60572', 'dwelling-area-per-person'], ['dwelling-area-per-person', 'b60572']] as const;
    for (const [id, other] of pairs) {
      const html = renderRankingPage(page(id, level), { css: [] });
      const top = html.slice(html.indexOf('<h1'), html.indexOf('id="tabela"'));
      expect(top).toContain('id="roznica"');
      expect(top).toContain(`href="${page(other, level).path}"`);
    }
  });

  it('średnia dla Polski jest w pierwszym akapicie i w odpowiedziach', () => {
    const p = page('b60572');
    const avg = `${polandAverage('b60572', p.year!, values)!.toFixed(1).replace('.', ',')}`;
    expect(p.lead.join(' ')).toContain(`Średnia dla Polski: ${avg}`);
    expect(p.answers.find((x) => x.q === 'Jaka jest średnia powierzchnia mieszkania w Polsce?')!.a).toContain(avg);
  });

  it('inne wskaźniki nie mają tego wyjaśnienia', () => {
    const ind = indicators.find((i) => i.id === 'population')!;
    const p = buildRankingPage({ indicatorId: 'population', level: 'woj', voivodeship: null, path: rankingPath(ind, 'woj') }, values.population, ctx);
    expect(p.note).toBeNull();
    expect(renderRankingPage(p, { css: [] })).not.toContain('id="roznica"');
  });
});

describe('Pytania potocznym językiem', () => {
  const ask = (id: string, level: 'woj' | 'pow' | 'gmi' = 'woj') => rankingQuestions({ id, short: 'Nazwa', level, gen: 'województw', where: 'w Polsce' });

  it('ranking mieszkań odpowiada na pytanie, które ludzie naprawdę wpisują', () => {
    expect(ask('b60572').high).toBe('W którym województwie przeciętna powierzchnia użytkowa mieszkania jest największa?');
  });

  it('każdy wskaźnik główny ma własne pytania, bez „wartość wskaźnika”', () => {
    for (const i of indicators) for (const q of Object.values(ask(i.id))) {
      expect(q, i.id).not.toContain('wskaźnika');
      expect(q, i.id).toMatch(/\?$/);
    }
    expect(ask('unemployment-rate', 'pow').low).toBe('Który powiat w Polsce ma najniższe bezrobocie?');
  });

  it('nieznany wskaźnik: pytanie z nazwą urzędową', () => {
    expect(ask('nowy').high).toContain('„Nazwa”');
  });
});

describe('Opis miejsca: płaca, bezrobocie, zmiana ludności', () => {
  const items = [{ indicatorId: 'avg-wage', value: 8000, year: 2024 }, { indicatorId: 'unemployment-rate', value: 5.2, year: 2025 }];
  it('najpierw komplet, potem krótsze zdania', () => {
    const facts = plainFacts(items, { value: 90, before: { value: 100, year: 2015 } });
    expect(facts[0]).toMatch(/^Średnia pensja .*brutto \(2024\), bezrobocie 5,2.*\(2025\), od 2015 r\. ubyło 10(,0)?% mieszkańców\.$/);
    expect(facts.at(-1)!.length).toBeLessThan(facts[0]!.length);
  });
  it('wartości powiatu nie trafiają do opisu gminy, a zmiana zerowa jest pomijana', () => {
    expect(plainFacts(items.map((i) => ({ ...i, fromParent: true })), { value: 100, before: { value: 100, year: 2015 } })).toEqual([]);
  });
});
