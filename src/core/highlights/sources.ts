// Jeden zestaw źródeł wyróżników: 20 wskaźników głównych + biblioteka GUS (ten sam wybór co panel startowy).
// Czysta logika: wartości dostarcza robot (scripts/data/build-highlights.mjs).
import { dedupeKey, valenceFromName } from '../facts/anomaly-sources';
import type { IndicatorValues } from '../facts/types';
import type { HighlightSource, HighlightsConfig, SourceMeta } from './types';

export interface MainIndicator {
  id: string;
  name: string;
  unit: string;
  bdlVarId?: number;
}

/** Jednostki wskaźników głównych w formie do zdań (jak w pliku anomalii: „na 1000 mieszkańców”). */
const MAIN_UNITS: Record<string, string> = {
  osoba: 'osób',
  'os./km²': 'osób na km²',
  'na 1000': 'na 1000 mieszkańców',
  'na 10 tys.': 'na 10 tys. mieszkańców',
  lata: 'lat',
};

/** „Czytelnicy bibliotek publicznych na 1000 ludności” → „Czytelnicy bibliotek publicznych”; nawias z jednostką znika. */
export function mainSubject(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+na (1000|10 tys\.) ludności$/, '').trim();
}

/** Wskaźniki główne (public/data/values) w kształcie źródła. */
export function mainSources(indicators: readonly MainIndicator[], values: Readonly<Record<string, IndicatorValues>>): HighlightSource[] {
  const out: HighlightSource[] = [];
  for (const ind of indicators) {
    const v = values[ind.id];
    if (!v) continue;
    out.push({
      id: ind.id,
      name: mainSubject(ind.name),
      unit: MAIN_UNITS[ind.unit] ?? ind.unit,
      topic: ind.id,
      years: v.years,
      values: v.values,
      derived: false,
      ...(ind.bdlVarId ? { bdlVarId: ind.bdlVarId } : {}),
    });
  }
  return out;
}

/** Wskaźniki główne pierwsze; zmienna z biblioteki znika, gdy to ta sama zmienna BDL albo ta sama miara (dedupeKey + jednostka). */
export function mergeSources(main: readonly HighlightSource[], library: readonly HighlightSource[]): HighlightSource[] {
  const ids = new Set(main.map((s) => s.bdlVarId).filter((x): x is number => typeof x === 'number'));
  const keys = new Set(main.map((s) => `${dedupeKey(s.name)}|${s.unit}`));
  const out = [...main];
  for (const s of library) {
    const key = `${dedupeKey(s.name)}|${s.unit}`;
    if ((s.bdlVarId !== undefined && ids.has(s.bdlVarId)) || keys.has(key)) continue;
    keys.add(key);
    out.push(s);
  }
  return out;
}

const lower = (s: string) => s.toLocaleLowerCase('pl');
/** Dopiski „na 1000 ludności”, „na 1 mieszkańca”, „styczeń-grudzień” – jednostka jest osobno, a w kategorii by myliły. */
const PER_CAPITA_TAIL = /\s*\b(na|w przeliczeniu na) (1|10|100|1000|10000|10 tys\.|100 tys\.) (ludności|mieszkańc\p{L}*|osob\p{L}*)\b/giu;
const MONTHS = /\s*styczeń-grudzień/giu;

/** Nazwa do zdań: bez dopisku o przeliczeniu na mieszkańców, gdy jednostka już to mówi. */
export function displayName(name: string, unit: string): string {
  let clean = name.replace(MONTHS, '').trim();
  if (unit && lower(clean).endsWith(` ${lower(unit)}`)) clean = clean.slice(0, -unit.length - 1).trim();
  return /^na \d/.test(unit) ? clean.replace(PER_CAPITA_TAIL, '').trim() : clean;
}

/** Kategoria: wpis wskaźnika głównego albo pierwsza kategoria, której fragment pasuje do nazwy lub ścieżki katalogu. */
export function categoryOf(src: Pick<HighlightSource, 'id' | 'name' | 'path' | 'topic'>, config: HighlightsConfig): string {
  const own = (config.indicators as Record<string, { category: string }>)[src.id];
  if (own) return own.category;
  const name = lower(src.name.replace(PER_CAPITA_TAIL, ''));
  const path = lower(`${src.path ?? ''} ${src.topic}`.replace(PER_CAPITA_TAIL, ''));
  for (const c of config.categories) if (c.match.some((m) => name.includes(m))) return c.id;
  for (const c of config.categories) if (c.match.some((m) => path.includes(m))) return c.id;
  return 'inne';
}

/** Waga „emocjonalna”: wpis wskaźnika głównego albo waga kategorii × mnożniki z `boost` (wszystkie pasujące). */
export function weightOf(src: Pick<HighlightSource, 'id' | 'name'>, category: string, config: HighlightsConfig): number {
  const own = (config.indicators as Record<string, { weight: number }>)[src.id];
  if (own) return own.weight;
  const base = config.categories.find((c) => c.id === category)?.weight ?? 0.6;
  const name = lower(src.name);
  let boost = 1;
  for (const [k, v] of Object.entries(config.boost)) if (!k.startsWith('$') && typeof v === 'number' && name.includes(k)) boost *= v;
  return Math.round(base * boost * 1000) / 1000;
}

export function describe(src: HighlightSource, config: HighlightsConfig): SourceMeta {
  const category = categoryOf(src, config);
  const v = valenceFromName(src.id, src.name);
  return {
    id: src.id,
    name: src.label ?? displayName(src.name, src.unit),
    unit: src.unit,
    topic: src.topic,
    category,
    weight: weightOf(src, category, config),
    valence: v === 'up' ? 'u' : v === 'down' ? 'd' : '',
    derived: src.derived,
  };
}
