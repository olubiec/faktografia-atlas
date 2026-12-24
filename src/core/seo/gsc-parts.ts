// Dodatkowe części raportu tygodniowego (docs/SEO.md §9.1): wynik bez największej strony, odpowiedzi AI
// i zapytania „dużo wyświetleń, mało kliknięć”. Czyste funkcje, bez sieci.
import type { GscAnalytics, GscRow } from './gsc-report';

export interface Sum { clicks: number; impressions: number }
export interface WithoutTop { page: string; top: { now: Sum; before: Sum }; rest: { now: Sum; before: Sum } }

const ZERO: Sum = { clicks: 0, impressions: 0 };
const add = (a: Sum, b: Sum): Sum => ({ clicks: a.clicks + b.clicks, impressions: a.impressions + b.impressions });
const keyOf = (r: GscRow) => r.keys?.[0] ?? '';

/** Suma po stronach z wydzieloną stroną, która w jednym z dwóch tygodni miała najwięcej wyświetleń; null bez danych. */
export function withoutTopPage(current: GscAnalytics, previous: GscAnalytics): WithoutTop | null {
  const reach = new Map<string, number>();
  for (const r of [...(current.rows ?? []), ...(previous.rows ?? [])]) reach.set(keyOf(r), Math.max(reach.get(keyOf(r)) ?? 0, r.impressions));
  const page = [...reach].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
  if (!page) return null;
  const split = (a: GscAnalytics) => {
    const rows = a.rows ?? [];
    return {
      top: rows.filter((r) => keyOf(r) === page).reduce<Sum>(add, ZERO),
      rest: rows.filter((r) => keyOf(r) !== page).reduce<Sum>(add, ZERO),
    };
  };
  const [now, before] = [split(current), split(previous)];
  return { page, top: { now: now.top, before: before.top }, rest: { now: now.rest, before: before.rest } };
}

export const LOW_CTR = { impressions: 100, position: 10, ctr: 0.01 } as const;

/** Zapytania z pierwszej strony wyników, które mają co najmniej 100 wyświetleń i CTR poniżej 1%. */
export const lowCtr = (query: GscAnalytics): GscRow[] =>
  (query.rows ?? [])
    .filter((r) => r.impressions >= LOW_CTR.impressions && r.position <= LOW_CTR.position && r.clicks / r.impressions < LOW_CTR.ctr)
    .sort((a, b) => b.impressions - a.impressions);

export const lowCtrFlag = (r: GscRow): string =>
  `Dużo wyświetleń, mało kliknięć: „${keyOf(r).replace(/\s+/g, ' ')}” (${r.impressions} wyświetleń, kliknięć: ${r.clicks}). Google pewnie odpowiada sam w wynikach; sprawdź tytuł i opis strony.`;

const nf = new Intl.NumberFormat('pl-PL');
const change = (now: number, before: number) => (before === 0 ? '–' : `${now >= before ? '+' : '−'}${Math.round((Math.abs(now - before) / before) * 100)} %`);
const line = (name: string, now: number, before: number) => `| ${name} | ${nf.format(now)} | ${nf.format(before)} | ${change(now, before)} |`;
const HEAD = '| Miernik | Ten tydzień | Poprzedni | Zmiana |\n|---|---|---|---|';

export function renderWithoutTop(x: WithoutTop | null): string {
  if (!x) return '## Wynik bez największej strony\n\nBrak danych.';
  return [
    '## Wynik bez największej strony', '',
    `Jedna strona potrafi zasłonić resztę, dlatego liczymy ją osobno: ${x.page}`, '',
    HEAD,
    line('Największa strona – wyświetlenia', x.top.now.impressions, x.top.before.impressions),
    line('Pozostałe strony – wyświetlenia', x.rest.now.impressions, x.rest.before.impressions),
    line('Pozostałe strony – kliknięcia', x.rest.now.clicks, x.rest.before.clicks),
  ].join('\n');
}

/** Odpowiedzi AI w Google (`scope: generativeAi`); null = API nie odpowiedziało. Pozycji i zapytań Google tu nie podaje. */
export interface AiWeeks { current: GscAnalytics; previous: GscAnalytics }

export function renderAi(ai: AiWeeks | null | undefined): string {
  const title = '## Odpowiedzi AI w Google';
  if (!ai) return `${title}\n\nBrak danych (Search Console nie odpowiedziało).`;
  const sum = (a: GscAnalytics) => (a.rows ?? []).reduce<Sum>(add, ZERO);
  const [now, before] = [sum(ai.current), sum(ai.previous)];
  const top = [...(ai.current.rows ?? [])].sort((a, b) => b.impressions - a.impressions).slice(0, 5);
  return [
    title, '', 'Te wyświetlenia są też wliczone w tabelę „Ruch z Google”. Google nie podaje tu zapytań ani pozycji.', '',
    HEAD, line('Wyświetlenia w AI', now.impressions, before.impressions), line('Kliknięcia z AI', now.clicks, before.clicks),
    ...(top.length ? ['', '| Strona | Wyświetlenia w AI | Kliknięcia |', '|---|---|---|', ...top.map((r) => `| ${keyOf(r)} | ${nf.format(r.impressions)} | ${nf.format(r.clicks)} |`)] : []),
  ].join('\n');
}
