import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { STALE_TITLE, staleAlarm } from '../../scripts/data/stale-data-pr.mjs';
import { inspectAll } from '../../scripts/seo/gsc-client.mjs';
import { isJunkQuery, topicCandidates } from '../../src/core/facts/topic-candidates';
import { pickDailyBatch } from '../../src/core/seo/daily-batch';
import { lowCtr, renderAi, renderWithoutTop, withoutTopPage } from '../../src/core/seo/gsc-parts';
import { buildReport, renderMarkdown, reportWindow } from '../../src/core/seo/gsc-report';
import { alreadyReported, findSpike, renderSpike, spikeCauses, spikeTitle } from '../../src/core/seo/gsc-spike';
import { indexNote, indexStates } from '../../src/core/seo/index-state';
import { pressDraft } from '../../src/core/seo/press-draft';

// Pakiet 1 (docs/SEO.md D20): sześć poprawek automatów. Bez sieci.
const S = 'https://faktografia.eu';
const row = (keys: string | string[], impressions: number, clicks = 0, position = 5) => ({ keys: [keys].flat(), impressions, clicks, position });

describe('1. Lista dnia: tylko adresy, których Google nie ma', () => {
  const urls = [`${S}/`, `${S}/wojewodztwo/a`, `${S}/wojewodztwo/b`, `${S}/ranking/x/powiaty`];
  const inspection = (url: string, verdict: string, lastCrawlTime?: string) => ({ url, result: { inspectionResult: { indexStatusResult: { verdict, lastCrawlTime } } } });

  it('zaindeksowane odpadają, brakujące i niesprawdzone zostają', () => {
    const states = indexStates([inspection(urls[0]!, 'PASS', '2026-12-20T10:00:00Z'), inspection(urls[1]!, 'NEUTRAL'), { url: urls[2]!, result: null }]);
    expect(pickDailyBatch({ urls, date: '2026-12-23', states }).sort()).toEqual([urls[1], urls[2], urls[3]].sort());
  });

  it('gorący adres w indeksie wraca tylko z danymi nowszymi niż wizyta Google', () => {
    const states = indexStates([inspection(urls[3]!, 'PASS', '2026-12-10T10:00:00Z')]);
    const pick = (lastmod: string) => pickDailyBatch({ urls: [urls[3]!], hot: [urls[3]!], date: '2026-12-23', states, lastmod: new Map([[urls[3]!, lastmod]]) });
    expect(pick('2026-12-20')).toEqual([urls[3]]);
    expect(pick('2026-12-01')).toEqual([]);
  });

  it('zdanie nad listą: ile jest, ile brakuje, ile już zgłoszono; bez danych puste', () => {
    const states = indexStates([inspection(urls[0]!, 'PASS'), inspection(urls[1]!, 'NEUTRAL'), inspection(urls[2]!, 'NEUTRAL')]);
    const note = indexNote(states, urls, [urls[1]!]);
    expect(note).toContain('1 z 3 sprawdzonych adresów, brakuje 2');
    expect(note).toContain('1 już zgłosiłeś');
    expect(note).toContain('Nie udało się dziś sprawdzić: 1');
    expect(indexNote(new Map(), urls)).toBe('');
  });

  it('inspekcja idzie przez wszystkie adresy, błąd jednego nie psuje reszty, budżet czasu ją kończy', async () => {
    const call = vi.fn<(t: string, u: string, b: { inspectionUrl: string }) => Promise<unknown>>(async (_t, _u, b) => {
      if (b.inspectionUrl === urls[1]) throw new Error('HTTP 500');
      return { ok: true };
    });
    const out = await inspectAll('t', urls, { budgetMs: 10_000, call });
    expect(out).toHaveLength(4);
    expect(out.find((x: { url: string }) => x.url === urls[1])).toEqual({ url: urls[1], result: null });
    expect(await inspectAll('t', urls, { budgetMs: 0, call })).toEqual([]);
  });
});

describe('2. Tematy do rozważenia i „dużo wyświetleń, mało kliknięć”', () => {
  it('pozycje 3–20; bez nazwy serwisu, pojedynczych słów i operatorów', () => {
    const rows = [row('rybnik powierzchnia', 5, 0, 20), row('ranking gmin', 5, 0, 3), row('za nisko', 5, 0, 20.1), row('za wysoko', 5, 0, 2.9), ...['faktografia', 'tak', 'nr5', 'site:faktografia.eu bezrobocie'].map((q) => row(q, 99, 0, 7))];
    expect(topicCandidates({ rows }, [], { groups: {} } as never).map((c) => c.query).sort()).toEqual(['ranking gmin', 'rybnik powierzchnia']);
    expect(isJunkQuery('lesistość')).toBe(false);
  });

  it('alarm od 100 wyświetleń, pozycja do 10, CTR poniżej 1% (prawdziwe zapytanie z grudnia)', () => {
    const hit = row('w którym województwie … największa?', 256, 2, 5.25);
    expect(lowCtr({ rows: [hit, row('dobre', 300, 9, 4), row('mało', 99, 0, 4), row('daleko', 500, 0, 11)] })).toEqual([hit]);
  });
});

describe('3. Raport: bez największej strony i odpowiedzi AI osobno', () => {
  const current = { rows: [row(`${S}/quiz`, 27), row(`${S}/a`, 1000, 3), row(`${S}/b`, 424, 1)] };
  const previous = { rows: [row(`${S}/quiz`, 1770, 2), row(`${S}/a`, 1100, 2), row(`${S}/b`, 489, 1)] };

  it('największa strona to szczyt z jednego z tygodni, więc spadek po fali jest widoczny osobno', () => {
    const x = withoutTopPage(current, previous)!;
    expect(x.page).toBe(`${S}/quiz`);
    expect(x.rest).toEqual({ now: { clicks: 4, impressions: 1424 }, before: { clicks: 3, impressions: 1589 } });
    expect(renderWithoutTop(x)).toContain('−10 %');
    expect(withoutTopPage({}, {})).toBeNull();
  });

  it('raport ma obie sekcje, a brak danych AI nie psuje raportu', () => {
    const week = (page: typeof current) => ({ totals: { rows: [row([], 1451, 4)] }, query: { rows: [row('długie pytanie', 256, 1)] }, page });
    const base = { window: reportWindow(new Date('2026-12-21')), current: week(current), previous: week(previous), sitemaps: {}, inspections: [], previousState: null };
    const report = buildReport({ ...base, ai: { current: { rows: [row(`${S}/a`, 40)] }, previous: { rows: [row(`${S}/a`, 80)] } } });
    const md = renderMarkdown(report);
    expect(md.indexOf('## Wynik bez największej strony')).toBeGreaterThan(md.indexOf('## Ruch z Google'));
    expect(md).toContain('| Wyświetlenia w AI | 40 | 80 | −50 % |');
    expect(report.flags.some((f) => f.includes('długie pytanie'))).toBe(true);
    expect(renderMarkdown(buildReport({ ...base, ai: null }))).toContain('Brak danych (Search Console nie odpowiedziało)');
    expect(renderAi({ current: {}, previous: {} })).toContain('| Wyświetlenia w AI | 0 | 0 | – |');
  });
});

describe('4. Codzienny alarm o skoku i spadku', () => {
  const days = (values: number[], from = '2026-12-01') => values.map((v, i) => row(new Date(Date.parse(from) + i * 86_400_000).toISOString().slice(0, 10), v));
  const usual = [100, 120, 110, 130, 90, 100, 115, 125, 105];

  it('10 grudnia: skok, z zapytaniem i stroną', () => {
    const spike = findSpike(days([...usual, 1748]))!;
    expect(spike).toMatchObject({ kind: 'skok', date: '2026-12-10', impressions: 1748, typical: 110 });
    const causes = spikeCauses(spike, [row(['pytanie o mieszkania', `${S}/ranking/m`], 1500), row(['stałe', `${S}/a`], 10)], [row(['stałe', `${S}/a`], 90)]);
    expect(causes).toEqual([{ query: 'pytanie o mieszkania', page: `${S}/ranking/m`, day: 1500, typical: 0 }]);
    const md = renderSpike(spike, causes, 562);
    expect(md).toContain('W tym odpowiedzi AI: 562');
    expect(md).toContain(`| pytanie o mieszkania | ${S}/ranking/m |`);
  });

  it('spadek o połowę też jest alarmem; zwykłe wahania i za mało danych – nie', () => {
    expect(findSpike(days([...usual.map((v) => v * 3), 140]))?.kind).toBe('spadek');
    expect(findSpike(days([...usual, 190]))).toBeNull();
    expect(findSpike(days([5, 6, 5, 6, 5, 6, 5, 60]))).toBeNull();
    expect(findSpike(days([100, 100, 1000]))).toBeNull();
    expect(findSpike([])).toBeNull();
  });

  it('ta sama fala = jedno zgłoszenie przez 7 dni; spadek po skoku jest nowym zgłoszeniem', () => {
    const spike = findSpike(days([...usual, 1748]))!;
    expect(alreadyReported(spike, [spikeTitle(spike)])).toBe(true);
    expect(alreadyReported(spike, ['SEO – skok wyświetleń 2026-12-04'])).toBe(true);
    expect(alreadyReported(spike, ['SEO – skok wyświetleń 2026-12-03', 'SEO – spadek wyświetleń 2026-12-09', 'Inne'])).toBe(false);
  });
});

describe('5. Dane GUS, które utknęły', () => {
  const pr = { created_at: '2026-12-20T07:17:12Z', html_url: 'https://github.com/o/r/pull/795' };
  const at = (d: string) => Date.parse(d);

  it('alarm od 3 dni, z przyczyną; wcześniej i bez PR cisza', () => {
    const body = staleAlarm(pr, { status: 'completed', conclusion: 'failure', html_url: 'https://x/run' }, at('2026-12-23T09:45:00Z'));
    expect(body).toContain('3 dni');
    expect(body).toContain('zakończyły się błędem');
    expect(body).toContain('https://x/run');
    expect(staleAlarm(pr, null, at('2026-12-22T09:45:00Z'))).toBeNull();
    expect(staleAlarm(undefined, null, at('2026-12-30T00:00:00Z'))).toBeNull();
    expect(staleAlarm(pr, null, at('2026-12-30T00:00:00Z'))).toContain('nie zostały uruchomione');
    expect(STALE_TITLE).toContain('3 dni');
  });

  it('merge-data.yml uruchamia alarm zawsze i ma prawo do zgłoszeń', () => {
    const wf = readFileSync('.github/workflows/merge-data.yml', 'utf8');
    expect(wf).toMatch(/issues: write/);
    expect(wf).toMatch(/if: always\(\)\n\s+run: node scripts\/data\/stale-data-pr\.mjs/);
  });
});

describe('6. Szkic wiadomości do redakcji', () => {
  const voivodeships = [{ teryt: '02', name: 'dolnośląskie' }, { teryt: '04', name: 'kujawsko-pomorskie' }];
  const input = {
    entry: { id: 'unemployment-rate', year: 2026 }, topic: 'Bezrobocie', unit: '%', voivodeships, newsUrl: `${S}/nowe-dane/x-2026`, rankingUrl: `${S}/ranking/x/powiaty`,
    values: { indicatorId: 'unemployment-rate', years: [2025, 2026], values: { '02': [4, 5], '04': [8, 7] }, fetchedAt: '' },
  };
  it('ma liczby, miejsca i linki; mówi, że wysyła człowiek', () => {
    const d = pressDraft(input)!;
    expect(d.title).toContain('Bezrobocie 2026');
    expect(d.body).toMatch(/\| kujawsko-pomorskie \| 7(,0)?.% \| 8(,0)?.% \| 1\. z 2 \|/);
    for (const t of [input.newsUrl, input.rankingUrl, 'Automat niczego nie wysyła']) expect(d.body).toContain(t);
  });
  it('remis: wymienia wszystkie województwa z najwyższą wartością', () => {
    expect(pressDraft({ ...input, values: { ...input.values, values: { '02': [4, 7], '04': [8, 7] } } })!.body).toContain('Najwyższa wartość: dolnośląskie i kujawsko-pomorskie (');
  });
  it('bez kompletu województw albo bez roku nie powstaje', () => {
    expect(pressDraft({ ...input, values: { ...input.values, values: { '02': [4, 5] } } })).toBeNull();
    expect(pressDraft({ ...input, entry: { id: 'x', year: 2030 } })).toBeNull();
  });
});

it('seo-daily.yml: nowe kroki działają także po błędzie listy dnia', () => {
  const wf = readFileSync('.github/workflows/seo-daily.yml', 'utf8');
  for (const s of ['gsc-spike', 'press-draft']) expect(wf.split('- name: ').find((x) => x.includes(`${s}.mjs`))).toContain('if: ${{ !cancelled() }}');
});

it('alarm o skokach bez sekretu: komunikat i kod 0, bez sieci', () => {
  const env = { ...process.env };
  delete env.GSC_SERVICE_ACCOUNT;
  const res = spawnSync(process.execPath, ['scripts/seo/gsc-spike.mjs'], { env, encoding: 'utf8', timeout: 20_000 });
  expect(res.status).toBe(0);
  expect(res.stdout).toContain('Brak sekretu GSC_SERVICE_ACCOUNT');
});
