import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import { updateMonthly } from '../../scripts/data/fetch-monthly.mjs';
import { isMonthVariable, KEEP, monthlyChanged, monthlyProblems, MONTHS, monthVariable, nextPeriod } from '../../scripts/data/monthly-lib.mjs';
import { auditPages, readPage } from '../../src/core/seo/audit';
import { priorityOf } from '../../src/core/seo/daily-batch';
import { indicatorOfUrl, type HotIndicator } from '../../src/core/seo/hot-pages';
import { buildMonthlySite, monthlyRows, monthlySentences, monthName, type MonthlyContext, type MonthlyFile } from '../../src/core/seo/monthly-page';
import { everydayFacts } from '../../src/core/seo/place-lead';
import { rankingHeadings } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';

// Pakiet 3 (docs/SEO.md D23): bezrobocie co miesiąc. BDL udaje fetchFn, wartości są zmyślone, bez sieci.
type Unit = SlugUnit & { bdlId: string };
const units = JSON.parse(readFileSync('public/data/units.json', 'utf8')) as Unit[];
const byLevel = { 2: units.filter((u) => u.level === 'woj'), 5: units.filter((u) => u.level === 'pow') } as Record<number, Unit[]>;

/** Udawane BDL: miesiące do `last` włącznie; `fail` podmienia nazwę zmiennej. */
function fakeBdl(last: string, { wrongName = false, scale = 1 } = {}) {
  const urls: string[] = [];
  const fetchFn = async (href: string) => {
    urls.push(href);
    const url = new URL(href);
    const id = Number(/(\d{6})/.exec(url.pathname)![1]);
    const month = id - monthVariable(1) + 1;
    if (url.pathname.includes('/variables/')) return reply({ id, n1: wrongName ? 'liczba bezrobotnych' : 'stopa bezrobocia rejestrowanego', n2: MONTHS[month - 1] });
    const years = url.searchParams.get('year') ? [Number(url.searchParams.get('year'))] : [2024, 2025, 2026];
    const values = years.filter((y) => `${y}-${String(month).padStart(2, '0')}` <= last);
    const list = byLevel[Number(url.searchParams.get('unit-level'))]!;
    return reply({ results: list.map((u, i) => ({ id: u.bdlId, values: values.map((y) => ({ year: String(y), val: (2 + (i % 90) / 10 + (y - 2024) / 10) * scale, attrId: 1 })) })) });
  };
  const reply = (json: unknown) => ({ ok: true, status: 200, statusText: 'OK', json: async () => json });
  return { urls, options: { fetchFn, sleepFn: async () => {}, intervalMs: 0 } };
}
const run = (bdl: ReturnType<typeof fakeBdl>, before: MonthlyFile | null, full = false) =>
  updateMonthly({ before, units, clientId: 'KLUCZ', full, options: bdl.options, fetchedAt: '2026-12-24T01:00:00Z' }) as Promise<MonthlyFile | null>;

describe('1. Robot', () => {
  it('numery i nazwy miesięcy: styczeń 461680, grudzień 461691; po grudniu styczeń', () => {
    expect([monthVariable(1), monthVariable(12)]).toEqual([461680, 461691]);
    expect(isMonthVariable({ n1: 'grudzień', n2: 'stopa bezrobocia rejestrowanego' }, 12)).toBe(true);
    expect(isMonthVariable({ n1: 'grudzień', n2: 'stopa napływu' }, 12)).toBe(false);
    expect([nextPeriod('2026-11'), nextPeriod('2026-12')]).toEqual(['2026-12', '2027-01']);
  });

  it('pierwsze pobranie: 14 kolejnych miesięcy do ostatniego opublikowanego, bez gmin', async () => {
    const file = (await run(fakeBdl('2026-10'), null))!;
    expect(file.periods).toHaveLength(KEEP);
    expect([file.periods[0], file.periods.at(-1)]).toEqual(['2025-09', '2026-10']);
    expect(Object.keys(file.values)).toHaveLength(396);
    expect(monthlyProblems(file, units)).toEqual([]);
  });

  it('zwykła noc: jedno zapytanie i null, gdy GUS nic nie dodał; nowy miesiąc dopisuje tylko jego zmienną', async () => {
    const file = (await run(fakeBdl('2026-10'), null))!;
    const quiet = fakeBdl('2026-10');
    expect(await run(quiet, file)).toBeNull();
    expect(quiet.urls).toHaveLength(1);
    const fresh = fakeBdl('2026-11');
    const next = (await run(fresh, file))!;
    expect(next.periods.at(-1)).toBe('2026-11');
    expect(next.periods).toHaveLength(KEEP);
    expect(next.values['12']!.at(-2)).toBe(file.values['12']!.at(-1));
    expect(fresh.urls.length).toBeLessThanOrEqual(6);
    expect(monthlyChanged(file, next)).toBe(true);
    expect(monthlyChanged(file, { ...file, fetchedAt: 'inna' })).toBe(false);
  });

  it('zła zmienna przerywa pobranie; podejrzane liczby są zgłaszane', async () => {
    await expect(run(fakeBdl('2026-10', { wrongName: true }), null)).rejects.toThrow('nie stopa bezrobocia');
    expect(monthlyProblems(await run(fakeBdl('2026-10', { scale: 10 }), null), units).join()).toContain('spoza zakresu');
    expect(monthlyProblems(null, units)).toEqual(['brak pełnego miesiąca']);
  });

  it('workflow: osobny krok przed zapisem, plik w commicie, zapis także bez nowych danych rocznych', () => {
    const yml = readFileSync('.github/workflows/fetch-data.yml', 'utf8');
    const at = (t: string) => yml.indexOf(t);
    expect(at('node scripts/data/fetch-monthly.mjs')).toBeGreaterThan(0);
    expect(at('node scripts/data/fetch-monthly.mjs')).toBeLessThan(at('id: push'));
    expect(yml).toContain('git add public/data/monthly/');
    expect(yml).toContain("(steps.fetch.outcome == 'skipped' && steps.monthly.outputs.changed == 'true')");
  });
});

const ctx: MonthlyContext = { units, paths: buildUnitPaths(units), headings: rankingHeadings(units), yearly: { woj: '/ranking/x/wojewodztwa', pow: '/ranking/x/powiaty' } };

describe('2. Strony', () => {
  it('tytuł z miesiącem, odpowiedź na początku, filtr, zmiany w miesiąc i w rok; audyt bez błędów strony', async () => {
    const file = (await run(fakeBdl('2026-11'), null))!;
    const [pow, woj] = buildMonthlySite(file, ctx, { css: ['/a.css'] });
    expect(pow!.path).toBe('/bezrobocie/powiaty');
    expect(pow!.title).toBe('Bezrobocie w powiatach – listopad 2026 (GUS)');
    expect(woj!.title).toBe('Bezrobocie w województwach – listopad 2026 (GUS)');
    const rows = monthlyRows(file, 'pow', ctx);
    expect(pow!.lead[0]).toMatch(/^Najwyższe bezrobocie w końcu listopada 2026: /);
    expect(pow!.lead[0]).toContain(`${String(rows.at(-1)!.value.toFixed(1)).replace('.', ',')}`);
    expect(rows).toHaveLength(380);
    expect(rows[0]!.year).toBe(0.1);
    expect(pow!.html.match(/<tr data-w=/g)).toHaveLength(380);
    expect(pow!.html).toContain('"temporalCoverage":"2026-11"');
    expect(woj!.html).not.toContain('id="filtr"');
    for (const p of [pow!, woj!]) {
      expect(p.description.length).toBeGreaterThanOrEqual(70);
      expect(p.description.length).toBeLessThanOrEqual(160);
      expect(p.html.match(/<h1/g)).toHaveLength(1);
    }
    const urls = [pow!, woj!].map((p) => `https://faktografia.eu${p.path}`);
    const own = auditPages([pow!, woj!].map((p) => readPage(p.path, p.html)), urls).filter((i) => i.level === 'error' && !/link/.test(i.code));
    expect(own).toEqual([]);
  });

  it('bez pliku robota nie ma stron; brak roku wcześniej = kreska zamiast zmyślonej zmiany', async () => {
    expect(buildMonthlySite(null, ctx, { css: [] })).toEqual([]);
    const file = (await run(fakeBdl('2026-11'), null))!;
    const short = { ...file, periods: file.periods.slice(-1), values: Object.fromEntries(Object.entries(file.values).map(([t, r]) => [t, r.slice(-1)])) };
    const page = buildMonthlySite(short, ctx, { css: [] })[0]!;
    expect(page.rows.every((r) => r.month === null && r.year === null)).toBe(true);
    expect(page.html).toContain('<td>–</td>');
    expect(page.lead.join(' ')).not.toContain('Od końca');
  });

  it('strona powiatu dostaje najnowszy miesiąc zamiast rocznej wartości', async () => {
    const sentence = monthlySentences((await run(fakeBdl('2026-11'), null))!, ctx).get('1206')!;
    expect(sentence).toMatch(/^Bezrobocie: [\d,]+\s% \(koniec listopada 2026\) – \d+\. miejsce na 380 powiatów, licząc od najniższego; rok wcześniej [\d,]+\s%\.$/u);
    const items = [{ indicatorId: 'avg-wage', value: 8000, year: 2025 }, { indicatorId: 'unemployment-rate', value: 5, year: 2025 }];
    expect(everydayFacts('pow', items, sentence)[1]).toBe(sentence);
    expect(everydayFacts('gmi', items, sentence)).toEqual([]);
  });

  it('miesiące po polsku; adres trafia na listę dnia i do gorącego tematu bezrobocia', () => {
    expect([monthName('2026-05'), monthName('2026-05', 1), monthName('2026-05', 2)]).toEqual(['maj 2026', 'maja 2026', 'maju 2026']);
    expect(priorityOf('https://faktografia.eu/bezrobocie/powiaty')).toBe(3);
    expect(indicatorOfUrl('https://faktografia.eu/bezrobocie/powiaty', indicatorsData as HotIndicator[])).toBe('unemployment-rate');
  });
});
