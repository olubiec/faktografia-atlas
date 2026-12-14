// Kalendarium GUS (stat.gov.pl/kalendarium): co GUS opublikował w ostatnich dniach.
// Tytuły publikacji zamieniamy na rdzenie słów; zmienne BDL o pasujących nazwach dostają premię w kolejce
// i są sprawdzane pod kątem nowego roku od razu, a nie dopiero po dwóch tygodniach. Brak sieci = brak premii (nic się nie psuje).
const STOP = new Set(['roku', 'latach', 'oraz', 'według', 'wybrane', 'informacje', 'sytuacja', 'stan', 'miesiącu', 'kwartał', 'kwartale']);

export const dayUrl = (d) => {
  const [y, m, day] = d.toISOString().slice(0, 10).split('-');
  return `https://stat.gov.pl/kalendarium/${day}-${m}-${y}.html`;
};

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&#8203;|\u200b/g, '').replace(/<[^>]+>/g, '').trim();

/** Publikacje GUS z podstrony dnia (tylko sekcja „Publikacje GUS”, bez urzędów statystycznych i spoza służb). */
export function parseDay(html) {
  const start = html.indexOf('Publikacje GUS</h2>');
  if (start < 0) return [];
  const next = html.indexOf('</h2>', start + 20);
  const block = html.slice(start, next < 0 ? undefined : next);
  const out = [];
  const re = /<h3 class="title">\s*<a href="([^"]+)">([^<]+)<\/a>\s*<\/h3>\s*(?:<div class="desc">([\s\S]*?)<\/div>)?/g;
  for (const m of block.matchAll(re)) {
    out.push({ title: decode(m[2]), href: m[1], desc: decode(m[3] ?? '') });
  }
  return out;
}

/** Rdzenie słów (5 pierwszych liter słów o ≥5 literach) z tytułów; bez słów pospolitych i liczb. */
export function stemsFromTitles(titles) {
  const stems = new Set();
  for (const t of titles) {
    for (const w of t.toLocaleLowerCase('pl').match(/\p{L}{5,}/gu) ?? []) {
      if (!STOP.has(w)) stems.add(w.slice(0, 5));
    }
  }
  return [...stems].sort();
}

/**
 * Pobiera ostatnie `days` dni (łącznie z dzisiaj) i opcjonalnie `ahead` dni naprzód (harmonogram).
 * fetchText(url) → html | null. Zwraca { stems, latest, titles, items }:
 *  - stems/latest/titles dotyczą tylko dni już opublikowanych (dziś i wcześniej),
 *  - items = każda publikacja { date, title, href, desc } także z przyszłych dni.
 * `ahead` domyślnie 0: sprawdzone 25.11 i 13.12.2026 – podstrony przyszłych dni istnieją (z urzędami statystycznymi),
 * ale sekcja „Publikacje GUS” jest na nich pusta. Daty z wyprzedzeniem daje kalendarz roczny (`loadYearCalendar` niżej).
 */
export async function loadCalendar(fetchText, { now = new Date(), days = 3, ahead = 0 } = {}) {
  const titles = [];
  const items = [];
  let latest = null;
  for (let i = -ahead; i < days; i++) {
    const d = new Date(now.getTime() - i * 86400_000);
    const html = await fetchText(dayUrl(d)).catch(() => null);
    const found = html ? parseDay(html) : [];
    const date = d.toISOString().slice(0, 10);
    items.push(...found.map((x) => ({ date, ...x })));
    if (i < 0) continue;
    if (found.length && !latest) latest = date;
    titles.push(...found.map((x) => x.title));
  }
  items.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'pl'));
  return { stems: stemsFromTitles(titles), latest, titles, items };
}

export const YEAR_URL = 'https://stat.gov.pl/kalendarz-roczny/';
const iso = (d) => d.toISOString().slice(0, 10);

/**
 * Kalendarz roczny GUS: zakładki `<h2 class="month-MM">` i tabele „Nazwa informacji” (link) | „Dzień publikacji”.
 * Zwraca [{ date: 'RRRR-MM-DD', title, href }] posortowane po dacie. Rok z argumentu (strona go nie podaje w tabeli).
 * Wiersz bez dnia albo z dniem spoza miesiąca (np. 30 lutego) jest pomijany.
 */
export function parseYearCalendar(html, year) {
  const out = [];
  const parts = String(html ?? '').split(/<h2 class="month-(\d\d)"/);
  for (let i = 1; i < parts.length; i += 2) {
    const month = Number(parts[i]);
    const rows = parts[i + 1].matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/td>\s*<td[^>]*>([^<]*)<\/td>/g);
    for (const [, href, rawTitle, rawDay] of rows) {
      const day = rawDay.trim();
      if (!/^\d{1,2}$/.test(day)) continue;
      const d = new Date(Date.UTC(year, month - 1, Number(day)));
      if (d.getUTCMonth() !== month - 1 || d.getUTCDate() !== Number(day)) continue;
      const title = decode(rawTitle).replace(/\s+/g, ' ');
      if (title) out.push({ date: iso(d), title, href });
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'pl'));
}

/**
 * Publikacje z kalendarza rocznego z najbliższych `ahead` dni (od dziś włącznie). Błąd sieci = pusta lista.
 * Strona pokazuje tylko bieżący rok: sprawdzone 14.12.2026 – `?rok=2027` zwraca tę samą stronę, `/kalendarz-roczny/2027/` to 404.
 * Na przełomie roku (np. 20.12 + 21 dni) styczeń następnego roku zostaje więc pusty.
 */
export async function loadYearCalendar(fetchText, { now = new Date(), ahead = 21 } = {}) {
  const from = iso(now);
  const to = iso(new Date(now.getTime() + ahead * 86400_000));
  const html = await Promise.resolve().then(() => fetchText(YEAR_URL)).catch(() => null);
  if (!html) return [];
  return parseYearCalendar(html, now.getUTCFullYear()).filter((x) => x.date >= from && x.date <= to);
}

/** Ile rdzeni z kalendarium występuje w nazwach zmiennej lub ścieżce działów. */
export function calendarHits(variable, subjectPath, stems) {
  if (!stems?.length) return 0;
  const text = [...(subjectPath ?? []), variable.n1, variable.n2, variable.n3, variable.n4, variable.n5]
    .filter((x) => typeof x === 'string').join(' ').toLocaleLowerCase('pl');
  return stems.filter((s) => text.includes(s)).length;
}

export async function fetchHtml(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'faktografia-atlas-robot' }, signal: AbortSignal.timeout(20000) });
  return res.ok ? res.text() : null;
}
