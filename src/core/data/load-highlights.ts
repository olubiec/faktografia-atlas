// Pobieranie pliku wyróżników województwa /data/highlights/<WW>.json (docs/CIEKAWOSTKI.md §C6, wyjątek PRODUKT §7):
// jeden plik na województwo, pamięć podręczna na wizytę, błąd jako stan (null), nie wyjątek.
// Kod strony nie importuje pliku danych – tylko go pobiera.
import config from '../../../config/highlights.json';
import type { HighlightsShard } from '../highlights/codec';

type Fetch = typeof fetch;
const defaultFetch: Fetch = (...a) => fetch(...a);

const cache = new Map<string, HighlightsShard | null>();
const pending = new Map<string, Promise<HighlightsShard | null>>();

/** Adres pliku wyróżników dla jednostki (pierwsze dwie cyfry TERYT = województwo). */
export const highlightsUrl = (teryt: string): string => `/data/highlights/${teryt.slice(0, 2)}.json`;

const SHORT_NAMES = config.shortNames as Record<string, string>;

/**
 * Plik z krótkimi nazwami wskaźników (config/highlights.json → shortNames) zamiast technicznych nazw GUS.
 * Zwraca kopię; wskaźniki bez wpisu zostają z nazwą z pliku.
 */
export function withShortNames(shard: HighlightsShard, names: Readonly<Record<string, string>> = SHORT_NAMES): HighlightsShard {
  return {
    ...shard,
    ind: shard.ind.map((x) => {
      const short = names[x[0]];
      return short && !x[0].startsWith('$') ? [x[0], short, x[2], x[3], x[4], x[5]] : x;
    }),
  };
}

function isShard(x: unknown): x is HighlightsShard {
  const s = x as HighlightsShard | null;
  return !!s && typeof s === 'object' && Array.isArray(s.ind) && !!s.u && typeof s.u === 'object' && typeof s.woj === 'string';
}

/** Plik wyróżników województwa jednostki; null przy błędzie sieci, 404 albo złym kształcie (stary deploy). */
export function loadHighlightsShard(teryt: string, fetchImpl: Fetch = defaultFetch): Promise<HighlightsShard | null> {
  const woj = teryt.slice(0, 2);
  if (cache.has(woj)) return Promise.resolve(cache.get(woj) ?? null);
  const running = pending.get(woj);
  if (running) return running;
  const promise = fetchImpl(highlightsUrl(woj))
    .then((res) => (res.ok ? (res.json() as Promise<unknown>) : null))
    .then((data) => {
      const shard = isShard(data) ? withShortNames(data) : null;
      cache.set(woj, shard);
      return shard;
    })
    .catch(() => {
      // Błąd sieci: zapamiętujemy brak tylko do końca wizyty tej jednostki – kolejna próba pobiera od nowa.
      return null;
    })
    .finally(() => pending.delete(woj));
  pending.set(woj, promise);
  return promise;
}

/** Tylko do testów. */
export function resetHighlightsCache(): void {
  cache.clear();
  pending.clear();
}
