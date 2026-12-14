// „Co ciekawego w tym rankingu” (W42-S13): 0–5 obserwacji policzonych z danych jednego rankingu.
// Obserwacja pojawia się tylko powyżej progu, więc każda strona ma inny zestaw. Zdania ze stałych szablonów
// (D8): liczba, rok i „GUS”, ton według słownika (src/core/facts/tone-guard.ts) – bez przymiotników oceny.
import type { IndicatorValues } from '../profile/profile';
import { escapeHtml as text } from './html';
import { a, H2, SECTION } from './page-template';
import type { RankingContext, RankingSpec } from './ranking-page';
import { plNumber, showValue } from './sentences';
import type { SlugUnit, UnitPaths } from './slug';

export type InsightKind = 'lead-gap' | 'rank-up' | 'rank-down' | 'spread' | 'contrary';
export interface RankingInsight { kind: InsightKind; sentence: string; teryt: string[] }
/** Rok rankingu i rok bazowy porównania („w 10 lat”); bez danych z roku bazowego nie ma zdań o awansie i spadku. */
export interface InsightYears { year: number; since: number }
export interface InsightOptions {
  unit: string;
  higherIsBetter: boolean | null;
  /** Długość prefiksu TERYT grupy: 2 = województwo, 4 = powiat, 0 = bez grup (ranking województw). */
  groupBy: 0 | 2 | 4;
  /** TERYT → nagłówek jednostki lub grupy (rankingHeadings). */
  names: ReadonlyMap<string, string>;
}

/** Progi: przewaga lidera nad 2. miejscem, skok w rankingu, rozrzut grupy względem typowej, czołówka „na przekór”. */
export const LEAD_GAP = 0.2;
const JUMP_MIN = 3;
const JUMP_SHARE = 0.1;
const SPREAD_FACTOR = 1.5;
const TOP_SHARE = 0.1;

interface Entry { teryt: string; value: number; rank: number }

/** Kolejność jak w rankUnits: malejąco, a przy „niżej = lepiej” rosnąco; remisy dzielą miejsce. */
function rank(values: IndicatorValues, units: readonly SlugUnit[], year: number, asc: boolean): Entry[] {
  const idx = values.years.indexOf(year);
  if (idx < 0) return [];
  const list = units.flatMap((u) => {
    const v = values.values[u.teryt]?.[idx];
    return typeof v === 'number' && Number.isFinite(v) ? [{ teryt: u.teryt, value: v, rank: 0 }] : [];
  });
  list.sort((x, y) => (asc ? x.value - y.value : y.value - x.value) || x.teryt.localeCompare(y.teryt));
  list.forEach((e, i) => (e.rank = i > 0 && list[i - 1]!.value === e.value ? list[i - 1]!.rank : i + 1));
  return list;
}

const middle = (xs: readonly number[]) => {
  const s = [...xs].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
/** „Województwo lubuskie” → „województwo lubuskie” w środku zdania. */
const inline = (name: string) => name.replace(/^(Województwo|Powiat) /, (m) => m.toLowerCase());

/** Obserwacje dla jednego rankingu: `units` to jednostki z zakresu rankingu (jeden poziom). */
export function rankingInsights(values: IndicatorValues, units: readonly SlugUnit[], years: InsightYears, o: InsightOptions): RankingInsight[] {
  const asc = o.higherIsBetter === false;
  const now = rank(values, units, years.year, asc);
  if (now.length < 2) return [];
  const name = (t: string) => o.names.get(t) ?? units.find((u) => u.teryt === t)?.name ?? t;
  const show = (v: number) => showValue(v, o.unit);
  const gus = `GUS, ${years.year}`;
  const out: RankingInsight[] = [];

  // 1. Przewaga lidera nad 2. miejscem (względem wartości 2. miejsca), tylko dla wartości dodatnich.
  const [first, second] = [now[0]!, now[1]!];
  if (first.value > 0 && second.value > 0) {
    const gap = Math.abs(first.value - second.value) / second.value;
    if (gap >= LEAD_GAP) {
      const sentence = `${name(first.teryt)} ma ${show(first.value)}, o ${plNumber(Math.round(gap * 100))}% ${first.value > second.value ? 'więcej' : 'mniej'} niż ${name(second.teryt)} na 2. miejscu (${show(second.value)}; ${gus}).`;
      out.push({ kind: 'lead-gap', sentence, teryt: [first.teryt, second.teryt] });
    }
  }

  // 2. Największy awans i spadek od roku bazowego (miejsca liczone wśród jednostek z danymi w obu latach).
  if (years.since < years.year && values.years.includes(years.since)) {
    const both = new Set(rank(values, units, years.since, asc).map((e) => e.teryt));
    const later = rank(values, units.filter((u) => both.has(u.teryt)), years.year, asc);
    const earlier = new Map(rank(values, units.filter((u) => later.some((e) => e.teryt === u.teryt)), years.since, asc).map((e) => [e.teryt, e.rank]));
    const moves = later.map((e) => ({ teryt: e.teryt, from: earlier.get(e.teryt)!, to: e.rank }));
    const min = Math.max(JUMP_MIN, Math.ceil(JUMP_SHARE * later.length));
    const up = moves.reduce<(typeof moves)[number] | null>((m, x) => (x.from - x.to >= min && (!m || x.from - x.to > m.from - m.to) ? x : m), null);
    const down = moves.reduce<(typeof moves)[number] | null>((m, x) => (x.to - x.from >= min && (!m || x.to - x.from > m.to - m.from) ? x : m), null);
    const move = (label: string, x: (typeof moves)[number]) =>
      `${label} od ${years.since} r.: ${name(x.teryt)} – z ${x.from}. na ${x.to}. miejsce wśród ${plNumber(later.length)} jednostek (${gus}).`;
    if (up) out.push({ kind: 'rank-up', sentence: move('Największy awans', up), teryt: [up.teryt] });
    if (down) out.push({ kind: 'rank-down', sentence: move('Największy spadek', down), teryt: [down.teryt] });
  }

  if (o.groupBy === 0) return out;
  const groups = new Map<string, Entry[]>();
  for (const e of now) {
    const g = e.teryt.slice(0, o.groupBy);
    if (groups.has(g)) groups.get(g)!.push(e);
    else groups.set(g, [e]);
  }
  const full = [...groups].filter(([, list]) => list.length >= 2);
  const groupWord = o.groupBy === 2 ? 'województwie' : 'powiecie';

  // 3. Grupa z największym rozrzutem, gdy wyraźnie większym niż typowy (mediana rozrzutów grup).
  const ranges = full.map(([g, list]) => {
    const lo = list.reduce((m, e) => (e.value < m.value ? e : m));
    const hi = list.reduce((m, e) => (e.value > m.value ? e : m));
    return { g, lo, hi, range: hi.value - lo.value };
  });
  const widest = ranges.reduce<(typeof ranges)[number] | null>((m, r) => (!m || r.range > m.range ? r : m), null);
  if (widest && ranges.length >= 3 && widest.range > 0 && widest.range >= SPREAD_FACTOR * middle(ranges.map((r) => r.range))) {
    const sentence = `Największy rozrzut wartości w jednym ${groupWord}: ${inline(name(widest.g))} – od ${show(widest.lo.value)} (${name(widest.lo.teryt)}) do ${show(widest.hi.value)} (${name(widest.hi.teryt)}; ${gus}).`;
    out.push({ kind: 'spread', sentence, teryt: [widest.lo.teryt, widest.hi.teryt] });
  }

  // 4. „Na przekór”: jednostka z czołówki (10% rankingu) w grupie z dolnej 1/3 według mediany grupy.
  const medians = full.map(([g, list]) => ({ g, med: middle(list.map((e) => e.value)) }));
  medians.sort((x, y) => (asc ? x.med - y.med : y.med - x.med));
  const groupRank = new Map(medians.map((m, i) => [m.g, i + 1]));
  const topMax = Math.max(1, Math.floor(TOP_SHARE * now.length));
  const contrary = medians.length >= 3 ? now.find((e) => e.rank <= topMax && (groupRank.get(e.teryt.slice(0, o.groupBy)) ?? 0) > (2 * medians.length) / 3) : undefined;
  if (contrary) {
    const g = contrary.teryt.slice(0, o.groupBy);
    const med = medians.find((m) => m.g === g)!.med;
    const sentence = `${name(contrary.teryt)} zajmuje ${contrary.rank}. miejsce (${show(contrary.value)}), choć ${inline(name(g))} jako całość jest na ${groupRank.get(g)}. miejscu z ${medians.length} według mediany (${show(med)}; ${gus}).`;
    out.push({ kind: 'contrary', sentence, teryt: [contrary.teryt] });
  }
  return out;
}

/** Obserwacje strony (W42-S13): rok bazowy = najwcześniejszy rok z ostatnich 10 lat; grupy = województwa albo powiaty. */
export function insightsFor(spec: RankingSpec, year: number | null, values: IndicatorValues, ctx: RankingContext): RankingInsight[] {
  const ind = ctx.indicators.find((i) => i.id === spec.indicatorId);
  if (year === null || !ind) return [];
  const voiv = spec.voivodeship;
  const scope = ctx.units.filter((u) => u.level === spec.level && (!voiv || u.teryt.startsWith(voiv)));
  const since = values.years.find((y) => y >= year - 10 && y < year) ?? year;
  const groupBy = spec.level === 'woj' ? 0 : voiv ? 4 : 2;
  return rankingInsights(values, scope, { year, since }, { unit: ind.unit, higherIsBetter: ind.higherIsBetter ?? null, groupBy, names: ctx.headings });
}

/** Sekcja nad tabelą: zdania z linkami do stron miejsc (pierwsze wystąpienie nazwy staje się linkiem). */
export function insightsSection(insights: readonly RankingInsight[], names: ReadonlyMap<string, string>, paths: Pick<UnitPaths, 'pathByTeryt'>): string {
  if (insights.length === 0) return '';
  const item = (x: RankingInsight) => {
    let html = text(x.sentence);
    for (const t of x.teryt) {
      const [n, p] = [names.get(t), paths.pathByTeryt.get(t)];
      if (n && p && html.includes(text(n))) html = html.replace(text(n), () => a(p, n));
    }
    return `<li class="mt-2 max-w-prose">${html}</li>`;
  };
  return `<section aria-labelledby="ciekawe" class="${SECTION}"><h2 id="ciekawe" class="${H2}">Co ciekawego w tym rankingu</h2>
<ul class="mt-3 list-disc pl-6">${insights.map(item).join('')}</ul></section>`;
}
