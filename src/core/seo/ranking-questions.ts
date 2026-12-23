// Pytania w sekcji „Pytania i odpowiedzi” rankingu językiem, którym ludzie pytają (docs/SEO.md D12, D20).
// Stałe szablony na wskaźnik; bez wpisu zostaje pytanie z nazwą urzędową. Liczb tu nie ma.
import type { RankingLevel } from './ranking-page';

interface Phrases {
  /** Po „Które województwo ma …”. */
  high: string;
  low: string;
  /** Początek pytania o medianę: „Jaka jest typowa …”. */
  mid: string;
  /** Po „Gdzie od 2015 r. najbardziej …”. */
  rise: string;
}

const PHRASES: Readonly<Record<string, Phrases>> = {
  population: { high: 'najwięcej mieszkańców', low: 'najmniej mieszkańców', mid: 'Jaka jest typowa liczba mieszkańców', rise: 'przybyło mieszkańców' },
  density: { high: 'największą gęstość zaludnienia', low: 'najmniejszą gęstość zaludnienia', mid: 'Jaka jest typowa gęstość zaludnienia', rise: 'wzrosła gęstość zaludnienia' },
  'natural-increase': { high: 'najwyższy przyrost naturalny', low: 'najniższy przyrost naturalny', mid: 'Jaki jest typowy przyrost naturalny', rise: 'wzrósł przyrost naturalny' },
  'migration-balance': { high: 'najwyższe saldo migracji', low: 'najniższe saldo migracji', mid: 'Jakie jest typowe saldo migracji', rise: 'wzrosło saldo migracji' },
  'share-65plus': { high: 'największy odsetek seniorów', low: 'najmniejszy odsetek seniorów', mid: 'Jaki jest typowy odsetek seniorów', rise: 'wzrósł odsetek seniorów' },
  'median-age': { high: 'najstarszych mieszkańców', low: 'najmłodszych mieszkańców', mid: 'Jaki jest typowy wiek mieszkańców', rise: 'wzrosła mediana wieku' },
  'unemployment-rate': { high: 'najwyższe bezrobocie', low: 'najniższe bezrobocie', mid: 'Jakie jest typowe bezrobocie', rise: 'wzrosło bezrobocie' },
  'unemployed-share-working-age': { high: 'największy odsetek bezrobotnych', low: 'najmniejszy odsetek bezrobotnych', mid: 'Jaki jest typowy odsetek bezrobotnych', rise: 'wzrósł odsetek bezrobotnych' },
  'avg-wage': { high: 'najwyższą średnią pensję', low: 'najniższą średnią pensję', mid: 'Jaka jest typowa średnia pensja', rise: 'wzrosła średnia pensja' },
  'income-per-capita': { high: 'najwyższe dochody budżetu na mieszkańca', low: 'najniższe dochody budżetu na mieszkańca', mid: 'Jakie są typowe dochody budżetu na mieszkańca', rise: 'wzrosły dochody budżetu na mieszkańca' },
  'spending-per-capita': { high: 'najwyższe wydatki budżetu na mieszkańca', low: 'najniższe wydatki budżetu na mieszkańca', mid: 'Jakie są typowe wydatki budżetu na mieszkańca', rise: 'wzrosły wydatki budżetu na mieszkańca' },
  'regon-per-10k': { high: 'najwięcej firm na 10 tys. osób', low: 'najmniej firm na 10 tys. osób', mid: 'Jaka jest typowa liczba firm na 10 tys. osób', rise: 'wzrosła liczba firm na 10 tys. osób' },
  'dwellings-per-1000': { high: 'najwięcej nowych mieszkań na 1000 osób', low: 'najmniej nowych mieszkań na 1000 osób', mid: 'Jaka jest typowa liczba nowych mieszkań na 1000 osób', rise: 'wzrosła liczba nowych mieszkań na 1000 osób' },
  'dwelling-area-per-person': { high: 'najwięcej metrów mieszkania na osobę', low: 'najmniej metrów mieszkania na osobę', mid: 'Ile metrów mieszkania przypada zwykle na osobę', rise: 'wzrósł metraż mieszkania na osobę' },
  'forest-cover': { high: 'największą lesistość', low: 'najmniejszą lesistość', mid: 'Jaka jest typowa lesistość', rise: 'wzrosła lesistość' },
  'sewerage-share': { high: 'największy odsetek mieszkańców z kanalizacją', low: 'najmniejszy odsetek mieszkańców z kanalizacją', mid: 'Jaki jest typowy odsetek mieszkańców z kanalizacją', rise: 'wzrósł odsetek mieszkańców z kanalizacją' },
  'preschool-3-6': { high: 'największy odsetek dzieci w przedszkolach', low: 'najmniejszy odsetek dzieci w przedszkolach', mid: 'Jaki jest typowy odsetek dzieci w przedszkolach', rise: 'wzrósł odsetek dzieci w przedszkolach' },
  'library-readers-per-1000': { high: 'najwięcej czytelników bibliotek na 1000 osób', low: 'najmniej czytelników bibliotek na 1000 osób', mid: 'Jaka jest typowa liczba czytelników bibliotek na 1000 osób', rise: 'wzrosła liczba czytelników bibliotek na 1000 osób' },
  'tourist-nights-per-1000': { high: 'najwięcej noclegów turystów na 1000 osób', low: 'najmniej noclegów turystów na 1000 osób', mid: 'Jaka jest typowa liczba noclegów turystów na 1000 osób', rise: 'wzrosła liczba noclegów turystów na 1000 osób' },
  'cars-per-1000': { high: 'najwięcej samochodów na 1000 osób', low: 'najmniej samochodów na 1000 osób', mid: 'Jaka jest typowa liczba samochodów na 1000 osób', rise: 'wzrosła liczba samochodów na 1000 osób' },
  // Zmienne z biblioteki (config/seo.json → libraryRankings).
  b149128: { high: 'najwyższe wpływy z PIT na mieszkańca', low: 'najniższe wpływy z PIT na mieszkańca', mid: 'Jakie są typowe wpływy z PIT na mieszkańca', rise: 'wzrosły wpływy z PIT na mieszkańca' },
  b458603: { high: 'najwyższą zmianę liczby mieszkańców na 1000 osób', low: 'najniższą zmianę liczby mieszkańców na 1000 osób', mid: 'Jaka jest typowa roczna zmiana liczby mieszkańców', rise: 'wzrosła roczna zmiana liczby mieszkańców' },
  b450540: { high: 'najwięcej urodzeń na 1000 osób', low: 'najmniej urodzeń na 1000 osób', mid: 'Jaka jest typowa liczba urodzeń na 1000 osób', rise: 'wzrosła liczba urodzeń na 1000 osób' },
  b60583: { high: 'najwięcej osób na jedną aptekę', low: 'najmniej osób na jedną aptekę', mid: 'Ile osób przypada zwykle na jedną aptekę', rise: 'przybyło osób na jedną aptekę' },
  b475803: { high: 'najwięcej odpadów na mieszkańca', low: 'najmniej odpadów na mieszkańca', mid: 'Ile odpadów rocznie przypada zwykle na mieszkańca', rise: 'wzrosła ilość odpadów na mieszkańca' },
  b288082: { high: 'najwięcej dróg dla rowerów na 10 tys. osób', low: 'najmniej dróg dla rowerów na 10 tys. osób', mid: 'Ile kilometrów dróg dla rowerów przypada zwykle na 10 tys. osób', rise: 'przybyło dróg dla rowerów na 10 tys. osób' },
  b410641: { high: 'największy odsetek dzieci w żłobkach', low: 'najmniejszy odsetek dzieci w żłobkach', mid: 'Jaki jest typowy odsetek dzieci w żłobkach', rise: 'wzrósł odsetek dzieci w żłobkach' },
};

const WHICH: Record<RankingLevel, string> = { woj: 'Które województwo', pow: 'Który powiat', gmi: 'Która gmina' };
const IN_WHICH: Record<RankingLevel, string> = { woj: 'W którym województwie', pow: 'W którym powiecie', gmi: 'W której gminie' };

export interface QuestionInput { id: string; short: string; level: RankingLevel; gen: string; where: string }
export interface Questions { high: string; low: string; mid: string; rise: string }

/** Cztery pytania rankingu: najwyższa i najniższa wartość, mediana, największy wzrost od 2015 r. */
export function rankingQuestions({ id, short, level, gen, where }: QuestionInput): Questions {
  const median = `(mediana ${gen} ${where})?`;
  // Dokładnie to pytanie przyniosło najwięcej wyświetleń w grudniu 2026 (docs/SEO.md D20).
  if (id === 'b60572') {
    const area = 'przeciętna powierzchnia użytkowa mieszkania';
    return {
      high: `${IN_WHICH[level]} ${area} jest największa?`,
      low: `${IN_WHICH[level]} ${area} jest najmniejsza?`,
      mid: `Jaka jest typowa powierzchnia mieszkania ${median}`,
      rise: 'Gdzie od 2015 r. najbardziej wzrosła powierzchnia mieszkania?',
    };
  }
  const p = PHRASES[id];
  if (p) {
    return {
      high: `${WHICH[level]} ${where} ma ${p.high}?`,
      low: `${WHICH[level]} ${where} ma ${p.low}?`,
      mid: `${p.mid} ${median}`,
      rise: `Gdzie od 2015 r. najbardziej ${p.rise}?`,
    };
  }
  const about = `wartość wskaźnika „${short}”`;
  return {
    high: `${WHICH[level]} ${where} ma najwyższą ${about}?`,
    low: `${WHICH[level]} ${where} ma najniższą ${about}?`,
    mid: `Ile wynosi „${short}” ${median}`,
    rise: `Gdzie ${about} wzrosła najbardziej od 2015 r.?`,
  };
}

type Edge = { name: string; value: string };
const capital = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;

/** Pierwsze zdanie rankingu (D21): od razu odpowiedź, gdzie jest najwięcej i najmniej; null bez potocznej frazy. */
export function rankingAnswerLead(id: string, where: string, high: Edge, low: Edge, year: number): string | null {
  const p = PHRASES[id];
  return p ? `${capital(p.high)} ${where} ma ${high.name} (${high.value}), a ${p.low} – ${low.name} (${low.value}). Dane GUS za ${year} r.` : null;
}
