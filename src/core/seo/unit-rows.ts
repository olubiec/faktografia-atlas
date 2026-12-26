// Tabela „Dane GUS” strony miejsca: wartość, typowa jednostka w kraju, miejsca i zmiana (docs/SEO.md §2, D24).
import type { IndicatorValues } from '../profile/profile';
import { medianOf, TYPICAL } from './ranking-background';
import { changeSince, plNumber, shortIndicatorName, showValue } from './sentences';
import type { SlugUnit } from './slug';
import type { PageIndicator, PageProfile, PageProfileItem, UnitPageContext } from './unit-page';

type Level = SlugUnit['level'];
/** `<poziom>:<wskaźnik>` → mediana kraju i jej rok. */
export type TypicalValues = ReadonlyMap<string, { value: number; year: number }>;

/** Mediany wszystkich wskaźników na trzech poziomach (ostatni rok z danymi co najmniej połowy jednostek). */
export function typicalValues(values: Readonly<Record<string, IndicatorValues>>, units: readonly SlugUnit[], indicators: readonly PageIndicator[]): TypicalValues {
  const out = new Map<string, { value: number; year: number }>();
  for (const level of ['woj', 'pow', 'gmi'] as const) {
    const teryts = units.filter((u) => u.level === level).map((u) => u.teryt);
    for (const { id } of indicators) {
      const data = values[id];
      for (let i = (data?.years.length ?? 0) - 1; data && i >= 0; i--) {
        const nums = teryts.flatMap((t) => data.values[t]?.[i] ?? []);
        if (nums.length * 2 < teryts.length) continue;
        out.set(`${level}:${id}`, { value: medianOf(nums)!, year: data.years[i]! });
        break;
      }
    }
  }
  return out;
}

/** Mediana tylko z tego samego roku co wartość miejsca. */
function typicalOf(typical: TypicalValues | undefined, ind: PageIndicator, level: Level, item: PageProfileItem): { typical?: string } {
  const own = item.fromParent ? 'pow' : level;
  const t = typical?.get(`${own}:${ind.id}`);
  if (!t || t.year !== item.year) return {};
  return { typical: `${TYPICAL[own]}: ${showValue(t.value, ind.unit)}` };
}

export interface PageRow {
  indicatorId: string;
  name: string;
  value: string;
  year: number;
  /** „typowa gmina: 7 226 osób” – mediana kraju (D24); przy danych powiatu na stronie gminy – „typowy powiat: …”. */
  typical?: string;
  rankVoivodeship: string | null;
  rankNational: string | null;
  change5: string | null;
  change10: string | null;
  /** TERYT jednostki nadrzędnej, gdy GUS podaje wskaźnik tylko dla niej (np. powiatu). */
  fromParent?: string;
}

export const latestYear = (profile: PageProfile, item: PageProfileItem) => {
  const years = profile.years?.[item.indicatorId];
  return years?.length ? years[years.length - 1] : item.year;
};

/** Wartość z serii sprzed `back` lat (gdy jest). */
export function valueBefore(profile: PageProfile, item: PageProfileItem, back: number) {
  const years = profile.years?.[item.indicatorId];
  if (!years || item.year === null) return null;
  const idx = years.indexOf(item.year - back);
  const value = idx >= 0 ? item.series[idx] : null;
  return value === null || value === undefined ? null : { value, year: item.year - back };
}

function changeText(profile: PageProfile, item: PageProfileItem, unit: string, back: number): string | null {
  const before = valueBefore(profile, item, back);
  return before && item.value !== null ? changeSince(item.value, before, unit) : null;
}

export function buildRows(profile: PageProfile, items: PageProfileItem[], ctx: Pick<UnitPageContext, 'indicators' | 'typical'>, level: SlugUnit['level'] = 'pow'): PageRow[] {
  const byId = new Map(items.map((i) => [i.indicatorId, i]));
  const rows: PageRow[] = [];
  for (const ind of ctx.indicators) {
    const item = byId.get(ind.id);
    if (!item || item.value === null || item.year === null) continue;
    rows.push({
      indicatorId: ind.id,
      name: shortIndicatorName(ind.name, ind.unit),
      value: showValue(item.value, ind.unit),
      year: item.year,
      ...typicalOf(ctx.typical, ind, level, item),
      rankVoivodeship: item.rankVoivodeship && item.totalVoivodeship ? `${item.rankVoivodeship}. z ${plNumber(item.totalVoivodeship)} w województwie` : null,
      rankNational: item.rankNational && item.totalNational ? `${item.rankNational}. z ${plNumber(item.totalNational)} w Polsce` : null,
      change5: changeText(profile, item, ind.unit, 5),
      change10: changeText(profile, item, ind.unit, 10),
      ...(item.fromParent ? { fromParent: item.fromParent } : {}),
    });
  }
  return rows;
}
