// Zdania wyróżników (docs/CIEKAWOSTKI.md §C7): stałe szablony z odmianą, bez ocen i wzmacniaczy (tone-guard).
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
  /** Drugi wskaźnik pary J (nazwa i jednostka). */
  second?: { subject: string; unit: string };
}

interface LevelWords {
  /** „Jedyna gmina” / „Jedyny powiat” / „Jedyne województwo” + zaimek „która/który/które” (typ J). */
  only: string;
  which: string;
  genPl: string;
  typical: string;
  every: string;
  neighboursGen: string;
  none: string;
}

const WORDS: Record<Level, LevelWords> = {
  gmi: { only: 'Jedyna gmina', which: 'która', genPl: 'gmin', typical: 'w typowej gminie', every: 'każdej', neighboursGen: 'sąsiednich gmin', none: 'żadna' },
  pow: { only: 'Jedyny powiat', which: 'który', genPl: 'powiatów', typical: 'w typowym powiecie', every: 'każdym', neighboursGen: 'sąsiednich powiatów', none: 'żaden' },
  woj: { only: 'Jedyne województwo', which: 'które', genPl: 'województw', typical: 'w typowym województwie', every: 'każdym', neighboursGen: 'sąsiednich województw', none: 'żadne' },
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

const lowerFirst = (s: string) => (/^\p{Lu}\p{Ll}/u.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
/** Nazwa skrócona na granicy słowa, bez wiszącego krótkiego słowa („w”, „na”, „–”) – ostatnia opcja zdania J. */
function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  const words = s.slice(0, max).split(' ').slice(0, -1);
  while (words.length > 1 && (words[words.length - 1].length <= 2 || /[–(,]$/u.test(words[words.length - 1]))) words.pop();
  return `${words.join(' ')}…`;
}
/** Skrajne J w procentach („w 5% najwyższych”) – próg COMBO.tail w combos.ts liczony z tej stałej. */
export const COMBO_TAIL_PCT = 5;
const MAX_SENTENCE = 180;

/**
 * Zdanie J, np. „Jedyna gmina w Polsce, która ma jednocześnie jedną z 5% najwyższych wartości: ranni (9,1 na 1000
 * mieszkańców, 2025) i jedną z 5% najniższych: dochody budżetu gminy na mieszkańca (3 120 zł, 2025).” Nazwy wskaźników
 * po dwukropku (bez odmiany), więc zdanie jest poprawne dla każdej nazwy GUS. Najdłuższa wersja mieszcząca się w 180 znakach.
 */
function comboSentence(h: Highlight, ctx: SentenceContext): string {
  const c = h.compare;
  if (c.kind !== 'J') return '';
  const w = WORDS[h.level];
  const side = (dir: number) => `5% ${dir === 1 ? 'najwyższych' : 'najniższych'}`;
  const [hi, lo] = [side(c.dir), side(c.secondDir)];
  const a = lowerFirst(ctx.subject);
  const b = lowerFirst(ctx.second?.subject ?? '');
  const va = `${valueText(h.value, ctx.unit)}, ${h.year}`;
  const vb = `${valueText(c.secondValue, ctx.second?.unit ?? '')}, ${c.secondYear}`;
  const year = c.secondYear === h.year ? `(${h.year})` : `(${h.year} i ${c.secondYear})`;
  const short = (x: string, y: string) => `${w.only} w Polsce w ${hi}: ${x} i zarazem w ${lo}: ${y} ${year}.`;
  const options = [
    `${w.only} w Polsce, ${w.which} ma jednocześnie jedną z ${hi} wartości: ${a} (${va}) i jedną z ${lo}: ${b} (${vb}).`,
    `${w.only} w Polsce w ${hi}: ${a} (${va}) i zarazem w ${lo}: ${b} (${vb}).`,
    short(a, b),
  ];
  const fit = options.find((x) => x.length <= MAX_SENTENCE);
  if (fit) return fit;
  const room = Math.floor((MAX_SENTENCE - short('', '').length) / 2);
  return short(clip(a, Math.max(room, room * 2 - b.length)), clip(b, Math.max(room, room * 2 - a.length)));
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
    case 'J':
      return comboSentence(h, ctx);
    case 'P':
      return `W ${c.typical} z ${c.of} wskaźników (${h.year}) ${ctx.name ?? 'to miejsce'} mieści się w środkowych 10% ${w.genPl} w Polsce.`;
  }
}

/** Duża liczba na karcie. */
export function highlightNumber(h: Highlight, unit: string): string {
  if (h.compare.kind === 'Z') return changeText(h, unit);
  if (h.compare.kind === 'M') return times(h.compare.ratio);
  if (h.compare.kind === 'P') return `${h.compare.typical} z ${h.compare.of}`;
  if (h.compare.kind === 'J') return `${int(h.compare.count)} z ${int(h.compare.total)} ${WORDS[h.level].genPl}`;
  return valueText(h.value, unit);
}

/** Linia źródła: „GUS BDL, 2025 · na 1000 mieszkańców”. */
export function highlightSource(h: Highlight, unit: string): string {
  // J łączy dwa wskaźniki o różnych jednostkach – jednostki są w zdaniu, w źródle tylko rok(i).
  if (h.compare.kind === 'J') return h.compare.secondYear === h.year ? `GUS BDL, ${h.year}` : `GUS BDL, ${h.year} i ${h.compare.secondYear}`;
  return unit ? `GUS BDL, ${h.year} · ${unit}` : `GUS BDL, ${h.year}`;
}
