// Gorące tematy na liście dnia i w IndexNow (W40-S05, docs/SEO.md D18, docs/SEO.md §9.1).
// Pięć sygnałów: nowe dane na stronie (7 dni wstecz), publikacja GUS o temacie (7 dni wstecz), zapowiedź GUS (21 dni naprzód), coroczny szczyt (28 dni naprzód)
// i temat rosnący w Search Console (trendBoost). Czyste funkcje, bez sieci; adresy bierzemy tylko z mapy strony.
import { upcomingPeaks, type CalendarPeak } from '../facts/calendar';
import type { PublicCalendar, PublicPlanned } from '../facts/calendar-public';
import { hotAllowed } from './daily-batch';
import { rankingPath } from './ranking-page';

export type HotKind = 'premiera' | 'publikacja' | 'zapowiedz' | 'szczyt' | 'trend';
export interface HotReason {
  kind: HotKind;
  /** Dzień `RRRR-MM-DD` (premiera, zapowiedź, szczyt); trend bez daty. */
  date?: string;
}
export interface HotTopic {
  indicatorId: string;
  reason: HotReason[];
  score: number;
}
export interface HotIndicator {
  id: string;
  name: string;
  group: string;
}
export interface HotInput {
  now: Date;
  calendar: PublicCalendar | null | undefined;
  /** `calendarPeaks` z config/facts.json. */
  peaks: readonly CalendarPeak[];
  /** `trendBoost` z config/facts.json: grupa → mnożnik. */
  trendBoost: Readonly<Record<string, number>>;
  indicators: readonly HotIndicator[];
  /** Zapowiedź → id wskaźników głównych (w skrypcie ta sama reguła co kalendarium: matchPublication). */
  matchPlanned?: (p: PublicPlanned) => readonly string[];
}

export const PREMIERE_DAYS = 7;
export const PLANNED_DAYS = 21;
export const PEAK_DAYS = 28;
const POINTS: Record<HotKind, number> = { premiera: 3, publikacja: 2, zapowiedz: 2, szczyt: 1, trend: 1 };
const DAY = 86_400_000;

const isoDay = (d: Date) => d.toISOString().slice(0, 10);
const daysFrom = (today: string, date: string) => Math.round((Date.parse(date) - Date.parse(today)) / DAY);

/** Gorące wskaźniki z punktami (sumowanymi po powodach), od najgorętszego; remis – id. */
export function hotTopics({ now, calendar, peaks, trendBoost, indicators, matchPlanned }: HotInput): HotTopic[] {
  const today = isoDay(now);
  const known = new Map(indicators.map((i) => [i.id, i]));
  const out = new Map<string, HotTopic>();
  const add = (id: string, kind: HotKind, date?: string) => {
    // zmienna biblioteki („b…”) i nieznany wskaźnik nie mają rankingu
    if (!known.has(id)) return;
    const t = out.get(id) ?? { indicatorId: id, reason: [], score: 0 };
    if (t.reason.some((r) => r.kind === kind)) return;
    t.reason.push(date ? { kind, date } : { kind });
    t.score += POINTS[kind];
    out.set(id, t);
  };
  for (const d of calendar?.done ?? []) {
    const ago = -daysFrom(today, d.date);
    if (ago >= 0 && ago <= PREMIERE_DAYS) add(d.id, 'premiera', d.date);
  }
  for (const p of calendar?.published ?? []) {
    const ago = -daysFrom(today, p.date);
    if (ago >= 0 && ago <= PREMIERE_DAYS) add(p.id, 'publikacja', p.date);
  }
  for (const p of calendar?.planned ?? []) {
    const ahead = daysFrom(today, p.date);
    if (ahead < 0 || ahead > PLANNED_DAYS || !matchPlanned) continue;
    for (const id of matchPlanned(p)) add(id, 'zapowiedz', p.date);
  }
  for (const peak of upcomingPeaks({ calendarPeaks: peaks }, now, 0, PEAK_DAYS)) {
    for (const i of indicators) if (peak.indicators ? peak.indicators.includes(i.id) : i.group === peak.group) add(i.id, 'szczyt', peak.on);
  }
  for (const [group, boost] of Object.entries(trendBoost)) {
    if (!(boost > 1)) continue;
    for (const i of indicators) if (i.group === group) add(i.id, 'trend');
  }
  return [...out.values()].sort((a, b) => b.score - a.score || a.indicatorId.localeCompare(b.indicatorId));
}

const pathOf = (url: string) => {
  try {
    return new URL(url).pathname.replace(/\/+$/, '') || '/';
  } catch {
    return '';
  }
};

/** Prefiks rankingów wskaźnika: `/ranking/<slug>/`. */
const rankingPrefix = (ind: Pick<HotIndicator, 'name'>) => `${rankingPath(ind, 'woj').replace(/\/[^/]+$/, '')}/`;

/** Wskaźnik, do którego należy adres (ranking albo strona „Nowe dane”), albo null. */
export function indicatorOfUrl(url: string, indicators: readonly HotIndicator[]): string | null {
  const p = pathOf(url);
  if (p.startsWith('/bezrobocie/')) return indicators.some((i) => i.id === 'unemployment-rate') ? 'unemployment-rate' : null;
  for (const i of indicators) {
    if (p.startsWith(rankingPrefix(i)) || new RegExp(`^/nowe-dane/${i.id}-\\d{4}$`).test(p)) return i.id;
  }
  return null;
}

/** Adresy z mapy strony należące do gorących wskaźników: punkty malejąco, potem ścieżka. */
export function hotUrls(topics: readonly HotTopic[], urls: readonly string[], indicators: readonly HotIndicator[]): string[] {
  const score = new Map(topics.map((t) => [t.indicatorId, t.score]));
  const hot = indicators.filter((i) => score.has(i.id));
  const out = new Map<string, number>();
  for (const url of urls) {
    if (out.has(url) || !hotAllowed(url)) continue;
    const id = indicatorOfUrl(url, hot);
    if (id) out.set(url, score.get(id) ?? 0);
  }
  return [...out.entries()].sort((a, b) => b[1] - a[1] || pathOf(a[0]).localeCompare(pathOf(b[0]))).map(([u]) => u);
}

const dm = (date?: string) => (date ? `${date.slice(8, 10)}.${date.slice(5, 7)}` : '');
const LABEL: Record<HotKind, (date?: string) => string> = {
  premiera: (d) => `dane GUS ${dm(d)}`,
  publikacja: (d) => `publikacja GUS ${dm(d)}`,
  zapowiedz: (d) => `zapowiedź GUS ${dm(d)}`,
  szczyt: (d) => `szczyt ${dm(d)}`,
  trend: () => 'rośnie w wyszukiwarce',
};

/**
 * Zdanie nad listą: „Na czasie: praca – dane GUS 22.01; ludność – szczyt 15.06”. Tematy łączymy w grupy
 * wskaźników; `only` zawęża do wskaźników, które dziś są na liście. Brak tematów → pusty tekst.
 */
export function hotNote(topics: readonly HotTopic[], indicators: readonly HotIndicator[], only?: ReadonlySet<string>): string {
  const groups = new Map<string, string[]>();
  for (const t of topics) {
    if (only && !only.has(t.indicatorId)) continue;
    const group = indicators.find((i) => i.id === t.indicatorId)?.group ?? t.indicatorId;
    const list = groups.get(group) ?? [];
    for (const r of t.reason) {
      const label = LABEL[r.kind](r.date);
      if (!list.includes(label)) list.push(label);
    }
    groups.set(group, list);
  }
  if (groups.size === 0) return '';
  return `Na czasie: ${[...groups].map(([g, l]) => `${g.toLocaleLowerCase('pl')} – ${l.join(', ')}`).join('; ')}`;
}
