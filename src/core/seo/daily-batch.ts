// Codzienna porcja adresów do indeksowania (S18, docs/SEO-AUTOMAT.md §9). Czyste funkcje, bez sieci i Reacta.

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
  // rankingi i zestawienia gmin są noindex razem ze stronami gmin (D7)
  if (/gmin/.test(p)) return null;
  if (p === '/' || p === '/mapa' || p === '/miejsca') return 0;
  if (p.startsWith('/wojewodztwo/')) return 1;
  if (p.startsWith('/powiat/') || p.startsWith('/miasto/')) return 2;
  if (p === '/ranking' || p.startsWith('/ranking/')) return 3;
  if (p.startsWith('/temat/') || p === '/zestawienia' || p.startsWith('/zestawienie/')) return 4;
  if (p === '/o-projekcie' || p === '/zrodla') return 5;
  return null;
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
  /** Adresy „na czasie” (hot-pages.ts), od najgorętszego; brak = dotychczasowa rotacja. */
  hot?: readonly string[];
  /** Najwyżej tyle miejsc dla adresów gorących (domyślnie 5). */
  hotSlots?: number;
  /** Adres → `lastmod` z mapy strony. */
  lastmod?: ReadonlyMap<string, string>;
  /** Adres → dzień odhaczenia (`RRRR-MM-DD`; pusty = bardzo dawno). */
  checkedOn?: ReadonlyMap<string, string>;
}

export const HOT_SLOTS = 5;

/** Grupy priorytetu po kolei, w grupie porcja przesuwa się o `stride` adresów na dobę; bierze do `take` adresów. */
function rotate(urls: readonly string[], skip: ReadonlySet<string>, date: string, stride: number, take: number): string[] {
  const seen = new Set<string>();
  const groups = new Map<number, string[]>();
  for (const url of urls) {
    const prio = priorityOf(url);
    if (prio === null || skip.has(url) || seen.has(url)) continue;
    seen.add(url);
    const list = groups.get(prio) ?? [];
    list.push(url);
    groups.set(prio, list);
  }
  const day = dayNumber(date);
  const out: string[] = [];
  for (const prio of [...groups.keys()].sort((a, b) => a - b)) {
    if (out.length >= take) break;
    const list = groups.get(prio) ?? [];
    const start = (day * stride) % list.length;
    const rotated = [...list.slice(start), ...list.slice(0, start)];
    out.push(...rotated.slice(0, take - out.length));
  }
  return out;
}

/** Odhaczony adres gorący wraca tylko z `lastmod` późniejszym niż dzień odhaczenia. */
function hotIsBack(url: string, lastmod: ReadonlyMap<string, string>, checkedOn: ReadonlyMap<string, string>): boolean {
  const mod = (lastmod.get(url) ?? '').slice(0, 10);
  return mod !== '' && mod > (checkedOn.get(url) ?? '').slice(0, 10);
}

/**
 * Do `limit` adresów na dobę: najpierw do `hotSlots` adresów „na czasie” (z `hot`), potem grupy po kolei
 * od najważniejszej, wewnątrz grupy porcja przesuwa się o `limit` adresów na dobę (ta sama data = ten sam wynik).
 * Zwraca mniej, gdy lista się kończy.
 */
export function pickDailyBatch(input: BatchInput): string[] {
  const { urls, done = [], date, limit = DAILY_LIMIT, hot = [], hotSlots = HOT_SLOTS } = input;
  const lastmod = input.lastmod ?? new Map<string, string>();
  const checkedOn = input.checkedOn ?? new Map<string, string>();
  const skip = new Set(done);
  const inSitemap = new Set(urls);
  const picked: string[] = [];
  for (const url of hot) {
    if (picked.length >= Math.min(hotSlots, limit)) break;
    if (!inSitemap.has(url) || picked.includes(url) || /gmin/.test(url)) continue;
    if (skip.has(url) && !hotIsBack(url, lastmod, checkedOn)) continue;
    picked.push(url);
  }
  const rest = rotate(urls, new Set([...skip, ...picked]), date, limit, limit - picked.length);
  return [...picked, ...rest];
}

/** Tytuł zgłoszenia dnia (wariant z jednego dnia, zostaje dla zgodności). */
export const issueTitle = (date: string): string => `SEO – dzień ${date.slice(0, 10)}`;

/** Tytuł stałego zgłoszenia: ta sama kartka, nadpisywana codziennie. */
export const issueTitleUpdated = (date: string): string => `SEO – do zgłoszenia w Google (aktualizacja ${date.slice(0, 10)})`;

/** Nagłówek sekcji z pamięcią odhaczonych adresów. */
export const DONE_HEADING = '## Zrobione';

export interface IssueExtras {
  /** Zdanie „Na czasie: …” nad listą (pusty = brak). */
  hotNote?: string;
  /** Adres → dzień odhaczenia; w „Zrobione” zapis `- [x] <adres> · RRRR-MM-DD`. */
  checkedOn?: ReadonlyMap<string, string>;
}

/**
 * Treść stałego zgłoszenia: krótka instrukcja, checklista adresów na dziś i sekcja „Zrobione”
 * (pamięć odhaczonych adresów między dniami; `done` bez duplikatów i bez adresów z dzisiejszej listy).
 */
export function renderIssueBody(urls: readonly string[], date: string, done: readonly string[] = [], calendarUrl?: string, extras: IssueExtras = {}): string {
  const head = [
    ...(calendarUrl ? [`📅 [Kalendarium danych](${calendarUrl})`, ''] : []),
    ...(extras.hotNote ? [`🔥 ${extras.hotNote}`, ''] : []),
    `Lista na ${date.slice(0, 10)}: ${urls.length} adresów do zgłoszenia w Google.`,
    '',
    'Jak to zrobić (około 5 minut, wystarczy telefon):',
    '1. Otwórz Search Console → Sprawdzanie adresu URL.',
    '2. Wklej adres z listy poniżej i kliknij „Poproś o zindeksowanie”.',
    '3. Po zrobieniu odznacz kratkę przy tym adresie. Odhaczony adres nie wróci na kolejne listy (strona „na czasie” wróci, gdy dostanie nowe dane).',
    '',
    'To jedno stałe zgłoszenie: automat codziennie nadpisuje listę. Nieodhaczone adresy wrócą na listę następnego dnia. Bing dostaje te same adresy automatycznie (IndexNow).',
    '',
  ];
  const today = new Set(urls);
  const doneList = [...new Set(done)].filter((u) => !today.has(u));
  const list = urls.length === 0 ? ['Na dziś nic nie zostało do zgłoszenia.'] : urls.map((u) => `- [ ] ${u}`);
  const on = (u: string) => {
    const d = extras.checkedOn?.get(u) ?? '';
    return ISO_DAY.test(d) ? ` · ${d}` : '';
  };
  const memory = doneList.length === 0 ? [] : ['', DONE_HEADING, '', ...doneList.map((u) => `- [x] ${u}${on(u)}`)];
  return [...head, ...list, ...memory].join('\n');
}

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const CHECKED = /^\s*[-*]\s+\[[xX]\]\s+(https?:\/\/[^\s·]+)(?:\s+·\s+(\d{4}-\d{2}-\d{2}))?\s*$/gm;

/**
 * Odhaczone adresy (`- [x] https://…`, także duże X, także z dopiskiem ` · RRRR-MM-DD`) z treści zgłoszenia:
 * z listy dnia i z sekcji „Zrobione”, bez duplikatów (kolejność pierwszego wystąpienia); reszta linii jest ignorowana.
 */
export function parseCheckedUrls(body: string): string[] {
  const out = new Set<string>();
  for (const m of body.matchAll(CHECKED)) out.add(m[1] ?? '');
  return [...out];
}

/**
 * Adres → dzień odhaczenia z treści zgłoszenia. Odhaczony na liście dnia = `today` (dziś automat przenosi go
 * do „Zrobione”); w „Zrobione” data z dopisku, a stary zapis bez daty = pusty tekst (bardzo dawno).
 */
export function parseCheckedOn(body: string, today: string): Map<string, string> {
  const cut = body.indexOf(`\n${DONE_HEADING}`);
  const out = new Map<string, string>();
  const add = (part: string, inDone: boolean) => {
    for (const m of part.matchAll(CHECKED)) {
      const url = m[1] ?? '';
      const date = m[2] ?? (inDone ? '' : today.slice(0, 10));
      if (!out.has(url) || date > (out.get(url) ?? '')) out.set(url, date);
    }
  };
  add(cut < 0 ? body : body.slice(0, cut), false);
  if (cut >= 0) add(body.slice(cut), true);
  return out;
}

/** Dzień listy z treści zgłoszenia („Lista na RRRR-MM-DD: …”) albo pusty tekst. */
const listDateOf = (body: string): string => /^Lista na (\d{4}-\d{2}-\d{2}):/m.exec(body)?.[1] ?? '';

/**
 * Daty odhaczeń ze wszystkich zgłoszeń (stałe i stare duplikaty): odhaczenie na liście dostaje `today` tylko
 * w zgłoszeniu z najnowszą listą, w starszych – dzień ich listy (inaczej data przesuwałaby się co dzień). Wygrywa najpóźniejsza.
 */
export function mergeCheckedOn(bodies: readonly string[], today: string): Map<string, string> {
  const newest = bodies.map(listDateOf).reduce((a, b) => (b > a ? b : a), '');
  const out = new Map<string, string>();
  for (const body of bodies) {
    const own = listDateOf(body);
    for (const [url, d] of parseCheckedOn(body, own !== '' && own === newest ? today : own)) {
      if (!out.has(url) || d > (out.get(url) ?? '')) out.set(url, d);
    }
  }
  return out;
}
