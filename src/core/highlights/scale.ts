// Skala „Na tle kraju” karty wyróżnika (docs/CIEKAWOSTKI.md §C9): pasek wypełniony do miejsca w stawce, kreska typowej
// jednostki w połowie i końce z nazwami miejsc. Jedna logika dla aplikacji (HighlightContext) i stron statycznych (highlight-html).
import type { Level } from '../facts/types';
import { plural } from '../facts/human-scale';
import { levelWords, valueText } from './sentences';
import type { DistTuple, EndsTuple, Highlight } from './types';

const TYPICAL: Record<Level, string> = { gmi: 'typowa gmina', pow: 'typowy powiat', woj: 'typowe województwo' };
const COUNT: Record<Level, [string, string, string]> = {
  gmi: ['gmina', 'gminy', 'gmin'],
  pow: ['powiat', 'powiaty', 'powiatów'],
  woj: ['województwo', 'województwa', 'województw'],
};

export interface ScaleEnd {
  /** Podpis: „najmniej”, „typowa gmina”, „najwięcej”. */
  title: string;
  text: string | null;
  /** Nazwa miejsca albo „418 gmin” przy remisie. */
  place: string | null;
}

export interface ScaleView {
  /** Pełny opis dla czytników ekranu. */
  label: string;
  /** „Wyżej niż 94% gmin w Polsce”. */
  headline: string;
  /** Jaka część stawki leży za miejscem, 0–100 (wypełnienie paska). */
  at: number;
  /** Podpis kreski w połowie paska; null bez rozkładu. */
  typical: ScaleEnd | null;
  /** W starszych plikach bez nazwy i wartości. */
  low: ScaleEnd;
  high: ScaleEnd;
}

/** Ile procent pozostałych jednostek ma wartość niższą i wyższą (w dół do całości, żeby nie zawyżać). */
export function shareOf(sorted: readonly number[], v: number): [below: number, above: number] {
  const others = sorted.length - 1;
  if (others < 1) return [0, 0];
  let below = 0;
  let above = 0;
  for (const x of sorted) {
    if (x < v) below++;
    else if (x > v) above++;
  }
  return [Math.floor((below / others) * 100), Math.floor((above / others) * 100)];
}

/** „powiat Sopot” → „Sopot”: miasta na prawach powiatu (kod powiatu od 61) bez słowa „powiat”. */
const placeName = (teryt: string, name: string) => (teryt.length === 4 && Number(teryt.slice(2)) >= 61 ? name.replace(/^powiat /u, '') : name);

/** Końce skali: nazwa jedynego miejsca z najniższą / najwyższą wartością albo liczba miejsc przy remisie. */
export function endsOf(at: ReadonlyMap<string, number>, sorted: readonly number[], nameOf: (teryt: string) => string): EndsTuple {
  const end = (v: number): string | number => {
    const ids = [...at].filter(([, x]) => x === v).map(([t]) => t);
    return ids.length === 1 ? placeName(ids[0]!, nameOf(ids[0]!)) : ids.length;
  };
  const lo = sorted[0]!;
  const hi = sorted[sorted.length - 1]!;
  return [end(lo), lo, end(hi), hi];
}

/** Udziały z pliku, a w starszych plikach – z porównania karty (R: poniżej progu, J: 5% krańcowych, T: środek). */
function sharesOf(h: Highlight): [number, number] | null {
  if (h.share) return h.share;
  const c = h.compare;
  const pair = (dir: 1 | -1, behind: number): [number, number] => (dir === 1 ? [behind, 100 - behind] : [100 - behind, behind]);
  if (c.kind === 'K' && c.total > 1) return pair(c.dir, Math.floor(((c.total - c.rank) / (c.total - 1)) * 100));
  if (c.kind === 'R' && c.total > 1) return pair(c.dir, Math.floor(((c.total - c.count) / (c.total - 1)) * 100));
  if (c.kind === 'J') return pair(c.dir, 95);
  return c.kind === 'T' ? [50, 50] : null;
}

/** Ile jednostek ma dany poziom (w przybliżeniu) – do sprawdzenia, czy GUS podaje dane dla prawie wszystkich. */
const ALL: Record<Level, number> = { gmi: 2479, pow: 380, woj: 16 };

/** „gmin w Polsce”, a gdy części gmin brakuje w danych (albo tego nie wiemy) – „porównanych gmin w Polsce”. */
function peersOf(h: Highlight): string {
  const all = 'total' in h.compare && h.compare.total >= ALL[h.level] * 0.95;
  return `${all ? '' : 'porównanych '}${levelWords(h.level).genPl} w Polsce`;
}

function headlineOf([below, above]: [number, number], peers: string): string {
  const same = 100 - below - above;
  if (Math.abs(below - above) <= 4 && same <= 4) return `Blisko środka wśród ${peers}`;
  if (above === 0 && below >= 100) return `Najwyższa wartość wśród ${peers}`;
  if (below === 0 && above >= 100) return `Najniższa wartość wśród ${peers}`;
  if (same > below && same > above) return `Tyle samo co ${same}% ${peers}`;
  return below >= above ? `Wyżej niż ${below}% ${peers}` : `Niżej niż ${above}% ${peers}`;
}

/** Dane skali albo null, gdy nie da się uczciwie wskazać miejsca w stawce. */
export function scaleView(h: Highlight, unit: string, name: string, dist: DistTuple | null | undefined, ends: EndsTuple | null | undefined): ScaleView | null {
  const shares = sharesOf(h);
  if (!shares) return null;
  const w = levelWords(h.level);
  const headline = headlineOf(shares, peersOf(h));
  const place = (p: string | number) => (typeof p === 'number' ? `${p.toLocaleString('pl-PL')} ${plural(p, COUNT[h.level])}` : p);
  const low: ScaleEnd = { title: 'najmniej', place: ends ? place(ends[0]) : null, text: ends ? valueText(ends[1], unit) : null };
  const high: ScaleEnd = { title: 'najwięcej', place: ends ? place(ends[2]) : null, text: ends ? valueText(ends[3], unit) : null };
  const parts = [
    `${name}: ${valueText(h.value, unit)}`,
    ...(dist ? [`mediana ${w.genPl} w Polsce: ${valueText(dist[0], unit)}`] : []),
    headline.charAt(0).toLocaleLowerCase('pl') + headline.slice(1),
    ...(ends ? [`najmniej: ${low.place}, ${low.text}`, `najwięcej: ${high.place}, ${high.text}`] : []),
  ];
  return {
    label: parts.join('; '),
    headline,
    at: Math.round((shares[0] + 100 - shares[1]) / 2),
    typical: dist ? { title: TYPICAL[h.level], place: null, text: valueText(dist[0], unit) } : null,
    low,
    high,
  };
}

/** Liczba na skali: krótka jednostka (%, zł) zostaje, długą („na 1000 mieszkańców”) podaje już duża liczba karty. */
export const shortText = (text: string, unit: string): string => (unit.length > 3 && text.endsWith(` ${unit}`) ? text.slice(0, -unit.length - 1) : text);
