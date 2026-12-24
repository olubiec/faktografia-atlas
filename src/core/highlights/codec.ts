// Zwarty zapis wyróżników w public/data/highlights/<WW>.json (jeden plik na województwo, wszystkie poziomy).
// Wpis: [typ, indeks wskaźnika w `ind` (−1 dla P), rok, wartość, punkty × 100, …porównanie]:
//   K: kierunek, miejsce, z ilu, ile ściśle dalej · R: kierunek, próg, ile jednostek, z ilu · M: mediana, stosunek
//   Z: kierunek, rok początku, wartość początku, miejsce, z ilu, różnica(1)/względna(0) · S: kierunek, ilu sąsiadów, min, max
//   W: kierunek, miejsce, z ilu w województwie · T: mediana · P: ile typowych, z ilu wskaźników
//   J: kierunek, indeks drugiego wskaźnika w `ind`, jego kierunek, rok, wartość, ile jednostek ma oba, z ilu, |r| × 100
// Po porównaniu K/R/T/J: ile % pozostałych jednostek kraju ma wartość niższą i ile wyższą.
import type { Level } from '../facts/types';
import { levelOfTeryt } from './prepare';
import { shareOf } from './scale';
import type { Dir, DistTuple, EndsTuple, Highlight, HighlightCompare, HighlightsBuild, HighlightType, SourceMeta } from './types';

/** Opis wskaźnika w pliku: [id, nazwa, jednostka, kategoria, kierunek „u”/„d”/„”, przeliczony z liczby mieszkańców 0/1]. */
export type ShardIndicator = [id: string, name: string, unit: string, category: string, valence: 'u' | 'd' | '', derived: 0 | 1];

export interface HighlightsShard {
  v: 2;
  woj: string;
  generatedAt: string;
  ind: ShardIndicator[];
  /** Rozkład kraju dla par wskaźnik × poziom użytych w pliku: poziom → indeks w `ind` → [mediana, p1, p99, przedziały]. */
  dist: Partial<Record<Level, Record<string, DistTuple>>>;
  /** Końce skali K/R/T/J: poziom → indeks w `ind` → [miejsce albo liczba miejsc, wartość, miejsce albo liczba, wartość]; brak w starszych plikach. */
  ends?: Partial<Record<Level, Record<string, EndsTuple>>>;
  u: Record<string, (string | number)[][]>;
}

/** Zaokrąglenie wartości do zapisu: duże liczby do całości, średnie do 0,01, małe do 3 cyfr znaczących. */
export function roundValue(v: number): number {
  const a = Math.abs(v);
  if (a >= 1000) return Math.round(v);
  if (a >= 1) return Math.round(v * 100) / 100;
  return Number(v.toPrecision(3));
}

/** idOf: id wskaźnika → indeks w `ind` (drugi wskaźnik J dopisywany do pliku). */
function encodeCompare(c: HighlightCompare, idOf: (id: string) => number): number[] {
  switch (c.kind) {
    case 'J':
      return [c.dir, idOf(c.second), c.secondDir, c.secondYear, roundValue(c.secondValue), c.count, c.total, Math.round(c.r * 100)];
    case 'K':
      return [c.dir, c.rank, c.total, c.beyond];
    case 'W':
      return [c.dir, c.rank, c.total];
    case 'R':
      return [c.dir, roundValue(c.threshold), c.count, c.total];
    case 'M':
      return [roundValue(c.median), Number(c.ratio.toPrecision(3))];
    case 'Z':
      return [c.dir, c.fromYear, roundValue(c.fromValue), c.rank, c.total, c.absolute ? 1 : 0];
    case 'S':
      return [c.dir, c.count, roundValue(c.min), roundValue(c.max)];
    case 'T':
      return [roundValue(c.median)];
    case 'P':
      return [c.typical, c.of];
  }
}

function decodeCompare(type: HighlightType, x: number[], idAt: (i: number) => string): HighlightCompare {
  const dir = x[0] as Dir;
  switch (type) {
    case 'J':
      return { kind: 'J', dir, second: idAt(x[1]), secondDir: x[2] as Dir, secondYear: x[3], secondValue: x[4], count: x[5], total: x[6], r: x[7] / 100 };
    case 'K':
      return { kind: 'K', dir, rank: x[1], total: x[2], beyond: x[3] };
    case 'W':
      return { kind: 'W', dir, rank: x[1], total: x[2] };
    case 'R':
      return { kind: 'R', dir, threshold: x[1], count: x[2], total: x[3] };
    case 'M':
      return { kind: 'M', median: x[0], ratio: x[1] };
    case 'Z':
      return { kind: 'Z', dir, fromYear: x[1], fromValue: x[2], rank: x[3], total: x[4], absolute: x[5] === 1 };
    case 'S':
      return { kind: 'S', dir, count: x[1], min: x[2], max: x[3] };
    case 'T':
      return { kind: 'T', median: x[0] };
    case 'P':
      return { kind: 'P', typical: x[0], of: x[1] };
  }
}

/** Ile liczb zajmuje porównanie typów ze skalą – za nimi stoją udziały `share`. */
const SCALE_LENGTH: Partial<Record<HighlightType, number>> = { K: 4, R: 4, T: 1, J: 8 };
const DIST_TYPES = new Set<HighlightType>(['K', 'R', 'M', 'T', 'J']);

/** Pliki województw z wyniku buildHighlights; `generatedAt` z danych (najnowsze fetchedAt), nie z zegara. */
export function encodeShards(build: HighlightsBuild, generatedAt: string): Record<string, HighlightsShard> {
  const shards: Record<string, HighlightsShard> = {};
  const index = new Map<string, Map<string, number>>();
  const terytList = [...build.byUnit.keys()].sort();
  for (const t of terytList) {
    const woj = t.slice(0, 2);
    const sh = (shards[woj] ??= { v: 2, woj, generatedAt, ind: [], dist: {}, u: {} });
    const idx = index.get(woj) ?? (index.set(woj, new Map()).get(woj) as Map<string, number>);
    const level = levelOfTeryt(t);
    const idOf = (id: string): number => {
      let i = idx.get(id) ?? -1;
      if (i < 0) {
        const m = build.meta.get(id) as SourceMeta;
        i = sh.ind.length;
        sh.ind.push([m.id, m.name, m.unit, m.category, m.valence, m.derived ? 1 : 0]);
        idx.set(id, i);
      }
      return i;
    };
    sh.u[t] = (build.byUnit.get(t) ?? []).map((h) => {
      const i = h.indicatorId === null ? -1 : idOf(h.indicatorId);
      const d = h.indicatorId === null ? undefined : build.dist.get(h.indicatorId)?.[level];
      if (DIST_TYPES.has(h.type) && d) (sh.dist[level] ??= {})[String(i)] = d;
      const s = h.indicatorId !== null && h.type in SCALE_LENGTH ? build.scale?.get(h.indicatorId)?.[level] : undefined;
      if (s) ((sh.ends ??= {})[level] ??= {})[String(i)] = [s.ends[0], roundValue(s.ends[1]), s.ends[2], roundValue(s.ends[3])];
      return [h.type, i, h.year, roundValue(h.value), Math.round(h.score * 100), ...encodeCompare(h.compare, idOf), ...(s ? shareOf(s.sorted, h.value) : [])];
    });
  }
  return shards;
}

/** Wyróżniki jednostki z pliku województwa (pusta lista, gdy brak). */
export function decodeHighlights(shard: HighlightsShard | null | undefined, teryt: string): Highlight[] {
  const rows = shard?.u[teryt];
  if (!rows) return [];
  const level = levelOfTeryt(teryt);
  return rows.map((e) => {
    const type = e[0] as HighlightType;
    const i = Number(e[1]);
    const [below, above] = e.slice(5 + (SCALE_LENGTH[type] ?? e.length)) as number[];
    return {
      type,
      indicatorId: i >= 0 ? (shard.ind[i]?.[0] ?? null) : null,
      level,
      year: Number(e[2]),
      value: Number(e[3]),
      score: Number(e[4]) / 100,
      compare: decodeCompare(type, e.slice(5) as number[], (x) => shard.ind[x]?.[0] ?? ''),
      ...(below !== undefined && above !== undefined ? { share: [below, above] as [number, number] } : {}),
    };
  });
}

/** Opis wskaźnika z pliku (nazwa, jednostka, kategoria) – do zdań i kart. */
export function indicatorOf(shard: HighlightsShard, id: string | null): ShardIndicator | null {
  return id === null ? null : (shard.ind.find((x) => x[0] === id) ?? null);
}

/** Mediana, rozkład i końce skali wskaźnika karty – do „Na tle kraju”. */
export function contextOf(shard: HighlightsShard, h: Highlight): { dist: DistTuple | null; ends: EndsTuple | null } {
  const i = h.indicatorId === null ? -1 : shard.ind.findIndex((x) => x[0] === h.indicatorId);
  return { dist: shard.dist[h.level]?.[String(i)] ?? null, ends: shard.ends?.[h.level]?.[String(i)] ?? null };
}
