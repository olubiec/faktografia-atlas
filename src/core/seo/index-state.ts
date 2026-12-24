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
