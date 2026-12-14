import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as cal from '../../scripts/data/gus-calendar.mjs';
import * as pre from '../../scripts/data/premieres.mjs';

// Skrócony zapis prawdziwej strony https://stat.gov.pl/kalendarz-roczny/ (bez sieci w testach).
const html = readFileSync('tests/fixtures/gus-calendar/kalendarz-roczny.html', 'utf8');
const indicators = JSON.parse(readFileSync('config/indicators.json', 'utf8'));
const v = (id: number, n1: string) => ({ variable: { id, n1 }, path: ['RYNEK PRACY'] });
const variables = [v(1, 'Bezrobotni zarejestrowani według płci'), v(2, 'Udzielone noclegi turystom')];
type Item = { date: string; title: string; href: string };
const find = (items: Item[], re: RegExp) => items.find((x) => re.test(x.title));
const old = { lastYear: 2024, doneOn: null, niche: false };

describe('W40-S06 kalendarz roczny GUS: parseYearCalendar', () => {
  const items: Item[] = cal.parseYearCalendar(html, 2026);
  it('czyta daty, tytuły i linki z nagranej strony (miesiąc z nagłówka, dzień z kolumny, rok z argumentu)', () => {
    const lud = find(items, /^Ludność\. Stan i struktura/);
    expect(lud?.date).toBe('2026-04-29');
    expect(lud?.title).toBe('Ludność. Stan i struktura oraz ruch naturalny w przekroju terytorialnym w 2025 r. Stan w dniu 31 grudnia');
    expect(lud?.href).toMatch(/^https:\/\/stat\.gov\.pl\//);
    expect(find(items, /^Pogłowie świń/)?.date).toBe('2026-01-28');
    expect(find(items, /^Turystyka w 2025/)?.date).toBe('2026-06-30');
    expect(find(items, /^Powierzchnia i ludność/)?.date).toBe('2026-07-21');
    expect(items).toHaveLength(11);
    expect(cal.parseYearCalendar(html, 2027).every((x: Item) => x.date.startsWith('2027-'))).toBe(true);
  });
  it('pomija wiersz bez dnia i z niepoprawnym dniem; dekoduje encje i usuwa &#8203;', () => {
    const row = (title: string, day: string) => `<tr><td class="text-left"><div><a href="/a,${day}.html">${title}</a></div></td><td>${day}</td></tr>`;
    const page = `<h2 class="month-02" data-name="month-02">Luty</h2><table class="nice-table">${row('Bez dnia', ' ')}${row('Za duży dzień', '30')}${row('Zły dzień', 'x')}${row('Ceny&#8203; &amp; usługi​', '3')}</table>`;
    expect(cal.parseYearCalendar(page, 2026)).toEqual([{ date: '2026-02-03', title: 'Ceny & usługi', href: '/a,3.html' }]);
    expect(cal.parseYearCalendar('<p>brak tabeli</p>', 2026)).toEqual([]);
  });
});

describe('W40-S06 kalendarz roczny GUS: loadYearCalendar', () => {
  it('now = 10 czerwca, ahead = 21 → tylko pozycje 10.06–01.07', async () => {
    const urls: string[] = [];
    const out: Item[] = await cal.loadYearCalendar(async (u: string) => (urls.push(u), html), { now: new Date('2026-06-10T08:00:00Z'), ahead: 21 });
    expect(urls).toEqual(['https://stat.gov.pl/kalendarz-roczny/']);
    expect(out.map((x) => x.date)).toEqual(['2026-06-10', '2026-06-25', '2026-06-30', '2026-07-01']);
    expect(out.every((x) => x.date >= '2026-06-10' && x.date <= '2026-07-01')).toBe(true);
  });
  it('domyślnie ahead = 21', async () => {
    const out: Item[] = await cal.loadYearCalendar(async () => html, { now: new Date('2026-06-10T08:00:00Z') });
    expect(out.at(-1)?.date).toBe('2026-07-01');
  });
  it('błąd sieci → pusta lista, bez wyjątku (także brak strony)', async () => {
    await expect(cal.loadYearCalendar(async () => { throw new Error('sieć'); }, { now: new Date('2026-06-10T08:00:00Z') })).resolves.toEqual([]);
    await expect(cal.loadYearCalendar(async () => null, { now: new Date('2026-06-10T08:00:00Z') })).resolves.toEqual([]);
    await expect(pre.loadPlannedPremieres(() => Promise.reject(new Error('sieć')), { indicators, variables }, { now: new Date('2026-06-10T08:00:00Z') })).resolves.toEqual([]);
  });
});

describe('W40-S06 zapowiedzi w księdze kalendarium', () => {
  const items: Item[] = cal.parseYearCalendar(html, 2026);
  it('„Bezrobocie rejestrowane …” pasuje do wskaźnika bezrobocia, „Pogłowie świń …” do niczego', () => {
    const unemployment = pre.matchPublication(find(items, /^Bezrobocie rejestrowane/), { indicators, variables });
    expect(unemployment?.main).toContain('unemployment-rate');
    expect(unemployment?.library).toEqual([1]);
    expect(pre.matchPublication(find(items, /^Pogłowie świń/), { indicators, variables })).toBeNull();
  });
  it('zapowiedzi trafiają do księgi jako planned z datą; dwa przebiegi dają jeden wpis', async () => {
    const now = new Date('2026-06-10T08:00:00Z');
    const run = () => pre.loadPlannedPremieres(async () => html, { indicators, variables }, { now });
    const first = await run();
    expect(first.map((p: { date: string }) => p.date)).toContain('2026-06-25');
    let l = pre.updateLedger(null, { today: '2026-06-10', premieres: first, factsOf: () => old });
    l = pre.updateLedger(l, { today: '2026-06-10', premieres: await run(), factsOf: () => old });
    const same = l.entries.filter((e: Item) => e.date === '2026-06-25' && /^Bezrobocie/.test(e.title));
    expect(same).toHaveLength(1);
    expect(same[0].library).toEqual([{ id: 1, state: 'planned', base: 2024 }]);
  });
  it('ta sama publikacja z podstrony dnia (inny link) nie tworzy drugiego wpisu i idzie dalej ścieżką jak dziś', async () => {
    const planned = await pre.loadPlannedPremieres(async () => html, { indicators, variables }, { now: new Date('2026-06-10T08:00:00Z') });
    let l = pre.updateLedger(null, { today: '2026-06-10', premieres: planned, factsOf: () => old });
    const day = pre.findPremieres([{ date: '2026-06-25', title: 'Bezrobocie rejestrowane 1 kwartał 2026 r.', href: '/obszary-tematyczne/rynek-pracy/bezrobocie,4,1.html' }], { indicators, variables });
    l = pre.updateLedger(l, { today: '2026-06-25', premieres: day, factsOf: () => old });
    const same = l.entries.filter((e: Item) => e.date === '2026-06-25' && /^Bezrobocie/.test(e.title));
    expect(same).toHaveLength(1);
    expect(same[0].library[0].state).toBe('waiting');
  });
});
