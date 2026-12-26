import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import indicatorsData from '../../config/indicators.json';
import listsConfig from '../../config/lists.json';
import type { IndicatorValues } from '../../src/core/profile/profile';
import { areasSection, scaleBlock, trendSection } from '../../src/core/seo/background-html';
import { aboutSection, leadersSection } from '../../src/core/seo/list-extras';
import { buildListPages, type DiscoverContext } from '../../src/core/seo/list-page';
import { everydayFacts } from '../../src/core/seo/place-lead';
import { compareSection, compareTable } from '../../src/core/seo/place-compare';
import { finderData, finderForm, withPlace } from '../../src/core/seo/place-finder';
import { bareChange, baseYear, changeHeader, rankingBackground, trendSentences } from '../../src/core/seo/ranking-background';
import type { RankingContext } from '../../src/core/seo/ranking-page';
import { buildRankingSite, rankingHeadings } from '../../src/core/seo/ranking-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import type { PageProfile } from '../../src/core/seo/unit-page';
import { typicalValues } from '../../src/core/seo/unit-rows';

// Strony, na które ludzie trafiają z Google (docs/SEO.md D24): swoje miejsce, skala, zmiana w czasie, województwa, porównania.
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const units = read('public/data/units.json') as SlugUnit[];
const indicators = indicatorsData as (RankingContext['indicators'][number] & { group: string })[];
const paths = buildUnitPaths(units);
const headings = rankingHeadings(units);
const jobless = read('public/data/values/unemployment-rate.json') as IndicatorValues;
const income = read('public/data/values/income-per-capita.json') as IndicatorValues;
const base = { units, headings, pathByTeryt: paths.pathByTeryt, voivodeship: null };
const ASSETS = { css: [] };

/** Najmniejszy DOM, którego potrzebuje public/place-finder.js (repo nie ma jsdom). */
class El {
  children: El[] = []; className = ''; hidden = true; href = ''; type = ''; value = ''; own = '';
  on: Record<string, (e?: unknown) => void> = {};
  constructor(public tag: string) {}
  get textContent(): string { return this.own + this.children.map((c) => c.textContent).join(' '); }
  set textContent(v: string) { this.children = []; this.own = v; }
  appendChild(c: El) { this.children.push(c); }
  addEventListener(type: string, fn: () => void) { this.on[type] = fn; }
  click() { this.on.click!(); }
  all(tag: string): El[] { return this.children.flatMap((c) => [...(c.tag === tag ? [c] : []), ...c.all(tag)]); }
}
const middle = (xs: number[]) => { const s = xs.sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2; };

/** Mała Polska: 3 województwa po 2 powiaty, łatwe liczby. */
const small = units.filter((u) => u.level === 'pow' && ['02', '04', '06'].includes(u.teryt.slice(0, 2))).filter((u, _, all) => all.filter((x) => x.teryt.slice(0, 2) === u.teryt.slice(0, 2)).indexOf(u) < 2);
const toy = (rows: (number | null)[][], years: number[]): IndicatorValues => ({ indicatorId: 'x', years, fetchedAt: '2026-12-01T00:00:00Z', values: Object.fromEntries(small.map((u, i) => [u.teryt, rows[i]!])) }) as unknown as IndicatorValues;
const toyUnits = [...small, ...units.filter((u) => u.level === 'woj')];

describe('1. Tło rankingu: skala, zmiana, województwa', () => {
  const v = toy([[10, 12], [20, 14], [30, 33], [40, 36], [50, 50], [60, 50]], [2015, 2025]);
  const b = rankingBackground({ ...base, units: toyUnits, values: v, level: 'pow', year: 2025, ind: { unit: '%', higherIsBetter: null } })!;

  it('najmniej, typowo i najwięcej; remis podaje liczbę miejsc zamiast jednej nazwy', () => {
    expect(b.low.place?.teryt).toBe(small[0]!.teryt);
    expect(b.typical).toMatch(/^34,5/);
    expect(b.high).toMatchObject({ place: null, count: 2 });
    expect(scaleBlock(b)).toContain('2 powiaty');
    expect(scaleBlock(b)).toContain('typowy powiat');
  });

  it('zdania o zmianie: typowa wartość wtedy i teraz, ile wzrosło i spadło (bez zmian nie liczy się nigdzie)', () => {
    const [typical, moved] = trendSentences(b);
    expect(typical).toMatch(/^Typowy powiat: 35,0\s% w 2015 r\. i 34,5\s% w 2025 r\. \(−0,5 pkt proc\.\)\.$/);
    expect(moved).toBe('Wartość wzrosła w 2, a spadła w 3 z 6 porównanych powiatów.');
  });

  it('różnica zgadza się z pokazanymi liczbami po zaokrągleniu', () => {
    const r = rankingBackground({ ...base, units: toyUnits, values: toy(small.map(() => [11.64, 7.25]), [2015, 2025]), level: 'pow', year: 2025, ind: { unit: '%', higherIsBetter: false } })!;
    const [from, to, diff] = trendSentences(r)[0]!.match(/\d+,\d(?= ?\u00a0?(?:%|pkt))/g)!.map((x) => Math.round(Number(x.replace(',', '.')) * 10));
    expect(from! - to!).toBe(diff);
  });

  it('kwoty mają uwagę o inflacji, a wartości ujemne nie dostają pasków', () => {
    const zl = rankingBackground({ ...base, units: toyUnits, values: v, level: 'pow', year: 2025, ind: { unit: 'zł', higherIsBetter: true } })!;
    expect(trendSentences(zl).at(-1)).toBe('Kwoty nie uwzględniają inflacji.');
    expect(trendSection(zl)).toContain('style="width:');
    const minus = rankingBackground({ ...base, units: toyUnits, values: toy(small.map(() => [-3, -5]), [2015, 2025]), level: 'pow', year: 2025, ind: { unit: 'na 1000', higherIsBetter: true } })!;
    expect(trendSection(minus)).not.toContain('style="width:');
  });

  it('województwa według typowej wartości, z najwyższą i najniższą w każdym; bez nich w rankingu jednego województwa', () => {
    expect(b.areas.map((x) => x.place.teryt)).toEqual(['06', '04', '02']);
    expect(b.areas[2]).toMatchObject({ high: { place: { teryt: small[1]!.teryt } }, low: { place: { teryt: small[0]!.teryt } } });
    expect(areasSection(b).match(/<tr>/g)).toHaveLength(4);
    const one = rankingBackground({ ...base, units: toyUnits, values: v, voivodeship: '02', level: 'pow', year: 2025, ind: { unit: '%', higherIsBetter: null } })!;
    expect(areasSection(one)).toBe('');
  });

  it('rok bazowy wymaga danych 90% jednostek i 3 lat odstępu; bez niego nie ma sekcji o zmianie', () => {
    const teryts = small.map((u) => u.teryt);
    expect(baseYear(toy(small.map((_, i) => [i ? 1 : null, 1, 1]), [2015, 2016, 2025]), teryts, 2025)).toBe(2016);
    expect(baseYear(toy(small.map(() => [1, 1]), [2023, 2025]), teryts, 2025)).toBeNull();
    expect(trendSection({ ...b, trend: null })).toBe('');
  });

  it('kolumna w tabeli: sama liczba, jednostka w nagłówku', () => {
    expect(['−3,0 pkt proc.', '+306,0 na 10 tys.', '+41 na 1000', '+108,1%'].map(bareChange)).toEqual(['−3,0', '+306,0', '+41', '+108,1%']);
    expect(changeHeader(2015, '%')).toBe('zmiana od 2015 r. (pkt proc.)');
    expect(changeHeader(2015, 'zł')).toBe('zmiana od 2015 r.');
  });
});

describe('2. „Znajdź swoją gminę”', () => {
  const data = finderData({ ...base, values: income, level: 'gmi', year: 2025, ind: { unit: 'zł', higherIsBetter: true } });

  it('plik ma każdą gminę z danymi, także te, których nie ma w skróconej tabeli', () => {
    expect(data.rows.length).toBe(units.filter((u) => u.level === 'gmi' && typeof income.values[u.teryt]?.[income.years.indexOf(2025)] === 'number').length);
    expect(data.rows.some((r) => r[4] > 1000 && r[4] < 1500)).toBe(true);
    expect(data.rows.every((r) => r[2].startsWith('/'))).toBe(true);
  });

  const open = async (hash = '') => {
    const [input, list, out, form] = [new El('input'), new El('ul'), new El('div'), new El('form')];
    const calls: string[] = [];
    Object.assign(form, { elements: { miejsce: input }, querySelector: (q: string) => (q === 'ul' ? list : out), getAttribute: (n: string) => (n === 'data-level' ? 'gmi' : '/x/miejsca.json') });
    runInNewContext(readFileSync('public/place-finder.js', 'utf8'), {
      document: { getElementById: () => form, createElement: (t: string) => new El(t) },
      window: { addEventListener: () => undefined },
      location: { hash },
      fetch: async (u: string) => { calls.push(u); return { ok: true, json: async () => structuredClone(data) }; },
    });
    const settle = () => new Promise((r) => setTimeout(r, 20));
    await settle();
    const type = async (value: string) => { input.value = value; input.on.input!(); await settle(); };
    return { form, list, out, calls, type };
  };

  it('formularz pokazuje dopiero skrypt, a dane wczytują się po wpisaniu nazwy', async () => {
    expect(finderForm('pow', '/a.json')).toContain('hidden');
    const { form, list, out, calls, type } = await open();
    expect(form.hidden).toBe(false);
    expect(calls).toEqual([]);
    await type('goleniow');
    expect(calls).toEqual(['/x/miejsca.json']);
    list.all('button')[0]!.click();
    const row = data.rows.find((r) => r[1] === 'Gmina Goleniów')!;
    expect(out.textContent).toContain(row[3]);
    expect(out.textContent).toContain(`${row[4]}. miejsce na ${data.rows.length} w Polsce`);
    expect(out.textContent).toContain('typowej gminie');
    expect(out.all('a')[0]!.href).toBe('/gmina/goleniow');
  });

  it('adres z gminą od razu pokazuje jej wynik; nieznana nazwa daje komunikat', async () => {
    const row = data.rows[1200]!;
    const { out, type } = await open(withPlace('', row[0]));
    expect(out.textContent).toContain(row[1]);
    await type('qqqq');
    expect(out.textContent).toBe('Nie ma takiej nazwy w tym rankingu.');
  });
});

describe('3. Strona rankingu', () => {
  const ctx: RankingContext = { units, paths, headings, indicators: indicators.filter((i) => i.id === 'income-per-capita'), explanations: [], indexGminy: false };
  const site = buildRankingSite({ 'income-per-capita': income }, ctx, ASSETS);
  const at = (end: string) => site.find((p) => p.path.endsWith(end))!;

  it('plik wyszukiwarki tylko dla rankingów ogólnopolskich; ranking w województwie używa tego samego', () => {
    expect(site.filter((p) => p.finder).map((p) => p.path.split('/').at(-1))).toEqual(['powiaty', 'gminy']);
    expect(at('/gminy/zachodniopomorskie').html).toContain(`data-file="${at('/gminy').path}/miejsca.json"`);
    expect(at('/wojewodztwa').html).not.toContain('id="znajdz"');
  });

  it('długa tabela stoi na końcu, a przycisk prowadzi do niej; 16 województw jest przed objaśnieniami', () => {
    const long = at('/powiaty').html;
    expect(long).toContain('href="#tabela"');
    expect(long.indexOf('id="pytania"')).toBeLessThan(long.indexOf('id="tabela"'));
    const woj = at('/wojewodztwa').html;
    expect(woj.indexOf('id="tabela"')).toBeLessThan(woj.indexOf('id="zmiana"'));
    expect(woj).toMatch(/<small>\+\d/);
  });
});

describe('4. Zestawienia', () => {
  const ctx = { units, paths, headings, indicators, explanations: [{ indicatorId: 'income-per-capita', short: 'Kasa gminy <b>.' }], values: { 'income-per-capita': income, population: read('public/data/values/population.json') }, lists: listsConfig, relativeChangeUnits: ['osoba', 'zł'], boundaryJump: 0.1 } as unknown as DiscoverContext;
  const pages = buildListPages(listsConfig.lists.find((l) => l.slug === 'najbogatsze-gminy') as Parameters<typeof buildListPages>[0], ctx);

  it('strona 1: objaśnienie, wyszukiwarka i lider każdego województwa; dalsze strony bez powtórek', () => {
    const [first, second] = pages;
    expect(first!.leaders).toHaveLength(16);
    expect(first!.leaders[0]).toMatchObject({ rank: 1, name: first!.rows[0]!.name, value: first!.rows[0]!.value });
    expect(first!.finder).toMatch(/\/gminy\/miejsca\.json$/);
    expect(aboutSection(first!.about)).toContain('Kasa gminy &lt;b&gt;.');
    expect(leadersSection(first!.leaders).match(/<li/g)).toHaveLength(16);
    expect([second!.about, second!.leaders, second!.finder]).toEqual([null, [], null]);
  });
});

describe('5. Strony miejsc', () => {
  const profile = read('public/data/profiles/32.json') as PageProfile;
  const kids = units.filter((u) => u.parent === '3204').map((u) => ({ teryt: u.teryt, name: headings.get(u.teryt)!, path: paths.pathByTeryt.get(u.teryt)! }));

  it('powiat porównuje swoje gminy od największej; gmina i powiat z jedną gminą nie mają tabeli', () => {
    const t = compareTable('pow', kids, profile)!;
    expect(t.rows).toHaveLength(kids.length);
    const people = t.rows.map((r) => Number(r.values[0]!.replace(/\D/g, '')));
    expect(people).toEqual([...people].sort((a, b) => b - a));
    expect(compareSection(t)).toContain('Gminy obok siebie');
    expect(compareSection(t)).toContain(`href="${kids[0]!.path}"`);
    expect(compareTable('gmi', kids, profile)).toBeNull();
    expect(compareTable('pow', kids.slice(0, 1), profile)).toBeNull();
  });

  it('typowa wartość to mediana wszystkich jednostek poziomu w Polsce', () => {
    const t = typicalValues({ 'unemployment-rate': jobless }, units, indicators).get('pow:unemployment-rate')!;
    const i = jobless.years.indexOf(t.year);
    expect(t.value).toBeCloseTo(middle(units.filter((u) => u.level === 'pow').flatMap((u) => jobless.values[u.teryt]?.[i] ?? [])), 6);
  });

  it('gmina zaczyna od budżetu, mieszkań i bezrobotnych z miejscem w kraju; dane powiatu nie udają danych gminy', () => {
    const lead = everydayFacts('gmi', profile.units['3204023']!);
    expect(lead).toHaveLength(3);
    expect(lead[0]).toMatch(/^Dochody gminy: .+ na mieszkańca \(\d{4}\) – \d+\. miejsce na 2\s?479 gmin, licząc od najwyższych\.$/);
    expect(lead.join(' ')).not.toMatch(/pensja/i);
  });
});
