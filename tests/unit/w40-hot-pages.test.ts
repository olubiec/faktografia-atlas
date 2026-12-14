import { describe, expect, it } from 'vitest';
import { mergeCheckedOn, parseCheckedOn, parseCheckedUrls, pickDailyBatch, renderIssueBody } from '../../src/core/seo/daily-batch';
import { hotNote, hotSignals, hotTopics, hotUrls, type HotInput } from '../../src/core/seo/hot-pages';
import { rankingPath } from '../../src/core/seo/ranking-page';
import { matchPublication } from '../../scripts/data/premieres.mjs';

const S = 'https://faktografia.eu';
const NOW = new Date('2026-12-14T06:00:00Z');
const TODAY = '2026-12-14';

// Wycinek config/indicators.json (id, nazwa, opis, grupa jak w repo).
const indicators = [
  { id: 'population', name: 'Ludność ogółem', group: 'Ludność', description: 'Liczba ludności zamieszkującej daną jednostkę na koniec roku.' },
  { id: 'density', name: 'Gęstość zaludnienia (os./km²)', group: 'Ludność', description: 'Liczba mieszkańców na 1 km² powierzchni.' },
  { id: 'unemployment-rate', name: 'Stopa bezrobocia rejestrowanego (%)', group: 'Praca', description: 'Udział zarejestrowanych bezrobotnych w liczbie ludności aktywnej zawodowo.' },
  { id: 'forest-cover', name: 'Lesistość (%)', group: 'Środowisko', description: 'Udział powierzchni lasów w powierzchni ogólnej.' },
];
const url = (p: string) => `${S}${p}`;
const rank = (id: string, level: 'woj' | 'pow' | 'gmi') => url(rankingPath({ name: indicators.find((i) => i.id === id)?.name ?? '' }, level));
const many = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => url(`${prefix}${i}`));

// Mapa strony: dużo stron o mniejszym numerze priorytetu niż rankingi.
const sitemap = [
  url('/'),
  url('/mapa'),
  ...many('/wojewodztwo/w', 16),
  ...many('/powiat/p', 30),
  ...['population', 'density', 'unemployment-rate', 'forest-cover'].flatMap((id) => [rank(id, 'woj'), rank(id, 'pow'), rank(id, 'gmi')]),
  url('/nowe-dane/unemployment-rate-2025'),
  url('/nowe-dane/b1548709-2025'),
];
const empty = { planned: [], done: [] };
const base: HotInput = { now: NOW, calendar: empty, peaks: [], trendBoost: {}, indicators };
const matchPlanned = (p: { date: string; title: string; href: string }) => matchPublication(p, { indicators })?.main ?? [];
const daily = (input: Partial<HotInput>, extra: Partial<Parameters<typeof pickDailyBatch>[0]> = {}) =>
  pickDailyBatch({ urls: sitemap, date: TODAY, hot: hotUrls(hotTopics({ ...base, ...input }), sitemap, indicators), ...extra });

describe('W40-S05 premiera GUS', () => {
  it('premiera sprzed 3 dni → ranking wskaźnika jest pierwszy, przed województwami i powiatami', () => {
    const calendar = { planned: [], done: [{ date: '2026-12-11', name: 'Stopa bezrobocia', id: 'unemployment-rate', year: 2025 }] };
    const r = daily({ calendar });
    expect(r.slice(0, 3).sort()).toEqual([url('/nowe-dane/unemployment-rate-2025'), rank('unemployment-rate', 'pow'), rank('unemployment-rate', 'woj')].sort());
    // sama mapa rankingów (bez strony „Nowe dane”): ranking pierwszy
    const urls = sitemap.filter((u) => !u.includes('/nowe-dane/'));
    const topics = hotTopics({ ...base, calendar });
    expect(pickDailyBatch({ urls, date: TODAY, hot: hotUrls(topics, urls, indicators) })[0]).toBe(rank('unemployment-rate', 'pow'));
    // bez gorących pierwsza jest strona główna
    expect(pickDailyBatch({ urls: sitemap, date: TODAY })[0]).toBe(url('/'));
  });

  it('premiera sprzed 10 dni i zmienna biblioteki bez rankingu nie są gorące', () => {
    const calendar = {
      planned: [],
      done: [
        { date: '2026-12-04', name: 'Stopa bezrobocia', id: 'unemployment-rate', year: 2025 },
        { date: '2026-12-13', name: 'zmienna biblioteki', id: 'b1548709', year: 2025 },
      ],
    };
    expect(hotTopics({ ...base, calendar })).toEqual([]);
  });
});

describe('W40-S05 zapowiedź GUS (dopasowanie jak w kalendarium)', () => {
  const planned = (date: string) => ({ date, title: 'Bezrobocie rejestrowane w Polsce – stopa bezrobocia', href: 'https://stat.gov.pl/x' });

  it('zapowiedź za 10 dni → ranking na liście; za 30 dni → nie', () => {
    const soon = daily({ calendar: { planned: [planned('2026-12-24')], done: [] }, matchPlanned });
    expect(soon).toContain(rank('unemployment-rate', 'pow'));
    expect(soon.indexOf(rank('unemployment-rate', 'pow'))).toBeLessThan(5);
    const late = daily({ calendar: { planned: [planned('2027-01-13')], done: [] }, matchPlanned });
    expect(late).not.toContain(rank('unemployment-rate', 'pow'));
    expect(late).toEqual(pickDailyBatch({ urls: sitemap, date: TODAY }));
  });

  it('zapowiedź bez dopasowania jest pomijana', () => {
    const calendar = { planned: [{ date: '2026-12-20', title: 'Koniunktura w handlu', href: 'https://stat.gov.pl/y' }], done: [] };
    expect(hotTopics({ ...base, calendar, matchPlanned })).toEqual([]);
  });
});

describe('W40-S05 szczyt i trend', () => {
  const peaks = [{ date: '01-03', group: 'Ludność', label: 'Szczyt ludności' }];

  it('szczyt za 20 dni → rankingi grupy na liście; najwyżej hotSlots gorących, reszta z rotacji (razem ≤ 10)', () => {
    const r = daily({ peaks });
    const hot = r.filter((u) => u.includes('/ranking/'));
    expect(hot.length).toBe(4); // ludność i gęstość: woj + pow (gminy odpadają)
    expect(r.slice(0, 4).every((u) => u.includes('/ranking/'))).toBe(true);
    expect(r.length).toBe(10);
    const two = daily({ peaks }, { hotSlots: 2 });
    expect(two.filter((u) => u.includes('/ranking/')).length).toBe(2);
    expect(two.length).toBe(10);
    expect(two.slice(2).every((u) => !u.includes('/ranking/'))).toBe(true);
  });

  it('szczyt za 40 dni nie jest gorący; trend > 1 daje grupę, trend = 1 nic', () => {
    expect(hotTopics({ ...base, peaks: [{ date: '01-23', group: 'Ludność', label: 'x' }] })).toEqual([]);
    expect(hotTopics({ ...base, trendBoost: { Środowisko: 1.3, Praca: 1 } }).map((t) => t.indicatorId)).toEqual(['forest-cover']);
  });

  it('punkty z różnych powodów się sumują, kolejność od najgorętszego', () => {
    const calendar = { planned: [], done: [{ date: '2026-12-12', name: 'Ludność', id: 'population', year: 2025 }] };
    const topics = hotTopics({ ...base, calendar, peaks, trendBoost: { Ludność: 1.2 } });
    expect(topics[0]).toMatchObject({ indicatorId: 'population', reason: 'premiera', score: 5 });
    expect(topics[1]).toMatchObject({ indicatorId: 'density', score: 2 });
  });

  it('opis po polsku nad listą mówi, dlaczego adresy są na czasie', () => {
    const calendar = { planned: [], done: [{ date: '2026-12-12', name: 'Ludność', id: 'unemployment-rate', year: 2025 }] };
    const note = hotNote(hotSignals({ ...base, calendar, peaks }));
    expect(note).toBe('Na czasie: Stopa bezrobocia rejestrowanego (%) – dane GUS 12.12; Ludność – szczyt 03.01');
    const body = renderIssueBody([rank('population', 'pow')], TODAY, [], undefined, { hotNote: note });
    expect(body.indexOf(note)).toBeGreaterThanOrEqual(0);
    expect(body.indexOf(note)).toBeLessThan(body.indexOf(`- [ ] ${rank('population', 'pow')}`));
    expect(hotNote([])).toBe('');
  });
});

describe('W40-S05 odhaczone gorące adresy', () => {
  const peaks = [{ date: '01-03', group: 'Ludność', label: 'x' }];
  const ticked = rank('population', 'pow');

  it('wraca tylko z lastmod późniejszym niż data odhaczenia', () => {
    const checkedOn = new Map([[ticked, '2026-12-10']]);
    const back = daily({ peaks }, { done: [ticked], checkedOn, lastmod: new Map([[ticked, '2026-12-12T03:00:00Z']]) });
    expect(back).toContain(ticked);
    const same = daily({ peaks }, { done: [ticked], checkedOn, lastmod: new Map([[ticked, '2026-12-10']]) });
    expect(same).not.toContain(ticked);
    const older = daily({ peaks }, { done: [ticked], checkedOn, lastmod: new Map([[ticked, '2026-11-01']]) });
    expect(older).not.toContain(ticked);
  });

  it('wpis bez daty = odhaczony bardzo dawno; zwykła rotacja nadal pomija odhaczone', () => {
    const back = daily({ peaks }, { done: [ticked], lastmod: new Map([[ticked, '2020-01-01']]) });
    expect(back).toContain(ticked);
    const r = pickDailyBatch({ urls: sitemap, date: TODAY, done: [url('/')], lastmod: new Map([[url('/'), '2026-12-13']]) });
    expect(r).not.toContain(url('/'));
  });
});

describe('W40-S05 bez gorących wynik jak dotąd', () => {
  it.each(['2026-11-29', '2026-12-14', '2027-03-01'])('dla %s ten sam wynik z hot = [] i bez hot', (date) => {
    const urls = [...sitemap].reverse();
    const plain = pickDailyBatch({ urls, date, done: [url('/mapa')] });
    expect(plain.length).toBe(10);
    expect(pickDailyBatch({ urls, date, done: [url('/mapa')], hot: [] })).toEqual(plain);
    expect(pickDailyBatch({ urls, date, done: [url('/mapa')], hot: [], checkedOn: new Map(), lastmod: new Map() })).toEqual(plain);
  });

  it('rotacja nie zmieniła się: kolejne dni przesuwają porcję powiatów o 10', () => {
    const urls = many('/powiat/p', 30);
    const startOf = (date: string) => ((Date.parse(`${date}T00:00:00Z`) / 86_400_000) * 10) % 30;
    for (const date of ['2026-11-29', '2026-11-30', '2026-12-01']) {
      const s = startOf(date);
      expect(pickDailyBatch({ urls, date })).toEqual(urls.slice(s, s + 10));
    }
  });
});

describe('W40-S05 zapis daty odhaczenia', () => {
  it('parseCheckedUrls czyta zapis z datą i stary bez daty', () => {
    const body = [`- [x] ${S}/a · 2026-12-13`, `- [x] ${S}/b`, `- [ ] ${S}/c · 2026-12-13`].join('\n');
    expect(parseCheckedUrls(body)).toEqual([`${S}/a`, `${S}/b`]);
  });

  it('Zrobione zapisuje datę; odhaczony na liście dnia dostaje dzisiejszą, stary wpis zostaje bez daty', () => {
    const body = [`- [x] ${S}/nowy`, '- [ ] https://faktografia.eu/x', '', '## Zrobione', '', `- [x] ${S}/a · 2026-12-01`, `- [x] ${S}/stary`].join('\n');
    const on = parseCheckedOn(body, TODAY);
    expect(on).toEqual(new Map([[`${S}/nowy`, TODAY], [`${S}/a`, '2026-12-01'], [`${S}/stary`, '']]));
    const next = renderIssueBody([`${S}/x`], TODAY, parseCheckedUrls(body), undefined, { checkedOn: on });
    expect(next).toContain(`- [x] ${S}/nowy · ${TODAY}`);
    expect(next).toContain(`- [x] ${S}/a · 2026-12-01`);
    expect(next).toMatch(new RegExp(`- \\[x\\] ${S}/stary$`, 'm'));
    expect(parseCheckedOn(next, '2026-12-20').get(`${S}/nowy`)).toBe(TODAY);
  });
});

describe('W40-S05 gminy nigdy', () => {
  it('ranking gmin nie trafia na listę, nawet gdy temat jest gorący', () => {
    const calendar = { planned: [], done: [{ date: '2026-12-13', name: 'Lesistość', id: 'forest-cover', year: 2025 }] };
    const topics = hotTopics({ ...base, calendar });
    const hot = hotUrls(topics, sitemap, indicators);
    expect(hot).not.toContain(rank('forest-cover', 'gmi'));
    const forced = pickDailyBatch({ urls: sitemap, date: TODAY, hot: [rank('forest-cover', 'gmi'), ...hot] });
    expect(forced).not.toContain(rank('forest-cover', 'gmi'));
    expect(forced.some((u) => /gmin/.test(u))).toBe(false);
    expect(forced[0]).toBe(rank('forest-cover', 'pow'));
  });
});

describe('W40-S05 daty odhaczeń z kilku zgłoszeń', () => {
  it('stare zamknięte zgłoszenie nie przesuwa daty na dziś; najnowsza lista dostaje dzisiejszą', () => {
    const old = renderIssueBody([`${S}/a`], '2026-11-20').replace(`- [ ] ${S}/a`, `- [x] ${S}/a`);
    const panel = renderIssueBody([`${S}/b`], '2026-12-13').replace(`- [ ] ${S}/b`, `- [x] ${S}/b`);
    const on = mergeCheckedOn([panel, old], TODAY);
    expect(on.get(`${S}/a`)).toBe('2026-11-20');
    expect(on.get(`${S}/b`)).toBe(TODAY);
    expect(mergeCheckedOn([panel, old], '2026-12-20').get(`${S}/a`)).toBe('2026-11-20');
  });
});
