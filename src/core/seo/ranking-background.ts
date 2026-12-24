// Tło rankingu (docs/SEO.md D24): skala najmniej–typowo–najwięcej, zmiana typowej wartości rok po roku i wynik każdego
// województwa. Czyste funkcje na public/data/values; zdania ze stałych szablonów (D8).
import type { IndicatorValues } from '../profile/profile';
import { rankUnits } from '../ranking/ranking';
import type { Unit } from '../units/types';
import { median } from './ranking-answers';
import type { RankingLevel } from './ranking-page';
import { changeSince, plNumber, showValue } from './sentences';
import type { SlugUnit } from './slug';

/** Od tego roku liczymy zmiany (jak w „Pytaniach i odpowiedziach”). */
export const TREND_FROM = 2015;
/** Rok liczy się do porównań, gdy ma dane co najmniej tylu jednostek z rankingu. */
const COVERAGE = 0.9;
/** Krótszego okresu nie nazywamy zmianą w czasie. */
const MIN_SPAN = 3;

export const TYPICAL: Record<RankingLevel, string> = { gmi: 'typowa gmina', pow: 'typowy powiat', woj: 'typowe województwo' };
const COUNTED: Record<RankingLevel, string> = { gmi: 'gmin', pow: 'powiatów', woj: 'województw' };
const RELATIVE_SUFFIX = / od \d{4} r\.$/u;

export interface Place { teryt: string; name: string; path: string }
export interface Edge { value: string; /** Nazwy miejsc: jedno z linkiem albo null przy remisie. */ place: Place | null; count: number }
export interface TrendYear { year: number; value: number; text: string }
export interface Trend { years: TrendYear[]; from: number; to: number; change: string | null; up: number; down: number; compared: number }
export interface Area { place: Place; typical: string; high: { place: Place; value: string }; low: { place: Place; value: string } }
export interface RankingBackground { level: RankingLevel; unit: string; low: Edge; typical: string; high: Edge; trend: Trend | null; areas: Area[] }

export interface BackgroundInput {
  values: IndicatorValues;
  units: readonly SlugUnit[];
  level: RankingLevel;
  voivodeship: string | null;
  year: number | null;
  ind: { unit: string; higherIsBetter: boolean | null };
  headings: ReadonlyMap<string, string>;
  pathByTeryt: ReadonlyMap<string, string>;
  /** Adres wiersza województwa (np. ranking gmin w województwie); brak = strona województwa. */
  areaPath?: (voivodeship: SlugUnit) => string;
}

const at = (values: IndicatorValues, teryt: string, year: number): number | null => {
  const v = values.values[teryt]?.[values.years.indexOf(year)];
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
};

export const medianOf = (xs: readonly number[]) => median([...xs].sort((a, b) => a - b));

/** Pierwszy rok od 2015, z którym można porównać `year` (dane ≥ 90% jednostek, odstęp ≥ 3 lat); null = brak. */
export function baseYear(values: IndicatorValues, teryts: readonly string[], year: number): number | null {
  if (teryts.length === 0) return null;
  return values.years.find((y) => y >= TREND_FROM && y <= year - MIN_SPAN && teryts.filter((t) => at(values, t, y) !== null).length >= COVERAGE * teryts.length) ?? null;
}

/** Zmiana bez dopisku roku: „+4,2%”, „−3,0 pkt proc.”; null, gdy brakuje wartości z roku bazowego. */
export function changeFrom(values: IndicatorValues, teryt: string, now: number, from: number, unit: string): string | null {
  const before = at(values, teryt, from);
  return before === null ? null : (changeSince(now, { value: before, year: from }, unit)?.replace(RELATIVE_SUFFIX, '') ?? null);
}

/** Liczba zaokrąglona tak jak na stronie, żeby różnica zgadzała się z pokazanymi wartościami. */
const shown = (v: number) => Number(new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, useGrouping: false }).format(v));

/** Pod wartość w tabeli: sama liczba ze znakiem („−3,0”), jednostkę podaje nagłówek (`changeHeader`). */
export const bareChange = (s: string) => s.match(/^[+−]?[\d\s]+(?:,\d+)?%?/u)?.[0].trim() ?? s;

export function changeHeader(from: number, unit: string): string {
  const relative = changeSince(2, { value: 1, year: from }, unit)?.includes('%');
  return `zmiana od ${from} r.${relative ? '' : ` (${unit === '%' ? 'pkt proc.' : unit})`}`;
}

function trendOf(values: IndicatorValues, teryts: readonly string[], year: number, unit: string): Trend | null {
  const from = baseYear(values, teryts, year);
  if (from === null) return null;
  const years = values.years.filter((y) => y >= from && y <= year).flatMap((y) => {
    const nums = teryts.flatMap((t) => at(values, t, y) ?? []);
    const mid = nums.length >= COVERAGE * teryts.length ? medianOf(nums) : null;
    return mid === null ? [] : [{ year: y, value: mid, text: showValue(mid, unit) }];
  });
  const pairs = teryts.flatMap((t) => { const [a, b] = [at(values, t, from), at(values, t, year)]; return a === null || b === null ? [] : [b - a]; });
  const [first, last] = [years[0]!, years.at(-1)!];
  return {
    years, from, to: year,
    change: changeSince(shown(last.value), { value: shown(first.value), year: from }, unit)?.replace(RELATIVE_SUFFIX, '') ?? null,
    up: pairs.filter((d) => d > 0).length, down: pairs.filter((d) => d < 0).length, compared: pairs.length,
  };
}

/** Tło jednego rankingu; null bez danych (wtedy strona wygląda jak dotąd). */
export function rankingBackground(x: BackgroundInput): RankingBackground | null {
  const { values, level, year, ind } = x;
  if (year === null) return null;
  const scope = x.units.filter((u) => u.level === level && (!x.voivodeship || u.teryt.startsWith(x.voivodeship)));
  const ranked = [...rankUnits({ values, units: scope as unknown as Unit[], level, year, parentTeryt: x.voivodeship ?? undefined, higherIsBetter: ind.higherIsBetter })];
  if (ranked.length < 2) return null;
  const show = (v: number) => showValue(v, ind.unit);
  const place = (teryt: string): Place => ({ teryt, name: x.headings.get(teryt) ?? teryt, path: x.pathByTeryt.get(teryt) ?? '' });
  const nums = ranked.map((r) => r.value);
  const edge = (v: number): Edge => {
    const same = ranked.filter((r) => r.value === v);
    return { value: show(v), place: same.length === 1 ? place(same[0]!.teryt) : null, count: same.length };
  };
  const asc = ind.higherIsBetter === false;
  const areas = level === 'woj' || x.voivodeship ? [] : x.units.filter((u) => u.level === 'woj').flatMap((v) => {
    const own = ranked.filter((r) => r.teryt.startsWith(v.teryt)).sort((a, b) => b.value - a.value);
    if (own.length === 0) return [];
    const mid = medianOf(own.map((r) => r.value))!;
    const cell = (r: (typeof own)[number]) => ({ place: place(r.teryt), value: show(r.value) });
    return [{ mid, area: { place: { ...place(v.teryt), ...(x.areaPath ? { path: x.areaPath(v) } : {}) }, typical: show(mid), high: cell(own[0]!), low: cell(own.at(-1)!) } }];
  });
  return {
    level, unit: ind.unit,
    low: edge(Math.min(...nums)), typical: show(medianOf(nums)!), high: edge(Math.max(...nums)),
    trend: trendOf(values, ranked.map((r) => r.teryt), year, ind.unit),
    areas: areas.sort((a, b) => (asc ? a.mid - b.mid : b.mid - a.mid)).map((a) => a.area),
  };
}

const upper = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;

/** Zdania nad wykresem: typowa wartość wtedy i teraz oraz ile jednostek urosło i spadło. */
export function trendSentences(b: Pick<RankingBackground, 'level' | 'unit' | 'trend'>): string[] {
  const t = b.trend;
  if (!t || t.years.length < 2) return [];
  const [first, last] = [t.years[0]!, t.years.at(-1)!];
  return [
    `${upper(TYPICAL[b.level])}: ${first.text} w ${first.year} r. i ${last.text} w ${last.year} r.${t.change ? ` (${t.change})` : ''}.`,
    `Wartość wzrosła w ${plNumber(t.up)}, a spadła w ${plNumber(t.down)} z ${plNumber(t.compared)} porównanych ${COUNTED[b.level]}.`,
    ...(b.unit === 'zł' ? ['Kwoty nie uwzględniają inflacji.'] : []),
  ];
}
