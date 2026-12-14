// Pytania i odpowiedzi na stronie rankingu (W40-S02, docs/SEO.md D11, D12). Czysta funkcja, bez Reacta.
// Każda odpowiedź to jedno zdanie z liczbą, rokiem i „GUS”, liczone wyłącznie z serii public/data/values/<id>.json.
import type { IndicatorValues } from '../profile/profile';
import type { RankedUnit } from '../ranking/ranking';
import { plNumber, showValue } from './sentences';

export interface RankingAnswer {
  q: string;
  a: string;
}

/** Podmiot pytania „Które/Który/Która … ma …?” według dopełniacza poziomu (LEVELS[…].gen). */
const WHICH: Record<string, string> = { województw: 'Które województwo', powiatów: 'Który powiat', gmin: 'Która gmina' };
/** Rok bazowy pytania o zmianę i wymagany udział jednostek z danymi w tym roku. */
const BASE_YEAR = 2015;
const BASE_COVERAGE = 0.9;

/** Mediana posortowanej rosnąco listy (ta sama w zdaniu wstępnym rankingu i w odpowiedzi). */
export function median(sorted: readonly number[]): number | null {
  if (sorted.length === 0) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

interface AnswerInput {
  ranked: readonly RankedUnit[];
  values: IndicatorValues;
  year: number;
  /** Dopełniacz liczby mnogiej poziomu: „województw”, „powiatów”, „gmin”. */
  gen: string;
  short: string;
  unit: string;
  where: string;
  name: (teryt: string, fallback: string) => string;
}

/** Odpowiedzi na pytania poboczne. Kierunek według wartości (nie higherIsBetter); liczby tylko z serii. */
export function rankingAnswers({ ranked, values, year, gen, short, unit, where, name }: AnswerInput): RankingAnswer[] {
  if (ranked.length === 0) return [];
  const src = `(GUS, ${year})`;
  // Tabela jest posortowana po wartości; przy remisie bierzemy ten koniec tabeli, który pokazuje strona.
  const head = ranked[0]!;
  const tail = ranked.at(-1)!;
  const [max, min] = head.value >= tail.value ? [head, tail] : [tail, head];
  const subject = `${WHICH[gen] ?? 'Która jednostka'} ${where} ma`;
  const med = median(ranked.map((r) => r.value).sort((a, b) => a - b));
  const answers: RankingAnswer[] = [
    { q: `${subject} najwyższą wartość wskaźnika „${short}”?`, a: `Najwyższą wartość ma ${name(max.teryt, max.name)}: ${showValue(max.value, unit)} ${src}.` },
    { q: `${subject} najniższą wartość wskaźnika „${short}”?`, a: `Najniższą wartość ma ${name(min.teryt, min.name)}: ${showValue(min.value, unit)} ${src}.` },
  ];
  if (med !== null) {
    answers.push({ q: `Ile wynosi wskaźnik „${short}” ${where} (mediana ${gen})?`, a: `Mediana ${gen} ${where} wynosi ${showValue(med, unit)} ${src}.` });
  }
  // Zmiana od 2015 r.: tylko gdy rok bazowy ma dane dla ≥ 90% jednostek z rankingu.
  const base = values.years.indexOf(BASE_YEAR);
  if (base < 0 || year === BASE_YEAR) return answers;
  const changes = ranked.flatMap((r) => {
    const before = values.values[r.teryt]?.[base];
    return typeof before === 'number' ? [{ r, before, diff: r.value - before }] : [];
  });
  if (changes.length < BASE_COVERAGE * ranked.length) return answers;
  const top = changes.reduce((m, c) => (c.diff > m.diff ? c : m));
  if (top.diff <= 0) return answers; // nigdzie nie wzrosło – pytanie nie miałoby odpowiedzi
  const diff = unit === '%' ? `${plNumber(top.diff, 1)} pkt proc.` : showValue(top.diff, unit);
  answers.push({
    q: `Gdzie wśród ${gen} ${where} wskaźnik „${short}” wzrósł najbardziej od ${BASE_YEAR} r.?`,
    a: `Najbardziej wzrósł: ${name(top.r.teryt, top.r.name)}, o +${diff} – z ${showValue(top.before, unit)} w ${BASE_YEAR} r. do ${showValue(top.r.value, unit)} ${src}.`,
  });
  return answers;
}
