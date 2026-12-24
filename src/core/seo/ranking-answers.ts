// Sekcja „Pytania i odpowiedzi” rankingu (docs/SEO.md D12, D20): pytania z ranking-questions, odpowiedzi z tych samych liczb co tabela.
import type { IndicatorValues } from '../profile/profile';
import type { RankedUnit } from '../ranking/ranking';
import { AVERAGE_QUESTION } from './dwelling-rankings';
import type { RankingLevel } from './ranking-page';
import { rankingQuestions } from './ranking-questions';
import { plNumber, showValue } from './sentences';

export function median(sorted: readonly number[]): number | null {
  if (sorted.length === 0) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

/** Jednostka z największym wzrostem od 2015 r. (różnica w jednostce wskaźnika), gdy 2015 r. ma ≥ 90% jednostek z rankingu. */
function biggestRise(values: IndicatorValues, ranked: readonly RankedUnit[], year: number) {
  const from = year > 2015 ? values.years.indexOf(2015) : -1;
  const changes = from < 0 ? [] : ranked.flatMap((r) => { const old = values.values[r.teryt]?.[from]; return typeof old === 'number' ? [{ r, old, diff: r.value - old }] : []; });
  const best = changes.length >= 0.9 * ranked.length ? changes.reduce<(typeof changes)[number] | null>((m, c) => (!m || c.diff > m.diff ? c : m), null) : null;
  return best && best.diff > 0 ? best : null;
}

/** Średnia dla Polski z jednostką („75,7 m²”) albo null, gdy nie umiemy jej policzyć. */
export function averageText(ind: { id: string; unit: string }, year: number, average?: (id: string, year: number) => number | null): string | null {
  const value = average?.(ind.id, year) ?? null;
  return value === null ? null : showValue(Math.round(value * 10) / 10, ind.unit);
}

export interface AnswersInput {
  ind: { id: string; unit: string };
  short: string;
  level: RankingLevel;
  gen: string;
  where: string;
  year: number;
  high: { name: string; value: string };
  low: { name: string; value: string };
  median: number | null;
  average: string | null;
  ranked: readonly RankedUnit[];
  values: IndicatorValues;
  headings: ReadonlyMap<string, string>;
}

/** Najwyższa, najniższa, średnia dla Polski (gdy jest), mediana i największy wzrost od 2015 r. Kierunek według wartości, nie higherIsBetter. */
export function rankingAnswers(x: AnswersInput): { q: string; a: string }[] {
  const { ind, year, ranked, headings } = x;
  const gus = `(GUS, ${year})`;
  const ask = rankingQuestions({ id: ind.id, short: x.short, level: x.level, gen: x.gen, where: x.where });
  const rise = biggestRise(x.values, ranked, year);
  const by = rise && (ind.unit === '%' ? `${plNumber(rise.diff, 1)} pkt proc.` : showValue(rise.diff, ind.unit));
  return [
    { q: ask.high, a: `${x.high.name}: ${x.high.value} ${gus}.` },
    { q: ask.low, a: `${x.low.name}: ${x.low.value} ${gus}.` },
    ...(x.average === null ? [] : [{ q: AVERAGE_QUESTION[ind.id] ?? 'Jaka jest średnia dla Polski?', a: `Średnio ${x.average} (obliczone z danych GUS dla województw, ${year}).` }]),
    ...(x.median === null ? [] : [{ q: ask.mid, a: `Mediana dla ${plNumber(ranked.length)} ${x.gen} ${x.where} wynosi ${showValue(x.median, ind.unit)} ${gus}.` }]),
    ...(rise ? [{ q: ask.rise, a: `Największy wzrost: ${headings.get(rise.r.teryt) ?? rise.r.name} – o ${by}, z ${showValue(rise.old, ind.unit)} do ${showValue(rise.r.value, ind.unit)} ${gus}.` }] : []),
  ];
}
