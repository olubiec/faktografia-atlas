import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as cal from '../../scripts/data/gus-calendar.mjs';
import * as pre from '../../scripts/data/premieres.mjs';

// W40-S06: kalendarz roczny GUS (stat.gov.pl/kalendarz-roczny) → zapowiedzi w księdze kalendarium.
const html = readFileSync('tests/fixtures/gus-calendar/kalendarz-roczny.html', 'utf8');
const indicators = JSON.parse(readFileSync('config/indicators.json', 'utf8'));
type Item = { date: string; title: string; href: string };

describe('W40-S06 parseYearCalendar', () => {
  const items: Item[] = cal.parseYearCalendar(html, 2026);

  it('czyta daty i tytuły z nagranej strony (rok z argumentu)', () => {
    const pop = items.find((x) => x.title.startsWith('Ludność. Stan i struktura'));
    expect(pop?.date).toBe('2026-04-29');
    expect(pop?.title).toBe('Ludność. Stan i struktura oraz ruch naturalny w przekroju terytorialnym w 2025 r. Stan w dniu 31 grudnia');
    expect(pop?.href).toMatch(/^https:\/\/stat\.gov\.pl\/obszary-tematyczne\/ludnosc\//);
    expect(items.find((x) => x.title === 'Bezrobocie rejestrowane 1 kwartał 2026 r.')?.date).toBe('2026-06-25');
    expect(items.find((x) => x.title === 'Turystyka w 2025 r.')?.date).toBe('2026-06-30');
    expect(items.find((x) => x.title.startsWith('Mały Rocznik'))?.date).toBe('2026-07-15');
    expect(cal.parseYearCalendar(html, 2027).find((x: Item) => x.title === 'Turystyka w 2025 r.')?.date).toBe('2027-06-30');
  });

  it('wiersz bez dnia albo z niepoprawnym dniem jest pomijany; encje i &#8203; są dekodowane', () => {
    const row = (title: string, day: string) => `<tr><td class="text-left"><div><a href="https://stat.gov.pl/x">${title}</a></div></td><td> ${day} </td></tr>`;
    const page = `<h2 class="month-02" data-name="month-02">Luty</h2><table class="nice-table">${row('Bez dnia', '')}${row('Zły dzień', '30')}${row('Tekst', 'abc')}${row('Turystyka&#8203; &amp; noclegi​', '3')}</table>`;
    expect(cal.parseYearCalendar(page, 2026)).toEqual([{ date: '2026-02-03', title: 'Turystyka & noclegi', href: 'https://stat.gov.pl/x' }]);
  });
});

describe('W40-S06 loadYearCalendar', () => {
  it('now = 10 czerwca, ahead = 21 → tylko pozycje 10.06–01.07', async () => {
    const urls: string[] = [];
    const out: Item[] = await cal.loadYearCalendar(async (u: string) => (urls.push(u), html), { now: new Date('2026-06-10T10:00:00Z'), ahead: 21 });
    expect(urls).toEqual([cal.YEAR_URL]);
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((x) => x.date >= '2026-06-10' && x.date <= '2026-07-01')).toBe(true);
    const dates = out.map((x) => x.date);
    expect(dates).toContain('2026-06-10');
    expect(dates).toContain('2026-07-01');
    expect(dates).not.toContain('2026-06-09');
    expect(dates).not.toContain('2026-07-02');
    expect(dates).toEqual([...dates].sort());
  });

  it('błąd sieci albo brak strony → pusta lista, bez wyjątku', async () => {
    const now = new Date('2026-06-10T10:00:00Z');
    await expect(cal.loadYearCalendar(async () => { throw new Error('sieć'); }, { now })).resolves.toEqual([]);
    await expect(cal.loadYearCalendar(async () => null, { now })).resolves.toEqual([]);
    await expect(cal.loadYearCalendar(() => { throw new Error('sync'); }, { now })).resolves.toEqual([]);
  });
});

describe('W40-S06 dopasowanie zapowiedzi', () => {
  it('„Bezrobocie rejestrowane …” pasuje do bezrobocia, „Pogłowie świń …” do niczego', () => {
    const items: Item[] = cal.parseYearCalendar(html, 2026);
    const unemp = items.find((x) => x.title.startsWith('Bezrobocie rejestrowane'));
    expect(pre.matchPublication(unemp, { indicators })?.main).toContain('unemployment-rate');
    expect(pre.matchPublication({ date: '2026-01-28', title: 'Pogłowie świń według stanu w grudniu 2025 r.', href: 'https://stat.gov.pl/p' }, { indicators })).toBeNull();
  });

  it('plannedPremieres bierze z kalendarza rocznego tylko pasujące pozycje', async () => {
    const out = await pre.plannedPremieres(async () => html, { indicators }, { now: new Date('2026-06-10T10:00:00Z') });
    expect(out.map((p: { title: string }) => p.title)).toContain('Bezrobocie rejestrowane 1 kwartał 2026 r.');
    expect(out.every((p: { main: string[]; library: number[] }) => p.main.length + p.library.length > 0)).toBe(true);
    await expect(pre.plannedPremieres(async () => { throw new Error('sieć'); }, { indicators })).resolves.toEqual([]);
  });
});

describe('W40-S06 księga: zapowiedzi', () => {
  const planned = { date: '2026-06-25', title: 'Bezrobocie rejestrowane 1 kwartał 2026 r.', href: 'https://stat.gov.pl/rok/bezrobocie', main: ['unemployment-rate'], library: [7] };
  const factsOf = () => ({ lastYear: 2024, niche: false });

  it('dwa przebiegi z tą samą zapowiedzią dają jeden wpis (stan planned)', () => {
    const one = pre.updateLedger({ entries: [] }, { today: '2026-06-10', premieres: [planned], factsOf });
    const two = pre.updateLedger(one, { today: '2026-06-11', premieres: [planned], factsOf });
    expect(two.entries).toHaveLength(1);
    expect(two.entries[0].library).toEqual([{ id: 7, base: 2024, state: 'planned' }]);
  });

  it('ten sam tytuł i data z innym adresem (kalendarium dnia) nie robi duplikatu; po premierze wpis idzie ścieżką jak dziś', () => {
    const one = pre.updateLedger({ entries: [] }, { today: '2026-06-10', premieres: [planned], factsOf });
    const daily = { ...planned, title: 'Bezrobocie  rejestrowane 1 kwartał 2026 r. ', href: 'https://stat.gov.pl/dzien/bezrobocie' };
    const two = pre.updateLedger(one, { today: '2026-06-25', premieres: [daily], factsOf });
    expect(two.entries).toHaveLength(1);
    expect(two.entries[0].library).toEqual([{ id: 7, base: 2024, state: 'waiting' }]);
    const three = pre.updateLedger(two, { today: '2026-06-26', premieres: [], factsOf: () => ({ lastYear: 2025, niche: false, doneOn: '2026-06-26' }) });
    expect(three.entries[0].library[0]).toMatchObject({ id: 7, state: 'downloaded' });
  });

  it('mergePremieres: zapowiedź o tym samym tytule i dniu co publikacja dnia nie jest dublowana', () => {
    const daily = { ...planned, href: 'https://stat.gov.pl/dzien/bezrobocie' };
    const other = { ...planned, date: '2026-06-30', title: 'Turystyka w 2025 r.' };
    expect(pre.mergePremieres([daily], [planned, other])).toEqual([daily, other]);
  });
});
