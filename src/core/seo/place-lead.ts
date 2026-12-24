// Wstęp strony miejsca (docs/SEO.md D21, D24): najpierw to, o co ludzie pytają (pensja, bezrobocie,
// nowe mieszkania) z miejscem w kraju, a dopiero w kartach ciekawostki. Stałe szablony, liczby z profilu.
import seo from '../../../config/seo.json';
import { plNumber, showValue } from './sentences';
import type { SlugUnit } from './slug';

interface Item {
  indicatorId: string;
  value: number | null;
  year: number | null;
  fromParent?: unknown;
  rankNational?: number | null;
  totalNational?: number | null;
}

/** Najwyżej tyle zdań po zdaniu o ludności. */
const MAX_FACTS = 3;
/** Poniżej tylu zdań zostaje wstęp z wyróżników. */
const MIN_FACTS = 2;

/** Gmina: budżet, mieszkania i praca (pensji i stopy bezrobocia GUS dla gmin nie podaje). */
const GMINA_FACTS = [
  { id: 'income-per-capita', unit: 'zł', text: (v: string, y: number) => `Dochody gminy: ${v} na mieszkańca (${y})`, first: 'od najwyższych' },
  { id: 'dwellings-per-1000', unit: 'na 1000', text: (v: string, y: number) => `Nowe mieszkania: ${v.replace(/na 1000$/u, 'na 1000 mieszkańców')} (${y})`, first: 'od największej liczby' },
  { id: 'unemployed-share-working-age', unit: '%', text: (v: string, y: number) => `Bezrobotni: ${v} osób w wieku produkcyjnym (${y})`, first: 'od najniższego odsetka' },
] as const;

const FACTS = [
  { id: 'avg-wage', unit: 'zł', text: (v: string, y: number) => `Średnia pensja: ${v} brutto (${y})`, first: 'od najwyższej' },
  { id: 'unemployment-rate', unit: '%', text: (v: string, y: number) => `Bezrobocie: ${v} (${y})`, first: 'od najniższego' },
  { id: 'dwellings-per-1000', unit: 'na 1000', text: (v: string, y: number) => `Nowe mieszkania: ${v.replace(/na 1000$/u, 'na 1000 mieszkańców')} (${y})`, first: 'od największej liczby' },
] as const;

const PEERS: Partial<Record<SlugUnit['level'], string>> = { woj: 'województw', pow: 'powiatów', gmi: 'gmin' };

/** Zdania o pensji, bezrobociu i nowych mieszkaniach (`monthly` = najświeższy miesiąc bezrobocia zamiast roku), dla gmin o budżecie, mieszkaniach i bezrobotnych (D24); pusta lista, gdy danych jest za mało. */
export function everydayFacts(level: SlugUnit['level'], items: readonly Item[], monthly?: string): string[] {
  const peers = PEERS[level];
  if (!peers) return [];
  const out = (level === 'gmi' ? GMINA_FACTS : FACTS).flatMap(({ id, unit, text, first }) => {
    if (id === 'unemployment-rate' && monthly) return [monthly];
    const i = items.find((x) => x.indicatorId === id);
    if (!i || i.fromParent || i.value === null || i.year === null) return [];
    const rank = i.rankNational && i.totalNational ? ` – ${i.rankNational}. miejsce na ${plNumber(i.totalNational)} ${peers}, licząc ${first}` : '';
    return [`${text(showValue(i.value, unit), i.year)}${rank}.`];
  });
  return out.length >= MIN_FACTS ? out.slice(0, MAX_FACTS) : [];
}

/** Zmienne z biblioteki z własnym rankingiem (config/seo.json) to też tematy, których ludzie szukają. */
const KNOWN = new Set(seo.libraryRankings.map((r) => r.id));
/** Działy bliskie codzienności; transport, kultura, środowisko i reszta (autobusy, krzewy, muzea) idą na koniec. */
const EVERYDAY = new Set(['ludnosc', 'praca', 'pieniadze', 'mieszkania', 'zdrowie', 'dzieci', 'bezpieczenstwo']);

type Card = { indicatorId: string | null; theme: string | null };
const tier = ({ indicatorId: id, theme }: Card) => (id === null || !/^b\d+$/u.test(id) || KNOWN.has(id) ? 0 : EVERYDAY.has(theme ?? '') ? 1 : 2);

/** Kolejność kart „Co wyróżnia…”: znane wskaźniki, codzienne tematy, ciekawostki; w grupach kolejność bez zmian. */
export const popularFirst = <T extends Card>(cards: readonly T[]): T[] => [0, 1, 2].flatMap((t) => cards.filter((c) => tier(c) === t));
