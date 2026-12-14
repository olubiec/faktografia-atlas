// Zdania wyróżników (KONCEPT-WYROZNIKI §6): stałe szablony z odmianą, bez ocen i wzmacniaczy (tone-guard).
// Te same zdania na stronie startowej, w profilu i na stronach miejsc. Liczby formatem pl-PL (fmtNumber z kart startowych).
import { fmtNumber } from '../facts/anomaly-cards';
import { times } from '../facts/human-scale';
import type { Level } from '../facts/types';
import type { Highlight } from './types';

export interface SentenceContext {
  /** Nazwa wskaźnika do zdania (bez jednostki). */
  subject: string;
  unit: string;
  /** Nazwa miejsca (karta P). */
  name?: string;
  /** Nazwa województwa w mianowniku („małopolskie”) – typ W. */
  wojName?: string;
}

interface LevelWords {
  genPl: string;
  typical: string;
  every: string;
  neighboursGen: string;
  none: string;
}

const WORDS: Record<Level, LevelWords> = {
  gmi: { genPl: 'gmin', typical: 'w typowej gminie', every: 'każdej', neighboursGen: 'sąsiednich gmin', none: 'żadna' },
  pow: { genPl: 'powiatów', typical: 'w typowym powiecie', every: 'każdym', neighboursGen: 'sąsiednich powiatów', none: 'żaden' },
  woj: { genPl: 'województw', typical: 'w typowym województwie', every: 'każdym', neighboursGen: 'sąsiednich województw', none: 'żadne' },
};

export const levelWords = (level: Level): LevelWords => WORDS[level];

/** Liczba z odstępem tysięcy: „2 479”. */
const int = (n: number) => fmtNumber(Math.round(n));
/** Liczba do zdania: bardzo małe wartości z 2 cyframi znaczącymi („0,0012”), żeby nie wychodziło „0”. */
export const num = (n: number): string =>
  n !== 0 && Math.abs(n) < 0.1 ? n.toLocaleString('pl-PL', { maximumSignificantDigits: 2 }).replace('-', '−') : fmtNumber(n);
/** Wartość z jednostką: „6,6 na 1000 mieszkańców”, „12%”. */
export const valueText = (n: number, unit: string): string => (unit === '%' ? `${num(n)}%` : unit ? `${num(n)} ${unit}` : num(n));

/** „małopolskie” → „małopolskiego” (dopełniacz); wszystkie 16 nazw kończy się na „-ie”. */
export const wojGenitive = (name: string) => name.replace(/ie$/u, 'iego');
/** „małopolskie” → „małopolskim” (miejscownik: „w małopolskim”). */
export const wojLocative = (name: string) => name.replace(/ie$/u, 'im');

const ORDINAL = ['', 'najwyższa', 'druga najwyższa', 'trzecia najwyższa'];
const ORDINAL_LOW = ['', 'najniższa', 'druga najniższa', 'trzecia najniższa'];

/** Zmiana jako liczba ze znakiem: „+88%” albo „−1,4 pkt proc.” / „+1,3 na 1000 mieszkańców”. */
export function changeText(h: Highlight, unit: string): string {
  if (h.compare.kind !== 'Z') return '';
  const diff = h.value - h.compare.fromValue;
  const sign = diff > 0 ? '+' : '';
  if (!h.compare.absolute) return `${sign}${fmtNumber(Math.round((diff / h.compare.fromValue) * 100))}%`;
  if (unit === '%') return `${sign}${num(diff)} pkt proc.`;
  return `${sign}${unit.length <= 3 ? valueText(diff, unit) : num(diff)}`;
}

/** Id szablonu – do audytu powtarzalności (S08) i testów. */
export function highlightTemplate(h: Highlight): string {
  if (h.compare.kind === 'K') return h.compare.rank === 1 ? 'K1' : h.compare.beyond === 0 ? 'K0' : h.compare.beyond <= 100 ? 'Kr' : 'Kp';
  return h.type;
}

/** Pełne zdanie z liczbą, punktem odniesienia i rokiem. */
export function highlightSentence(h: Highlight, ctx: SentenceContext): string {
  const w = WORDS[h.level];
  const val = valueText(h.value, ctx.unit);
  const head = `${ctx.subject}: ${val} (${h.year})`;
  const c = h.compare;
  switch (c.kind) {
    case 'K': {
      if (c.rank === 1) return `${head} – ${c.dir === 1 ? 'najwięcej' : 'najmniej'} spośród ${int(c.total)} ${w.genPl} w Polsce.`;
      // Miejsce liczone od bliższego końca: N = ile jednostek ma wartość ściśle dalej + 1 (remisy jak w sporcie).
      const place = c.beyond + 1;
      const end = c.dir === 1 ? 'najwyższej' : 'najniższej';
      const of = `${int(c.total)} ${w.genPl} w Polsce`;
      if (c.beyond === 0) return `${head} – wspólne 1. miejsce wśród ${of} (od ${end} wartości).`;
      if (place <= 100) return `${head} – ${int(place)}. miejsce wśród ${of} (od ${end} wartości).`;
      // Procent w górę: „w pierwszych 3%” jest prawdą tylko, gdy miejsce / N ≤ 3%.
      const q = Math.max(1, Math.ceil((place / c.total) * 100));
      return `${head} – w pierwszych ${q}% spośród ${of} z ${c.dir === 1 ? 'najwyższą' : 'najniższą'} wartością.`;
    }
    case 'R':
      return `${head}. ${c.dir === 1 ? 'Co najmniej' : 'Najwyżej'} ${valueText(c.threshold, ctx.unit)} ma ${int(c.count)} z ${int(c.total)} ${w.genPl} w Polsce.`;
    case 'M':
      return `${head} – ${times(c.ratio)} niż ${w.typical} (${num(c.median)}).`;
    case 'Z': {
      const rising = h.value > c.fromValue;
      const what = rising ? 'wzrost' : 'spadek';
      const more = (c.dir === 1) === rising;
      // Krótką jednostkę (%, zł, m2) powtarzamy przy obu liczbach, długą („na 1000 mieszkańców”) tylko przy drugiej.
      const start = ctx.unit.length <= 3 ? valueText(c.fromValue, ctx.unit) : num(c.fromValue);
      const from = `${ctx.subject}: ${start} w ${c.fromYear} → ${val} w ${h.year} (${changeText(h, ctx.unit)}).`;
      if (c.rank === 1) return `${from} ${more ? 'Największy' : 'Najmniejszy'} ${what} spośród ${int(c.total)} ${w.genPl} w Polsce.`;
      return `${from} ${int(c.rank)}. ${more ? 'największy' : 'najmniejszy'} ${what} wśród ${int(c.total)} ${w.genPl}.`;
    }
    case 'S':
      return `${head} – ${c.dir === 1 ? 'więcej' : 'mniej'} niż w ${w.every} z ${c.count} ${w.neighboursGen} (od ${num(c.min)} do ${num(c.max)}).`;
    case 'W': {
      const ord = (c.dir === 1 ? ORDINAL : ORDINAL_LOW)[c.rank] ?? '';
      const woj = ctx.wojName ? ` województwa ${wojGenitive(ctx.wojName)}` : ' w województwie';
      return `${head} – ${ord} wartość wśród ${int(c.total)} ${w.genPl}${woj}.`;
    }
    case 'T':
      return `${head} – prawie tyle, co ${w.typical} w Polsce (${num(c.median)}).`;
    case 'P':
      return `W ${c.typical} z ${c.of} wskaźników (${h.year}) ${ctx.name ?? 'to miejsce'} mieści się w środkowych 10% ${w.genPl} w Polsce.`;
  }
}

/** Duża liczba na karcie. */
export function highlightNumber(h: Highlight, unit: string): string {
  if (h.compare.kind === 'Z') return changeText(h, unit);
  if (h.compare.kind === 'M') return times(h.compare.ratio);
  if (h.compare.kind === 'P') return `${h.compare.typical} z ${h.compare.of}`;
  return valueText(h.value, unit);
}

/** Linia źródła: „GUS BDL, 2025 · na 1000 mieszkańców”. */
export function highlightSource(h: Highlight, unit: string): string {
  return unit ? `GUS BDL, ${h.year} · ${unit}` : `GUS BDL, ${h.year}`;
}
