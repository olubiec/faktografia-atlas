// Podstawy na początku tytułu i opisu strony miejsca (W40-S03, zgłoszenie #778, D11):
// ludzie szukają „<miasto> liczba mieszkańców / jaki powiat / województwo”, więc najpierw ludność (GUS, rok), rodzaj i województwo,
// a dopiero potem najmocniejszy wyróżnik tej jednostki. Czysta logika; liczby wyłącznie z profilu (public/data/profiles).
import { TITLE_MAX, DESCRIPTION_MAX, DESCRIPTION_MIN } from './audit';
import { firstClause, type HighlightCardModel } from './highlight-page';
import { placeIn, plNumber, unitKind } from './sentences';
import { PLAIN_INDICATORS } from './plain-facts';
import type { SlugUnit } from './slug';

/** Siedziby władz województw (nazwy, nie liczby): dwa miasta tam, gdzie wojewoda i sejmik są w różnych. */
const CAPITALS: Readonly<Record<string, readonly string[]>> = {
  '02': ['Wrocław'], '04': ['Bydgoszcz', 'Toruń'], '06': ['Lublin'], '08': ['Gorzów Wielkopolski', 'Zielona Góra'],
  '10': ['Łódź'], '12': ['Kraków'], '14': ['Warszawa'], '16': ['Opole'], '18': ['Rzeszów'], '20': ['Białystok'],
  '22': ['Gdańsk'], '24': ['Katowice'], '26': ['Kielce'], '28': ['Olsztyn'], '30': ['Poznań'], '32': ['Szczecin'],
};

export interface Population {
  value: number;
  year: number;
}

/** „mieszkaniec / mieszkańcy / mieszkańców” po liczbie (22, 342 → mieszkańcy; 12–14 → mieszkańców). */
export function residents(n: number): string {
  const last = n % 10;
  const lastTwo = n % 100;
  if (n === 1) return 'mieszkaniec';
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'mieszkańcy' : 'mieszkańców';
}

/** Zaokrąglona ludność do tytułu: „67 tys.”, „1,9 mln”. */
export const roundedPopulation = (v: number) => (v >= 1e6 ? `${plNumber(v / 1e6, 1)} mln` : `${plNumber(Math.round(v / 1000))} tys.`);

const bare = (name: string) => name.replace(/^powiat\s+/i, '');
const capitalOf = (woj: string) => {
  const c = CAPITALS[woj] ?? [];
  return c.length > 1 ? `stolice ${c.join(' i ')}` : c.length ? `stolica ${c[0]}` : '';
};

/**
 * Tytuł ≤ 65 znaków „<Nazwa> – <N> tys. mieszkańców, woj. <x> (GUS <rok>)”; województwo z liczbą mieszkańców i stolicą.
 * Gminy: null (tytuł z faktu, H04). null także, gdy każdy wariant jest za długi albo już użyty.
 */
export function basicsTitle(unit: SlugUnit, heading: string, pop: Population, voivodeship: string, used?: ReadonlySet<string>): string | null {
  if (unit.level === 'gmi') return null;
  const n = roundedPopulation(pop.value);
  const gus = `(GUS ${pop.year})`;
  const capital = capitalOf(unit.teryt.slice(0, 2));
  const options =
    unit.level === 'woj'
      ? [
          ...(capital ? [`${heading} – ${n} mieszkańców, ${capital} ${gus}`, `${heading} – ${n} mieszk., ${capital} ${gus}`, `Woj. ${bare(unit.name)} – ${n} mieszk., ${capital} ${gus}`] : []),
          `${heading} – ${n} mieszkańców ${gus}`,
        ]
      : [
          `${heading} – ${n} mieszkańców, woj. ${voivodeship} ${gus}`,
          `${heading} – ${n} mieszk., woj. ${voivodeship} ${gus}`,
          `${heading} – ${n} mieszkańców ${gus}`,
          `${heading} – ${n} mieszk. ${gus}`,
        ];
  return options.find((t) => t.length <= TITLE_MAX && !used?.has(t)) ?? null;
}

/** Drugie zdanie opisu: rodzaj jednostki i gdzie leży („Gmina miejsko-wiejska w powiecie wielickim, woj. małopolskie”). */
export function whereSentence(unit: SlugUnit, units: readonly SlugUnit[]): string {
  const kind = unitKind(unit.teryt, unit.level);
  const voiv = units.find((u) => u.teryt === unit.teryt.slice(0, 2))?.name ?? '';
  const inVoiv = placeIn('województwo', voiv).replace('województwie', 'woj.');
  if (kind === 'województwo') return `${capitalOf(unit.teryt).replace(/^s/, 'S').replace(/^(Stolic[ae]) /, '$1: ')}`;
  if (kind === 'miasto na prawach powiatu') return `Miasto na prawach powiatu ${inVoiv}`;
  if (kind === 'powiat') return `Powiat ${inVoiv}`;
  const county = units.find((u) => u.teryt === unit.teryt.slice(0, 4));
  return `${kind.charAt(0).toUpperCase()}${kind.slice(1)}${county ? ` ${placeIn('powiat', bare(county.name))}` : ''}, woj. ${voiv}`;
}

/**
 * Opis 70–160 znaków: „<Nazwa>: <N> mieszkańców (GUS <rok>). <rodzaj i położenie>.” i jeden fakt zrozumiały bez definicji (D20).
 * null = fallback (opis z faktu albo szablon).
 */
export function basicsDescription(heading: string, pop: Population, where: string, cards: readonly HighlightCardModel[], plain: readonly string[] = []): string | null {
  const base = `${heading}: ${plNumber(pop.value)} ${residents(pop.value)} (GUS ${pop.year}).${where ? ` ${where}.` : ''}`;
  // Wyróżnik o ludności powtórzyłby pierwsze zdanie – pomijamy go.
  const facts = cards.filter((c) => c.type !== 'T' && c.type !== 'P' && c.indicatorId !== null && c.indicatorId !== 'population');
  const withCards = (list: readonly HighlightCardModel[]) => list.flatMap((c) => [`${base} ${c.sentence}`, `${base} ${firstClause(c.sentence)}`]);
  // Najpierw wyróżnik zrozumiały bez definicji, potem płaca, bezrobocie i zmiana ludności, a na końcu dowolny wyróżnik.
  const options = [...withCards(facts.filter((c) => PLAIN_INDICATORS.has(c.indicatorId ?? ''))), ...plain.map((x) => `${base} ${x}`), ...withCards(facts)];
  return options.find((d) => d.length >= DESCRIPTION_MIN && d.length <= DESCRIPTION_MAX) ?? null;
}

/**
 * Podstawy strony z wyróżnikami (W40-S03): tytuł (dopisany do użytych) i opis z najmocniejszym wyróżnikiem.
 * title null = tytuł z faktu (H04) albo szablon; description null = opis z faktu albo szablon.
 */
export function placeBasics(unit: SlugUnit, heading: string, pop: Population, units: readonly SlugUnit[], used?: Set<string>, plain: readonly string[] = []) {
  const voiv = units.find((u) => u.teryt === unit.teryt.slice(0, 2))?.name ?? '';
  const title = basicsTitle(unit, heading, pop, voiv, used);
  if (title) used?.add(title);
  const where = whereSentence(unit, units);
  return { title, description: (cards: readonly HighlightCardModel[]) => basicsDescription(heading, pop, where, cards, plain) };
}
