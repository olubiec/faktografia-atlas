import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import facts from '../../config/facts.json';
import indicatorsData from '../../config/indicators.json';
import { matchPublication } from '../../scripts/data/premieres.mjs';
import { buildPublicCalendar, parsePublicCalendar, serializeCalendar } from '../../src/core/facts/calendar-public';
import { newsProblems } from '../../src/core/facts/news-guard';
import type { FactUnit, IndicatorValues } from '../../src/core/facts/types';
import { hotNote, hotTopics, type HotIndicator } from '../../src/core/seo/hot-pages';

// Pakiet 2 (docs/SEO.md D22): publikacje GUS jako sygnał, dokładne szczyty, zabezpieczenie automatycznych stron. Bez sieci.
const indicators = indicatorsData as HotIndicator[];
const now = new Date('2026-12-24T12:00:00Z');
const hot = (extra: Partial<Parameters<typeof hotTopics>[0]>) => hotTopics({ now, calendar: null, peaks: [], trendBoost: {}, indicators, ...extra });

describe('1. Publikacja GUS o temacie', () => {
  // Prawdziwe tytuły z księgi kalendarium z grudnia 2026.
  const entry = (date: string, title: string) => ({ date, title, href: 'https://stat.gov.pl/x.html', library: [] });
  const ledger = {
    entries: [
      entry('2026-12-23', 'Bezrobotni zarejestrowani i stopa bezrobocia. Stan w końcu listopada 2026 r.'),
      entry('2026-12-10', 'Bezrobotni zarejestrowani i stopa bezrobocia. Stan w końcu października 2026 r.'),
      entry('2026-12-22', 'Pogłowie świń'),
    ],
  };
  const matchTitle = (title: string) => matchPublication({ title }, { indicators: indicatorsData })?.main ?? [];
  const calendar = buildPublicCalendar({ today: '2026-12-24', ledger, matchTitle });

  it('trafia do kalendarium z datą najnowszej publikacji; starsze niż 7 dni i niepasujące nie', () => {
    expect(calendar.published).toContainEqual({ date: '2026-12-23', id: 'unemployment-rate' });
    expect(calendar.published!.every((p) => p.date === '2026-12-23')).toBe(true);
    expect(calendar.done).toEqual([]);
  });

  it('przechodzi przez zapis i odczyt; stary plik bez pola nadal działa', () => {
    expect(parsePublicCalendar(JSON.parse(serializeCalendar(calendar)))).toEqual(calendar);
    expect(parsePublicCalendar({ planned: [], done: [] })).toEqual({ planned: [], done: [] });
  });

  it('bezrobocie wchodzi na listę gorących z podpisem „publikacja GUS”', () => {
    const topics = hot({ calendar });
    expect(topics.map((t) => t.indicatorId)).toContain('unemployment-rate');
    expect(hotNote(topics, indicators)).toContain('publikacja GUS 23.12');
    expect(hot({ calendar, now: new Date('2027-01-05T12:00:00Z') })).toEqual([]);
  });
});

describe('2. Szczyty z dokładnymi wskaźnikami', () => {
  it('każdy szczyt ma znane wskaźniki; styczniowe płace podbijają pensje, choć są w innej grupie niż praca', () => {
    const known = new Set(indicators.map((i) => i.id));
    for (const p of facts.calendarPeaks) {
      expect(p.indicators.length).toBeGreaterThan(0);
      expect(p.indicators.filter((id) => !known.has(id))).toEqual([]);
    }
    const january = hot({ peaks: facts.calendarPeaks, now: new Date('2027-01-05T12:00:00Z') });
    expect(january.map((t) => t.indicatorId)).toEqual(expect.arrayContaining(['avg-wage', 'unemployment-rate']));
  });

  it('ferie podbijają noclegi, a nie przedszkola; bez listy – cała grupa jak dawniej', () => {
    const peak = { date: '01-10', group: 'Życie', label: 'x' };
    expect(hot({ peaks: [{ ...peak, indicators: ['tourist-nights-per-1000'] }] }).map((t) => t.indicatorId)).toEqual(['tourist-nights-per-1000']);
    expect(hot({ peaks: [peak] })).toHaveLength(indicators.filter((i) => i.group === 'Życie').length);
  });
});

describe('3. Zabezpieczenie stron „Nowe dane GUS”', () => {
  const units = JSON.parse(readFileSync('public/data/units.json', 'utf8')) as FactUnit[];
  const load = (id: string) => JSON.parse(readFileSync(`public/data/values/${id}.json`, 'utf8')) as IndicatorValues;
  const wage = load('avg-wage');
  const year = wage.years.at(-1)!;

  it('prawdziwe dane przechodzą, także saldo migracji z wartościami ujemnymi', () => {
    expect(newsProblems({ id: 'avg-wage', year }, wage, units)).toEqual([]);
    const migration = load('migration-balance');
    expect(newsProblems({ id: 'migration-balance', year: migration.years.at(-1)! }, migration, units)).toEqual([]);
  });

  it('połowa powiatów bez danych albo wszystko razy 10 – strona wstrzymana', () => {
    const change = (fn: (v: number | null, i: number) => number | null): IndicatorValues => ({
      ...wage,
      values: Object.fromEntries(Object.entries(wage.values).map(([t, row], i) => [t, row.map((v, k) => (k === row.length - 1 ? fn(v, i) : v))])),
    });
    expect(newsProblems({ id: 'avg-wage', year }, change((v, i) => (i % 2 ? null : v)), units).join()).toMatch(/dane ma tylko \d+ z \d+ powiatów/);
    expect(newsProblems({ id: 'avg-wage', year }, change((v) => (v === null ? null : v * 10)), units).join()).toContain('połowa powiatów zmieniła się o ponad');
    expect(newsProblems({ id: 'avg-wage', year: 2050 }, wage, units)).toEqual(['brak roku w danych']);
  });
});
