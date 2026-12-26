// Zrozumiałe nazwy wskaźników z biblioteki GUS (docs/CIEKAWOSTKI.md §C10). Trzy źródła, po kolei:
// 1) gotowa nazwa z config/indicator-names.json (`ids`), 2) szablon tematu (`topics`) – działa też dla wskaźników,
// które GUS doda później, 3) nazwa z automatu (standaloneName) po poprawkach (`replace`).
// Słownik przychodzi parametrem: strona dociąga go razem ze spisem biblioteki, robot czyta z dysku.
import { normalize } from '../search/normalize';
import { standaloneName } from './standalone-name';

export interface NameRules {
  /** [wzór, zamiennik] – poprawki stylu GUS w nazwie z automatu i w szablonie. */
  replace: string[][];
  /** [początek tematu, szablon z {n}, nazwa dla „ogółem”]. */
  topics: string[][];
  /** Numer zmiennej BDL → gotowa nazwa. */
  ids: Record<string, string>;
}

export type NamedVariable = { id: string; n: string; c?: string };

interface Compiled { replace: [RegExp, string][]; topics: { start: string; rule: string[] }[] }
/** Słownik przygotowany raz: nazwy dostaje naraz ok. 3700 wskaźników, a strona nie może w tym czasie stanąć. */
const compiled = new WeakMap<NameRules, Compiled>();
function rulesOf(names: NameRules): Compiled {
  const hit = compiled.get(names);
  if (hit) return hit;
  const list: Compiled = {
    replace: names.replace.map(([re, to]) => [new RegExp(re!, 'gu'), to!]),
    topics: names.topics.map((rule) => ({ start: normalize(rule[0]!), rule })),
  };
  compiled.set(names, list);
  return list;
}

const polish = (s: string, names: NameRules) => rulesOf(names).replace.reduce((t, [re, to]) => t.replace(re, to), s).replace(/\s{2,}/g, ' ').trim();
const upperFirst = (s: string) => s.charAt(0).toLocaleUpperCase('pl') + s.slice(1);

/** „ogółem – do 40 m²” → „do 40 m²”; „rynek wtórny – ogółem” → „rynek wtórny”; samo „ogółem” → pusty napis. */
const withoutTotals = (s: string) =>
  s.split(/\s+–\s+/).filter((p) => !/^(ogółem|razem)$/iu.test(p)).join(', ').replace(/\s+ogółem$/iu, '');

/** Nazwa z szablonu tematu albo null, gdy temat go nie ma. */
function fromTopic(v: NamedVariable, names: NameRules): string | null {
  const topic = normalize((v.c ?? '').split(' > ').pop() ?? '');
  const rule = rulesOf(names).topics.find(({ start }) => topic.startsWith(start))?.rule;
  if (!rule) return null;
  const inner = withoutTotals(polish(v.n, names));
  if (!inner) return rule[2] ?? null;
  return upperFirst(rule[1]!.replace('{n}', inner));
}

/** Nazwa, którą widzi czytelnik. */
export function clearName(v: NamedVariable, names: NameRules): string {
  return names.ids[v.id] ?? fromTopic(v, names) ?? polish(standaloneName(v.n, v.c), names);
}

const MAX_LENGTH = 90;
const PROBLEMS: [RegExp, string][] = [
  [/\b(PKOB|PKD|COICOP|EPC|NUTS|MPZP|JST|BAEL|BERD)\b|B\s?\+\s?R|\b[Ss]ekcj[aei]\s+[A-U]\b/u, 'kod albo skrót urzędowy'],
  [/(^|\s)wg\s|według nowej|rok poprzedni/iu, 'zapis z tabeli GUS'],
  [/^(w|we|z|ze|na|do|od|o|po|wg|poniżej|powyżej|będąc\p{L}*|służąc\p{L}*|pobierając\p{L}*|pozostając\p{L}*)\s/iu, 'urwany początek'],
  [/^[\d"„<>]/u, 'zaczyna się od liczby albo cudzysłowu'],
  [/^(ogółem|razem|mężczyźni|kobiety|chłopcy|dziewczęta|miasta?|wieś|pozostałe|inne|wyższe|wartość liczbowa)\s*$/iu, 'sama cecha bez tematu'],
  [/;/u, 'wyliczanka'],
];

/** Dlaczego nazwa jest niezrozumiała dla czytelnika bez znajomości tabel GUS; null, gdy jest w porządku. */
export function nameProblem(name: string): string | null {
  if (name.length > MAX_LENGTH) return `dłuższa niż ${MAX_LENGTH} znaków`;
  return PROBLEMS.find(([re]) => re.test(name))?.[1] ?? null;
}

/** Nazwa ręcznie sprawdzona przechodzi zawsze, pozostałe – gdy nie mają cech tabeli GUS. */
export const hasClearName = (v: NamedVariable, names: NameRules, name = clearName(v, names)): boolean => v.id in names.ids || nameProblem(name) === null;

const PER = /\s+na (?:1000|10 tys\.|100 tys\.) (?:mieszkańców|osób w wieku produkcyjnym)$/u;
/** Nazwa na kartę wyróżnika: jednostka stoi już przy liczbie, a karty przeliczają „na 10 tys.” na „na 1000”. */
export function cardName(name: string, unit: string): string {
  if (unit.startsWith('na 1000')) return name.replace(PER, '');
  if (unit === '%') return name.replace(/\s\(%\)$/u, '');
  return unit && name.endsWith(` ${unit}`) ? name.slice(0, -unit.length - 1) : name;
}
