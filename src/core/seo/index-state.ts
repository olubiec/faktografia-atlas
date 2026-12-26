// Stan adresów w indeksie Google na dziś (docs/SEO.md §9.3): z inspekcji Search Console, bez sieci.

export interface IndexState {
  indexed: boolean;
  /** Dzień ostatniej wizyty robota Google `RRRR-MM-DD` albo pusty. */
  crawled: string;
}
export type IndexStates = ReadonlyMap<string, IndexState>;

interface Inspection {
  url: string;
  result: { inspectionResult?: { indexStatusResult?: { verdict?: string; lastCrawlTime?: string } } } | null;
}

/** Adres → stan; inspekcja nieudana (sieć, limit) nie trafia do mapy, czyli stan jest nieznany. */
export function indexStates(inspections: readonly Inspection[]): Map<string, IndexState> {
  const out = new Map<string, IndexState>();
  for (const { url, result } of inspections) {
    const s = result?.inspectionResult?.indexStatusResult;
    if (s?.verdict) out.set(url, { indexed: s.verdict === 'PASS', crawled: (s.lastCrawlTime ?? '').slice(0, 10) });
  }
  return out;
}

/** Czy Google ma już aktualną wersję: strona w indeksie i odwiedzona nie wcześniej niż jej ostatnia zmiana. */
export const isCurrent = (state: IndexState | undefined, lastmod: string | undefined): boolean =>
  state?.indexed === true && (!lastmod || state.crawled >= lastmod.slice(0, 10));

/** Zdanie nad listą dnia; `done` = adresy już zgłoszone ręcznie. */
export function indexNote(states: IndexStates, urls: readonly string[], done: readonly string[] = []): string {
  const checked = urls.filter((u) => states.has(u));
  if (checked.length === 0) return '';
  const missing = checked.filter((u) => !states.get(u)?.indexed);
  const asked = new Set(done);
  const waiting = missing.filter((u) => asked.has(u)).length;
  const unknown = urls.length - checked.length;
  return [
    `**W Google jest ${checked.length - missing.length} z ${checked.length} sprawdzonych adresów, brakuje ${missing.length}.**`,
    ...(waiting ? [`Z brakujących ${waiting} już zgłosiłeś i czeka na Google.`] : []),
    ...(unknown ? [`Nie udało się dziś sprawdzić: ${unknown}.`] : []),
    'Na liście są tylko adresy, których brakuje, oraz tematy na czasie z danymi nowszymi niż ostatnia wizyta Google.',
  ].join(' ');
}

/** Warunek D7: tyle stron powiatów i miast ma być w Google, zanim wejdą gminy. */
const READY_SHARE = 0.8;

/** Codzienne zdanie, czy można wpuścić pierwszą partię gmin (D7, D10); robot tylko informuje, włącza właściciel. */
export function gminyNote(states: IndexStates, urls: readonly string[]): string {
  if (urls.some((u) => u.includes('/gmina/'))) return '';
  const counties = urls.filter((u) => /\/(powiat|miasto)\//.test(u));
  const checked = counties.filter((u) => states.has(u));
  if (checked.length === 0) return '';
  const inGoogle = checked.filter((u) => states.get(u)?.indexed).length;
  const have = `Powiaty i miasta w Google: ${inGoogle} z ${checked.length} sprawdzonych (wszystkich jest ${counties.length}).`;
  // Bez sprawdzenia większości stron udział mógłby wyjść wysoki przypadkiem.
  const ready = checked.length >= counties.length * READY_SHARE && inGoogle >= checked.length * READY_SHARE;
  return ready
    ? `**${have} Można włączyć pierwszą partię gmin – napisz do Claude „włącz gminy”.**`
    : `${have} Gminy czekają, aż będzie to co najmniej ${READY_SHARE * 100}%.`;
}
