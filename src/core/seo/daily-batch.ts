// Codzienna porcja adresów do indeksowania (S18, docs/SEO.md §9.3). Czyste funkcje, bez sieci i Reacta.
import { isCurrent, type IndexStates } from './index-state';

/** Domyślna liczba adresów na dobę (tyle da się wkleić do Search Console bez wysiłku). */
export const DAILY_LIMIT = 10;

/** Etykieta zgłoszeń z listą dnia. */
export const DAILY_LABEL = 'seo-dzien';

const pathOf = (url: string): string => {
  try {
    return new URL(url).pathname.replace(/\/+$/, '') || '/';
  } catch {
    return '';
  }
};

/**
 * Grupa priorytetu (mniejsza = ważniejsza) albo null, gdy adresu nie wolno zgłaszać.
 * Lista dozwolonych, więc nieznany typ strony (gmina, miejscowość, porównanie) odpada sam.
 */
export function priorityOf(url: string): number | null {
  const p = pathOf(url);
  if (p === '') return null;
  // stron, rankingów i zestawień gmin nie zgłaszamy ręcznie: jest ich za dużo, Google bierze je z mapy strony (D26)
  if (/gmin/.test(p)) return null;
  if (p === '/' || p === '/mapa' || p === '/miejsca') return 0;
  if (p.startsWith('/wojewodztwo/')) return 1;
  if (p.startsWith('/powiat/') || p.startsWith('/miasto/')) return 2;
  if (p === '/ranking' || p.startsWith('/ranking/') || p.startsWith('/bezrobocie/')) return 3;
  if (p.startsWith('/temat/') || p === '/zestawienia' || p.startsWith('/zestawienie/')) return 4;
  if (p === '/o-projekcie' || p === '/zrodla') return 5;
  return null;
}

/** Strona „Nowe dane GUS” wskaźnika: `/nowe-dane/<id>-<rok>`. */
const NEWS_PAGE = /^\/nowe-dane\/[a-z0-9-]+-\d{4}$/;

/** Czy adres gorącego tematu wolno zgłosić: reguły `priorityOf` (bez gmin) albo strona „Nowe dane”. */
export function hotAllowed(url: string): boolean {
  const p = pathOf(url);
  if (p === '' || /gmin/.test(p)) return false;
  return priorityOf(url) !== null || NEWS_PAGE.test(p);
}

/** Numer doby od 1970 (UTC) z daty `RRRR-MM-DD`. */
function dayNumber(date: string): number {
  const t = Date.parse(`${date.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(t) ? 0 : Math.floor(t / 86_400_000);
}

export interface BatchInput {
  /** Adresy z mapy strony. */
  urls: readonly string[];
  /** Adresy odhaczone przez właściciela (pomijane). */
  done?: readonly string[];
  /** Dzień `RRRR-MM-DD` (rotacja). */
  date: string;
  limit?: number;
  /** Gorące adresy (hot-pages.ts), od najgorętszego; zajmują pierwsze `hotSlots` miejsc. */
  hot?: readonly string[];
  hotSlots?: number;
  /** Adres → dzień odhaczenia `RRRR-MM-DD` (brak lub pusty = bardzo dawno). */
  doneDates?: ReadonlyMap<string, string>;
  /** Adres → `lastmod` z mapy strony. */
  lastmod?: ReadonlyMap<string, string>;
  /** Stan w Google na dziś (D20): zaindeksowane odpadają; gorące zostają tylko z danymi nowszymi niż wizyta robota. */
  states?: IndexStates;
}

/** Domyślna liczba miejsc dla gorących adresów. */
export const HOT_SLOTS = 5;

/**
 * Do `limit` adresów na dobę: grupy po kolei od najważniejszej, wewnątrz grupy porcja
 * przesuwa się o `limit` adresów na dobę (ta sama data = ten sam wynik). Zwraca mniej, gdy lista się kończy.
 */
export function pickDailyBatch(input: BatchInput): string[] {
  const { urls, done = [], date, limit = DAILY_LIMIT, hot = [], hotSlots = HOT_SLOTS } = input;
  const skip = new Set(done);
  const inMap = new Set(urls);
  const first: string[] = [];
  // odhaczony gorący adres wraca tylko z `lastmod` późniejszym niż dzień odhaczenia
  const fresh = (u: string) => (input.lastmod?.get(u) ?? '').slice(0, 10) > (input.doneDates?.get(u) ?? '');
  for (const url of hot) {
    if (first.length >= Math.min(hotSlots, limit)) break;
    if (!inMap.has(url) || !hotAllowed(url) || first.includes(url) || (skip.has(url) && !fresh(url)) || isCurrent(input.states?.get(url), input.lastmod?.get(url))) continue;
    first.push(url);
  }
  const seen = new Set<string>(first);
  const groups = new Map<number, string[]>();
  for (const url of urls) {
    const prio = priorityOf(url);
    if (prio === null || skip.has(url) || seen.has(url) || input.states?.get(url)?.indexed) continue;
    seen.add(url);
    const list = groups.get(prio) ?? [];
    list.push(url);
    groups.set(prio, list);
  }
  const day = dayNumber(date);
  const out: string[] = [...first];
  if (out.length >= limit) return out;
  for (const prio of [...groups.keys()].sort((a, b) => a - b)) {
    const list = groups.get(prio) ?? [];
    const start = (day * limit) % list.length;
    const rotated = [...list.slice(start), ...list.slice(0, start)];
    out.push(...rotated.slice(0, limit - out.length));
    if (out.length >= limit) break;
  }
  return out;
}

/** Tytuł zgłoszenia dnia (wariant z jednego dnia, zostaje dla zgodności). */
export const issueTitle = (date: string): string => `SEO – dzień ${date.slice(0, 10)}`;

/** Tytuł stałego zgłoszenia: ta sama kartka, nadpisywana codziennie. */
export const issueTitleUpdated = (date: string): string => `SEO – do zgłoszenia w Google (aktualizacja ${date.slice(0, 10)})`;

/** Nagłówek sekcji z pamięcią odhaczonych adresów. */
export const DONE_HEADING = '## Zrobione';

/** Wiersz sekcji „Zrobione”: `- [x] <adres> · RRRR-MM-DD` (bez daty, gdy jej nie znamy). */
const doneLine = (url: string, day?: string) => (day ? `- [x] ${url} · ${day}` : `- [x] ${url}`);

/**
 * Treść stałego zgłoszenia: krótka instrukcja, checklista adresów na dziś i sekcja „Zrobione”
 * (pamięć odhaczonych adresów między dniami; `done` bez duplikatów i bez adresów z dzisiejszej listy).
 */
export function renderIssueBody(
  urls: readonly string[],
  date: string,
  done: readonly string[] = [],
  calendarUrl?: string,
  extra: { doneDates?: ReadonlyMap<string, string>; note?: string } = {},
): string {
  const head = [
    ...(calendarUrl ? [`📅 [Kalendarium danych](${calendarUrl})`, ''] : []),
    ...(extra.note ? [extra.note, ''] : []),
    `Lista na ${date.slice(0, 10)}: ${urls.length} adresów do zgłoszenia w Google.`,
    '',
    'Jak to zrobić (około 5 minut, wystarczy telefon):',
    '1. Otwórz Search Console → Sprawdzanie adresu URL.',
    '2. Wklej adres z listy poniżej i kliknij „Poproś o zindeksowanie”.',
    '3. Po zrobieniu odznacz kratkę przy tym adresie. Odhaczony adres nie wróci na kolejne listy.',
    '',
    'To jedno stałe zgłoszenie: automat codziennie nadpisuje listę. Nieodhaczone adresy wrócą na listę następnego dnia. Bing dostaje te same adresy automatycznie (IndexNow).',
    '',
  ];
  const today = new Set(urls);
  const doneList = [...new Set(done)].filter((u) => !today.has(u));
  const list = urls.length === 0 ? ['Na dziś nic nie zostało do zgłoszenia.'] : urls.map((u) => `- [ ] ${u}`);
  const memory = doneList.length === 0 ? [] : ['', DONE_HEADING, '', ...doneList.map((u) => doneLine(u, extra.doneDates?.get(u)))];
  return [...head, ...list, ...memory].join('\n');
}

/**
 * Odhaczone adresy (`- [x] https://…`, także duże X) z treści zgłoszenia: z listy dnia i z sekcji „Zrobione”,
 * bez duplikatów (kolejność pierwszego wystąpienia); reszta linii jest ignorowana.
 */
const CHECKED = /^\s*[-*]\s+\[[xX]\]\s+(https?:\/\/\S+)(?:\s+·\s+(\d{4}-\d{2}-\d{2}))?\s*$/gm;

export function parseCheckedUrls(body: string): string[] {
  const out = new Set<string>();
  for (const m of body.matchAll(CHECKED)) out.add(m[1] ?? '');
  return [...out];
}

/** Dzień listy z treści zgłoszenia („Lista na RRRR-MM-DD: …”) albo pusty tekst. */
const listDayOf = (body: string): string => /^Lista na (\d{4}-\d{2}-\d{2}):/m.exec(body)?.[1] ?? '';

/**
 * Adres → dzień odhaczenia z treści zgłoszeń. Zapis z sekcji „Zrobione” wygrywa (najpóźniejsza data;
 * wpis bez daty = pusty tekst, czyli bardzo dawno). Adres odhaczony tylko na liście dnia dostaje `today`:
 * tego dnia automat przenosi go do „Zrobione”. Wyjątek: starsze zgłoszenie (duplikat z listą sprzed
 * najnowszej) daje dzień swojej listy – inaczej data przesuwałaby się co dzień i gorący adres nigdy by nie wrócił.
 */
export function parseDoneDates(bodies: readonly string[], today: string): Map<string, string> {
  const recorded = new Map<string, string>();
  const listOnly = new Map<string, string>();
  const order = new Set<string>();
  const newest = bodies.map(listDayOf).reduce((a, b) => (b > a ? b : a), '');
  for (const body of bodies) {
    const at = body.indexOf(DONE_HEADING);
    const own = listDayOf(body);
    const onList = own !== '' && own < newest ? own : today.slice(0, 10);
    for (const m of body.matchAll(CHECKED)) {
      const url = m[1] ?? '';
      const day = m[2] ?? '';
      order.add(url);
      const inDone = at >= 0 && (m.index ?? 0) > at;
      if (inDone || day) recorded.set(url, [recorded.get(url) ?? '', day].sort().at(-1) ?? '');
      else listOnly.set(url, [listOnly.get(url) ?? '', onList].sort().at(-1) ?? '');
    }
  }
  return new Map([...order].map((url) => [url, recorded.get(url) ?? listOnly.get(url) ?? today.slice(0, 10)]));
}
