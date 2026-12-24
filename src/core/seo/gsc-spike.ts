// Codzienny alarm o skoku albo spadku w Google (docs/SEO.md §9.1): ostatni dzień z danymi na tle poprzednich 14.
// Mówi też, które zapytanie i która strona za tym stoją. Czyste funkcje, bez sieci.
import type { GscRow } from './gsc-report';

export const SPIKE = { baselineDays: 14, minDays: 7, ratio: 2, minDiff: 100, quietDays: 7 } as const;
export const SPIKE_LABEL = 'seo-skok';

export interface Spike { kind: 'skok' | 'spadek'; date: string; impressions: number; typical: number; from: string; to: string }

const DAY = 86_400_000;
const shift = (date: string, days: number) => new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);

/** Porównuje ostatni dzień z medianą poprzednich 14 (dzień bez wiersza = 0 wyświetleń); null, gdy nic się nie dzieje albo danych jest za mało. */
export function findSpike(days: readonly GscRow[]): Spike | null {
  const byDate = new Map(days.map((r) => [r.keys?.[0] ?? '', r.impressions]));
  const dates = [...byDate.keys()].filter(Boolean).sort();
  const [first, date] = [dates[0], dates.at(-1)];
  if (!first || !date) return null;
  const window = Array.from({ length: SPIKE.baselineDays }, (_, i) => shift(date, i - SPIKE.baselineDays)).filter((d) => d >= first);
  if (window.length < SPIKE.minDays) return null;
  const sorted = window.map((d) => byDate.get(d) ?? 0).sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  const typical = sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  const impressions = byDate.get(date) ?? 0;
  if (Math.abs(impressions - typical) < SPIKE.minDiff) return null;
  const base = { date, impressions, typical, from: window[0]!, to: window.at(-1)! };
  if (impressions >= typical * SPIKE.ratio) return { kind: 'skok', ...base };
  if (impressions * SPIKE.ratio <= typical) return { kind: 'spadek', ...base };
  return null;
}

export interface Cause { query: string; page: string; day: number; typical: number }

/** Pary zapytanie–strona z największą zmianą wobec średniego dnia okresu porównania. */
export function spikeCauses(spike: Spike, day: readonly GscRow[], baseline: readonly GscRow[], limit = 5): Cause[] {
  const days = Math.round((Date.parse(spike.to) - Date.parse(spike.from)) / DAY) + 1;
  const pairs = new Map<string, Cause>();
  const put = (r: GscRow, patch: Partial<Cause>) => {
    const [query = '', page = ''] = r.keys ?? [];
    const key = `${query}\n${page}`;
    pairs.set(key, { ...(pairs.get(key) ?? { query: query.replace(/\s+/g, ' '), page, day: 0, typical: 0 }), ...patch });
  };
  for (const r of baseline) put(r, { typical: r.impressions / days });
  for (const r of day) put(r, { day: r.impressions });
  const sign = spike.kind === 'skok' ? 1 : -1;
  return [...pairs.values()].filter((c) => sign * (c.day - c.typical) >= 1).sort((a, b) => sign * (b.day - b.typical - (a.day - a.typical))).slice(0, limit);
}

export const spikeTitle = (s: Spike) => `SEO – ${s.kind} wyświetleń ${s.date}`;

/** Czy już zgłoszono: ten sam dzień albo ta sama zmiana w ostatnich 7 dniach (dłuższa fala = jedno zgłoszenie). */
export function alreadyReported(s: Spike, titles: readonly string[]): boolean {
  return titles.some((t) => {
    const m = /^SEO – (skok|spadek) wyświetleń (\d{4}-\d{2}-\d{2})$/.exec(t);
    if (!m || m[1] !== s.kind) return false;
    const ago = (Date.parse(s.date) - Date.parse(m[2]!)) / DAY;
    return ago >= 0 && ago < SPIKE.quietDays;
  });
}

const nf = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 1 });
const cell = (v: string) => v.replace(/\|/g, '\\|').replace(/</g, '&lt;');

export function renderSpike(s: Spike, causes: readonly Cause[], aiImpressions: number | null): string {
  const up = s.kind === 'skok';
  return [
    `**${s.date}: ${nf.format(s.impressions)} wyświetleń w Google, zwykle ok. ${nf.format(s.typical)} dziennie** (mediana ${s.from} – ${s.to}).`,
    ...(aiImpressions === null ? [] : [`W tym odpowiedzi AI: ${nf.format(aiImpressions)}.`]), '',
    up ? '## Co przyniosło ruch' : '## Co ubyło', '',
    ...(causes.length
      ? ['| Zapytanie | Strona | Tego dnia | Zwykle dziennie |', '|---|---|---:|---:|', ...causes.map((c) => `| ${cell(c.query)} | ${c.page} | ${nf.format(c.day)} | ${nf.format(c.typical)} |`)]
      : ['Google nie pokazuje zapytań stojących za tą zmianą (rzadkie zapytania ukrywa).']), '',
    '## Co zrobić', '',
    up
      ? 'Otwórz stronę z pierwszego wiersza i sprawdź, czy pierwsze zdanie odpowiada na to pytanie. Fala zwykle mija po 1–3 dniach.'
      : 'Najpierw sprawdź, czy nie skończyła się fala z ostatnich dni i czy to nie święta. Jeśli spada wiele stron naraz, zobacz w Search Console „Bezpieczeństwo i ręczne działania”.',
    '', '_Zgłoszenie możesz zamknąć po przeczytaniu. Kolejne tego samego rodzaju powstanie najwcześniej po 7 dniach._', '',
  ].join('\n');
}
