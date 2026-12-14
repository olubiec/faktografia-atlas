// Strony „na czasie” dla listy dnia i IndexNow (W40-S05, D18, docs/SEO-AUTOMAT.md §4). Czyste funkcje, bez sieci.
// Cztery sygnały: premiera GUS (7 dni wstecz), zapowiedź GUS (21 dni naprzód), coroczny szczyt (28 dni naprzód)
// i temat rosnący w Search Console (trendBoost). Adresy bierzemy wyłącznie z mapy strony – niczego nie zgadujemy.
import { upcomingPeaks, type CalendarPeak } from '../facts/calendar';
import type { PublicCalendar, PublicPlanned } from '../facts/calendar-public';
import { priorityOf } from './daily-batch';
import { rankingPath } from './ranking-page';

export type HotReason = 'premiera' | 'zapowiedz' | 'szczyt' | 'trend';

/** Punkty za powód; punkty z różnych powodów się sumują (ten sam powód liczy się raz). */
export const HOT_WEIGHTS: Record<HotReason, number> = { premiera: 3, zapowiedz: 2, szczyt: 1, trend: 1 };
export const PREMIERE_DAYS = 7;
export const PLANNED_DAYS = 21;
export const PEAK_DAYS = 28;

export interface HotIndicator {
  id: string;
  name: string;
  group: string;
  description?: string;
}

export interface HotTopic {
  indicatorId: string;
  /** Najmocniejszy powód (do opisu). */
  reason: HotReason;
  reasons: HotReason[];
  score: number;
}

/** Jeden sygnał do zdania „Na czasie: …” w zgłoszeniu. */
export interface HotSignal {
  reason: HotReason;
  ids: string[];
  /** Nazwa tematu: wskaźnik albo grupa. */
  label: string;
  /** Dzień `RRRR-MM-DD` (bez daty dla trendu). */
  date?: string;
}

export interface HotInput {
  now: Date;
  calendar?: PublicCalendar | null;
  peaks?: readonly CalendarPeak[];
  trendBoost?: Readonly<Record<string, number>>;
  indicators: readonly HotIndicator[];
  /** Dopasowanie zapowiedzi do wskaźników (jak w kalendarium: scripts/data/premieres.mjs); brak = zapowiedzi pomijane. */
  matchPlanned?: (planned: PublicPlanned) => readonly string[];
}

const DAY = 86_400_000;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const isoDay = (d: Date) => d.toISOString().slice(0, 10);
const dayDiff = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

/** Sygnały „na czasie” z czterech źródeł; tylko wskaźniki z katalogu (zmienna biblioteki bez rankingu odpada). */
export function hotSignals({ now, calendar, peaks = [], trendBoost = {}, indicators, matchPlanned }: HotInput): HotSignal[] {
  const today = isoDay(now);
  const known = new Map(indicators.map((i) => [i.id, i]));
  const ofGroup = (group: string) => indicators.filter((i) => i.group === group).map((i) => i.id);
  const out: HotSignal[] = [];
  for (const d of calendar?.done ?? []) {
    const ind = known.get(d.id);
    if (!ind || !ISO.test(d.date)) continue;
    const ago = dayDiff(d.date, today);
    if (ago >= 0 && ago <= PREMIERE_DAYS) out.push({ reason: 'premiera', ids: [d.id], label: ind.name, date: d.date });
  }
  for (const p of calendar?.planned ?? []) {
    if (!matchPlanned || !ISO.test(p.date)) continue;
    const ahead = dayDiff(today, p.date);
    if (ahead < 0 || ahead > PLANNED_DAYS) continue;
    const ids = [...new Set(matchPlanned(p))].filter((id) => known.has(id));
    const first = known.get(ids[0] ?? '');
    if (first) out.push({ reason: 'zapowiedz', ids, label: first.name, date: p.date });
  }
  for (const peak of upcomingPeaks({ calendarPeaks: peaks }, now, 0, PEAK_DAYS)) {
    const ids = ofGroup(peak.group);
    if (ids.length) out.push({ reason: 'szczyt', ids, label: peak.group, date: peak.on });
  }
  for (const [key, boost] of Object.entries(trendBoost)) {
    if (!(boost > 1)) continue;
    const ids = known.has(key) ? [key] : ofGroup(key);
    if (ids.length) out.push({ reason: 'trend', ids, label: known.get(key)?.name ?? key });
  }
  return out;
}

/** Gorące wskaźniki z punktami, od najgorętszego (remis: id). */
export function hotTopics(input: HotInput): HotTopic[] {
  const reasons = new Map<string, Set<HotReason>>();
  for (const s of hotSignals(input)) {
    for (const id of s.ids) reasons.set(id, (reasons.get(id) ?? new Set()).add(s.reason));
  }
  return [...reasons]
    .map(([indicatorId, set]) => {
      const list = [...set].sort((a, b) => HOT_WEIGHTS[b] - HOT_WEIGHTS[a]);
      const score = list.reduce((sum, r) => sum + HOT_WEIGHTS[r], 0);
      return { indicatorId, reason: list[0] as HotReason, reasons: list, score };
    })
    .sort((a, b) => b.score - a.score || a.indicatorId.localeCompare(b.indicatorId));
}

const pathOf = (url: string): string => {
  try {
    return new URL(url).pathname.replace(/\/+$/, '') || '/';
  } catch {
    return '';
  }
};

/** Czy adres wolno zgłosić jako gorący: reguły `priorityOf` (bez gmin) plus strony „Nowe dane”. */
export function hotEligible(url: string): boolean {
  const p = pathOf(url);
  if (p === '' || /gmin/.test(p)) return false;
  return priorityOf(url) !== null || /^\/nowe-dane\/[^/]+$/.test(p);
}

/**
 * Adresy z mapy strony należące do gorących wskaźników: rankingi (`rankingPath`) i `/nowe-dane/<id>-<rok>`.
 * Kolejność: punkty malejąco, potem ścieżka.
 */
export function hotUrls(topics: readonly HotTopic[], urls: readonly string[], indicators: readonly Pick<HotIndicator, 'id' | 'name'>[]): string[] {
  const names = new Map(indicators.map((i) => [i.id, i.name]));
  const scored = new Map<string, number>();
  for (const url of urls) {
    if (!hotEligible(url)) continue;
    const p = pathOf(url);
    for (const t of topics) {
      const name = names.get(t.indicatorId);
      const rankingBase = name ? rankingPath({ name }, 'woj').replace(/[^/]+$/, '') : null;
      const news = new RegExp(`^/nowe-dane/${t.indicatorId.replace(/[^\w-]/g, '')}-\\d{4}$`);
      if ((rankingBase && p.startsWith(rankingBase)) || news.test(p)) scored.set(url, Math.max(scored.get(url) ?? 0, t.score));
    }
  }
  return [...scored]
    .sort((a, b) => b[1] - a[1] || pathOf(a[0]).localeCompare(pathOf(b[0])))
    .map(([url]) => url);
}

const MONTH_DAY = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}`;
const PHRASE: Record<HotReason, string> = { premiera: 'dane GUS', zapowiedz: 'zapowiedź GUS', szczyt: 'szczyt', trend: 'rośnie w wyszukiwarce' };

/** Zdanie nad listą, np. „Na czasie: Stopa bezrobocia – dane GUS 22.01; Ludność – szczyt 15.06”. Brak sygnałów = pusty tekst. */
export function hotNote(signals: readonly HotSignal[]): string {
  const parts = [...new Set(signals.map((s) => `${s.label} – ${PHRASE[s.reason]}${s.date ? ` ${MONTH_DAY(s.date)}` : ''}`))];
  return parts.length ? `Na czasie: ${parts.join('; ')}` : '';
}
