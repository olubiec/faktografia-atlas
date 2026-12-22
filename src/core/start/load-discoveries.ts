// Pobieranie danych „Odkryć” w czasie działania strony (nigdy import plików public/data do kodu).
// Sieć podawana z zewnątrz, żeby test mógł ją podmienić; jeden plik = jedno żądanie na całą wizytę.
import { loadHighlightsShard } from '../data/load-highlights';
import type { FactsStart } from '../facts/start';
import type { HighlightsShard } from '../highlights/codec';
import { FACTS_START_URL, factsFileUrl, type FactsFile } from './discoveries';

type Fetch = typeof fetch;
const defaultFetch: Fetch = (...a) => fetch(...a);

const cache = new Map<string, Promise<unknown>>();

export function getJson<T>(url: string, fetchImpl: Fetch = defaultFetch): Promise<T> {
  let p = cache.get(url) as Promise<T> | undefined;
  if (!p) {
    p = fetchImpl(url).then((res) => {
      if (!res.ok) throw new Error(`Nie udało się wczytać ${url}: HTTP ${res.status}`);
      return res.json() as Promise<T>;
    });
    // Błąd sieci: następna próba pobiera od nowa.
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p;
}

/** Odkrycie dnia i zestawienia (≤ 5 KB). */
export function loadFactsStart(fetchImpl: Fetch = defaultFetch): Promise<FactsStart> {
  return getJson<FactsStart>(FACTS_START_URL, fetchImpl);
}

/** Fakty jednostek jednego województwa – dopiero po wyborze miejsca. */
export function loadPlaceFacts(teryt: string, fetchImpl: Fetch = defaultFetch): Promise<FactsFile> {
  return getJson<FactsFile>(factsFileUrl(teryt), fetchImpl);
}

/**
 * Wyróżniki jednostek jednego województwa (`highlights/<WW>.json`, docs/CIEKAWOSTKI.md §C11.3) – razem z plikiem faktów
 * w stanie B. Ta sama pamięć co profil na mapie (jedno żądanie na wizytę); brak pliku (stary deploy) = null.
 */
export function loadPlaceHighlights(teryt: string, fetchImpl: Fetch = defaultFetch): Promise<HighlightsShard | null> {
  return loadHighlightsShard(teryt, fetchImpl);
}

/** Napisy panelu miejsca zależne od poziomu (stan B). */
export const LEVEL_WORDS = {
  gmi: { over: 'Gmina w liczbach', random: 'Losowa gmina', near: 'Gminy sąsiednie' },
  pow: { over: 'Powiat w liczbach', random: 'Losowy powiat', near: 'Powiaty sąsiednie' },
  woj: { over: 'Województwo w liczbach', random: 'Losowe województwo', near: 'Województwa sąsiednie' },
} as const;

/** Najnowszy rok i pierwszy wskaźnik kart wyróżników miejsca (linki „Losowa…”, „…sąsiednie”). */
export function highlightsHead(shard: HighlightsShard, teryt: string): { year?: number; indicatorId?: string; ids: string[] } {
  const rows = shard.u[teryt] ?? [];
  const ids = rows.map((r) => shard.ind[Number(r[1])]?.[0]).filter((id): id is string => Boolean(id));
  const years = rows.map((r) => Number(r[2]));
  return { year: years.length ? Math.max(...years) : undefined, indicatorId: ids[0], ids };
}

/** Tylko do testów. */
export function resetDiscoveriesCache(): void {
  cache.clear();
}
