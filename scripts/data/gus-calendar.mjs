// Kalendarium GUS (stat.gov.pl/kalendarium): co GUS opublikował w ostatnich dniach.
// Tytuły publikacji zamieniamy na rdzenie słów; zmienne BDL o pasujących nazwach dostają premię w kolejce
// i są sprawdzane pod kątem nowego roku od razu, a nie dopiero po dwóch tygodniach. Brak sieci = brak premii (nic się nie psuje).
const STOP = new Set(['roku', 'latach', 'oraz', 'według', 'wybrane', 'informacje', 'sytuacja', 'stan', 'miesiącu', 'kwartał', 'kwartale']);

export const dayUrl = (d) => {
  const [y, m, day] = d.toISOString().slice(0, 10).split('-');
  return `https://stat.gov.pl/kalendarium/${day}-${m}-${y}.html`;
};

// Encje HTML; `&#8203;` i sam znak U+200B (zero-width space, bywa w tytułach kalendarza rocznego) usuwamy.
const decode = (s) => s.replace(/&#8203;|\u200b/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').trim();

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
 * ale sekcja „Publikacje GUS” jest na nich pusta. Daty z wyprzedzeniem daje kalendarz roczny: `loadYearCalendar` niżej.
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

// Kalendarz roczny GUS (W40-S06): zakładki miesięcy `<h2 class="month-MM">` i tabela „Nazwa informacji” | „Dzień publikacji”.
// Strona pokazuje tylko bieżący rok i nie przyjmuje roku w adresie (sprawdzone 14.12.2026: `?rok=2027` daje tę samą stronę),
// więc na przełomie roku styczeń następnego roku zostaje pusty.
export const YEAR_URL = 'https://stat.gov.pl/kalendarz-roczny/';

const validDay = (year, month, day) => {
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCMonth() === month - 1 && d.getUTCDate() === day ? d.toISOString().slice(0, 10) : null;
};

/** Publikacje z kalendarza rocznego: [{ date, title, href }]; rok z argumentu, wiersz bez poprawnego dnia pomijany. */
export function parseYearCalendar(html, year) {
  const out = [];
  const parts = String(html ?? '').split(/<h2 class="month-(\d{2})"/);
  for (let i = 1; i < parts.length; i += 2) {
    const month = Number(parts[i]);
    for (const row of parts[i + 1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const m = /<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/td>\s*<td[^>]*>\s*(\d{1,2})\s*<\/td>/.exec(row[1]);
      const date = m ? validDay(year, month, Number(m[3])) : null;
      const title = m ? decode(m[2]).replace(/\s+/g, ' ') : '';
      if (date && title) out.push({ date, title, href: m[1] });
    }
  }
  return out;
}

/** Publikacje z kalendarza rocznego od dziś do `ahead` dni naprzód (włącznie). Błąd sieci = pusta lista. */
export async function loadYearCalendar(fetchText, { now = new Date(), ahead = 21 } = {}) {
  const from = now.toISOString().slice(0, 10);
  const to = new Date(Date.parse(from) + ahead * 86400_000).toISOString().slice(0, 10);
  try {
    const html = await fetchText(YEAR_URL);
    if (!html) return [];
    return parseYearCalendar(html, now.getUTCFullYear())
      .filter((x) => x.date >= from && x.date <= to)
      .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, 'pl'));
  } catch {
    return [];
  }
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
