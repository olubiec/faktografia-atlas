import { describe, expect, it } from 'vitest';
import { parseCheckedUrls, parseDoneDates, pickDailyBatch, renderIssueBody } from '../../src/core/seo/daily-batch';
import { hotNote, hotTopics, hotUrls, type HotInput } from '../../src/core/seo/hot-pages';
import type { PublicCalendar } from '../../src/core/facts/calendar-public';

const S = 'https://faktografia.eu';
const indicators = [
  { id: 'population', name: 'Ludność ogółem', group: 'Ludność' },
  { id: 'median-age', name: 'Mediana wieku', group: 'Ludność' },
  { id: 'unemployment-rate', name: 'Stopa bezrobocia rejestrowanego (%)', group: 'Praca' },
  { id: 'forest-cover', name: 'Lesistość (%)', group: 'Środowisko' },
];
const many = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${S}${prefix}${i}`);
// mapa strony: dużo stron ważniejszych (główna, województwa, powiaty) i rankingi wskaźników
const sitemap = [
  `${S}/`,
  ...many('/wojewodztwo/w', 16),
  ...many('/powiat/p', 30),
  `${S}/ranking/ludnosc-ogolem/wojewodztwa`,
  `${S}/ranking/ludnosc-ogolem/powiaty`,
  `${S}/ranking/ludnosc-ogolem/gminy`,
  `${S}/ranking/mediana-wieku/wojewodztwa`,
  `${S}/ranking/mediana-wieku/powiaty`,
  `${S}/ranking/stopa-bezrobocia-rejestrowanego/wojewodztwa`,
  `${S}/ranking/stopa-bezrobocia-rejestrowanego/powiaty`,
  `${S}/ranking/stopa-bezrobocia-rejestrowanego/gminy`,
  `${S}/ranking/stopa-bezrobocia-rejestrowanego/gminy/mazowieckie`,
  `${S}/nowe-dane/unemployment-rate-2025`,
  `${S}/ranking/lesistosc/wojewodztwa`,
  `${S}/ranking/lesistosc/powiaty`,
];
const empty: PublicCalendar = { planned: [], done: [] };
const base = (over: Partial<HotInput>): HotInput => ({ now: new Date('2026-12-14T12:00:00Z'), calendar: empty, peaks: [], trendBoost: {}, indicators, ...over });
const isRanking = (id: string) => (u: string) => u.includes(`/ranking/${id}/`);

describe('W40-S05 gorące tematy na liście dnia', () => {
  it('premiera sprzed 3 dni → ranking tego wskaźnika jest pierwszy, przed ważniejszymi grupami', () => {
    const calendar = { planned: [], done: [{ date: '2026-12-11', name: 'Lesistość', id: 'forest-cover', year: 2025 }, { date: '2026-12-11', name: 'x', id: 'b123', year: 2025 }] };
    const topics = hotTopics(base({ calendar }));
    expect(topics).toEqual([{ indicatorId: 'forest-cover', score: 3, reason: [{ kind: 'premiera', date: '2026-12-11' }] }]);
    const hot = hotUrls(topics, sitemap, indicators);
    const batch = pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot });
    expect(batch[0]).toMatch(/\/ranking\/lesistosc\//);
    expect(batch).toHaveLength(10);
    expect(batch.filter(isRanking('lesistosc'))).toHaveLength(2);
    // bez gorących pierwsza jest strona główna
    expect(pickDailyBatch({ urls: sitemap, date: '2026-12-14' })[0]).toBe(`${S}/`);
    // premiera sprzed 10 dni już nie jest gorąca
    expect(hotTopics(base({ calendar: { planned: [], done: [{ date: '2026-12-04', name: 'L', id: 'forest-cover', year: 2025 }] } }))).toEqual([]);
  });

  it('zapowiedź za 10 dni → ranking na liście; za 30 dni → nie', () => {
    const matchPlanned = (p: { title: string }) => (/bezrobocie/i.test(p.title) ? ['unemployment-rate'] : []);
    const planned = (date: string) => ({ planned: [{ date, title: 'Bezrobocie rejestrowane', href: 'https://stat.gov.pl/x' }, { date, title: 'Pogłowie świń', href: 'https://stat.gov.pl/y' }], done: [] });
    const soon = hotTopics(base({ calendar: planned('2026-12-24'), matchPlanned }));
    expect(soon.map((t) => [t.indicatorId, t.score])).toEqual([['unemployment-rate', 2]]);
    const hot = hotUrls(soon, sitemap, indicators);
    expect(hot).toContain(`${S}/nowe-dane/unemployment-rate-2025`);
    const batch = pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot });
    expect(batch.some(isRanking('stopa-bezrobocia-rejestrowanego'))).toBe(true);
    const late = hotTopics(base({ calendar: planned('2027-01-13'), matchPlanned }));
    expect(late).toEqual([]);
    expect(pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot: hotUrls(late, sitemap, indicators) }).some(isRanking('stopa-bezrobocia-rejestrowanego'))).toBe(false);
  });

  it('szczyt za 20 dni → rankingi grupy; najwyżej hotSlots gorących, reszta z rotacji (razem ≤ 10)', () => {
    const peaks = [{ date: '01-03', group: 'Ludność', label: 'Szczyt ludności' }];
    const topics = hotTopics(base({ peaks, trendBoost: { Praca: 1.3, Transport: 1 } }));
    expect(topics.map((t) => t.indicatorId).sort()).toEqual(['median-age', 'population', 'unemployment-rate']);
    const hot = hotUrls(topics, sitemap, indicators);
    expect(hot.filter(isRanking('ludnosc-ogolem'))).toHaveLength(2);
    const batch = pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot, hotSlots: 3 });
    expect(batch.length).toBeLessThanOrEqual(10);
    expect(batch).toHaveLength(10);
    expect(batch.slice(0, 3).every((u) => hot.includes(u))).toBe(true);
    expect(batch.slice(3).filter((u) => hot.includes(u))).toEqual([]);
    expect(batch[3]).toBe(`${S}/`);
    expect(pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot }).slice(0, 5).every((u) => hot.includes(u))).toBe(true);
    // szczyt za 40 dni nie jest gorący
    expect(hotTopics(base({ peaks: [{ date: '01-23', group: 'Ludność', label: 'x' }] }))).toEqual([]);
    expect(hotNote(topics, indicators)).toMatch(/^Na czasie: .*ludność – szczyt 03\.01/);
  });

  it('odhaczony gorący adres wraca tylko z lastmod późniejszym niż data odhaczenia', () => {
    const url = `${S}/ranking/lesistosc/wojewodztwa`;
    const hot = [url];
    const done = [url];
    const doneDates = new Map([[url, '2026-12-10']]);
    const pick = (lm: string) => pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot, done, doneDates, lastmod: new Map([[url, lm]]) });
    expect(pick('2026-12-12T08:00:00Z')).toContain(url);
    expect(pick('2026-12-12T08:00:00Z')[0]).toBe(url);
    expect(pick('2026-12-10')).not.toContain(url);
    expect(pick('2026-12-01')).not.toContain(url);
    expect(pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot, done, doneDates })).not.toContain(url);
    // wpis bez daty = odhaczony bardzo dawno
    expect(pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot, done, lastmod: new Map([[url, '2026-01-01']]) })).toContain(url);
  });

  it('bez hot pickDailyBatch daje ten sam wynik co dziś (3 daty)', () => {
    for (const date of ['2026-11-29', '2026-12-14', '2027-03-01']) {
      const now = pickDailyBatch({ urls: sitemap, date, done: [`${S}/`] });
      expect(pickDailyBatch({ urls: sitemap, date, done: [`${S}/`], hot: [] })).toEqual(now);
      expect(now[0]).toBe(`${S}/wojewodztwo/w${(dayOf(date) * 10) % 16}`);
    }
  });

  it('parseCheckedUrls czyta zapis z datą i bez daty; Zrobione dostaje datę przeniesienia', () => {
    const body = ['- [x] https://faktografia.eu/a · 2026-12-13', '', '## Zrobione', '', '- [x] https://faktografia.eu/b', '- [x] https://faktografia.eu/c · 2026-12-01'].join('\n');
    expect(parseCheckedUrls(body)).toEqual([`${S}/a`, `${S}/b`, `${S}/c`]);
    const dates = parseDoneDates([body, `- [x] ${S}/d`, `## Zrobione\n- [x] ${S}/c · 2026-12-05`], '2026-12-14');
    expect(Object.fromEntries(dates)).toEqual({ [`${S}/a`]: '2026-12-13', [`${S}/b`]: '', [`${S}/c`]: '2026-12-05', [`${S}/d`]: '2026-12-14' });
    const out = renderIssueBody([], '2026-12-14', [...dates.keys()], undefined, { doneDates: dates, note: 'Na czasie: praca – dane GUS 11.12' });
    expect(out).toContain(`- [x] ${S}/d · 2026-12-14`);
    expect(out).toMatch(new RegExp(`- \\[x\\] ${S}/b$`, 'm'));
    expect(out.indexOf('Na czasie: praca')).toBeLessThan(out.indexOf('Lista na'));
    expect(parseCheckedUrls(out).sort()).toEqual([`${S}/a`, `${S}/b`, `${S}/c`, `${S}/d`]);
  });

  it('adres gminy (/ranking/…/gminy) nie trafia na listę, nawet gdy temat jest gorący', () => {
    const topics = hotTopics(base({ trendBoost: { Praca: 1.5 } }));
    const hot = hotUrls(topics, sitemap, indicators);
    expect(hot.some((u) => /gmin/.test(u))).toBe(false);
    const forced = pickDailyBatch({ urls: sitemap, date: '2026-12-14', hot: [`${S}/ranking/stopa-bezrobocia-rejestrowanego/gminy`, ...hot], limit: 1000 });
    expect(forced.some((u) => /gmin/.test(u))).toBe(false);
  });
});

function dayOf(date: string): number {
  return Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);
}

describe('W40-S05 data odhaczenia w starszym zgłoszeniu', () => {
  it('odhaczenie na liście starszego duplikatu dostaje dzień jego listy, nie dzisiejszy; najnowsza lista – dzisiejszy', () => {
    const old = renderIssueBody([`${S}/ranking/lesistosc/powiaty`], '2026-12-01').replace('- [ ]', '- [x]');
    const current = renderIssueBody([`${S}/nowy`], '2026-12-13').replace('- [ ]', '- [x]');
    const dates = parseDoneDates([current, old], '2026-12-14');
    expect(dates.get(`${S}/ranking/lesistosc/powiaty`)).toBe('2026-12-01');
    expect(dates.get(`${S}/nowy`)).toBe('2026-12-14');
    const back = pickDailyBatch({
      urls: [`${S}/ranking/lesistosc/powiaty`],
      date: '2026-12-14',
      hot: [`${S}/ranking/lesistosc/powiaty`],
      done: [`${S}/ranking/lesistosc/powiaty`],
      doneDates: dates,
      lastmod: new Map([[`${S}/ranking/lesistosc/powiaty`, '2026-12-05']]),
    });
    expect(back).toEqual([`${S}/ranking/lesistosc/powiaty`]);
  });
});
