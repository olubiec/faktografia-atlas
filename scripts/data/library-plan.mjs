// Biblioteka GUS: planowanie przebiegu (czyste funkcje, testowane bez sieci).
// Budżet wg okna 12 h, sonda „czy GUS dopisał rok”, kandydaci do odświeżenia.
import { dataUrl } from './library-lib.mjs';

const H12 = 12 * 3600_000;
/** Limit BDL w oknie 12 h (5000) z marginesem bezpieczeństwa 5%. */
export const WINDOW_12H_ALLOWED = 4750;

/** Budżet tego przebiegu = min(zadany, to, co zostało w oknie 12 h po poprzednich przebiegach). */
export function budgetForRun({ runLog = [], now = Date.now(), total, allowed = WINDOW_12H_ALLOWED }) {
  const spent = runLog
    .filter((r) => now - Date.parse(r.at) < H12)
    .reduce((s, r) => s + (r.used ?? 0), 0);
  return Math.max(0, Math.min(total, allowed - spent));
}

/** Adres sondy: jedna strona danych powiatowych za rok następujący po ostatnim pobranym. */
export function yearProbeUrl(varId, years) {
  const next = Math.max(...years.map(Number)) + 1;
  const u = new URL(dataUrl(varId, 5, 0));
  u.searchParams.set('year', String(next));
  return u.toString();
}

/** Czy odpowiedź sondy zawiera jakąkolwiek wartość (GUS opublikował nowy rok). */
export function hasNewYear(json) {
  return (json?.results ?? []).some((r) => (r.values ?? []).some((v) => v.val !== null && v.val !== undefined));
}

/** Czy którakolwiek strona odpowiedzi ma jakąkolwiek wartość. Pusty poziom powiatów = nie pobieramy gmin (oszczędność ~25 zapytań). */
export function pagesHaveValues(pages) {
  return pages.some((p) => hasNewYear(p));
}

/**
 * Zmienne do odświeżenia. Najpierw jak dotąd: pobrane dawniej niż refreshAfterDays (przypięte, potem wg wyniku).
 * Kalendarium to tylko dodatek: zmienne pasujące do świeżej publikacji, ale jeszcze nie „stare”, idą na sam koniec
 * i jest ich najwyżej calendarMax na przebieg, więc nie wypierają zwykłej pracy.
 */
export function refreshCandidates({ done, config, now = Date.now(), scoreOf = () => 0, calendarHit = () => false, calendarLatest = null, calendarMax = 10, premiereIds = [], premiereMax = 40 }) {
  const maxAge = (config.refreshAfterDays ?? 30) * 86400_000;
  const pinned = new Map((config.pinnedIds ?? []).map((id, i) => [Number(id), i]));
  const aged = (day) => now - Date.parse(day) >= maxAge;
  const byRank = (a, b) => {
    const pa = pinned.has(a), pb = pinned.has(b);
    if (pa !== pb) return pa ? -1 : 1;
    if (pa && pb) return pinned.get(a) - pinned.get(b);
    return scoreOf(b) - scoreOf(a) || a - b;
  };
  // Premiery (publikacja z dziś/wczoraj i wpisy „waiting” z księgi) idą przed wszystkim, także przed przypiętymi;
  // limit premiereMax dotyczy tylko ich, calendarMax ich nie obejmuje.
  const premiere = premiereIds.filter((id) => String(id) in done).slice(0, premiereMax).map(Number);
  const isPremiere = new Set(premiere);
  const entries = Object.entries(done).filter(([id]) => !isPremiere.has(Number(id)));
  const old = entries.filter(([, day]) => aged(day)).map(([id]) => Number(id)).sort(byRank);
  const fromCalendar = calendarLatest
    ? entries.filter(([id, day]) => !aged(day) && day < calendarLatest && calendarHit(Number(id))).map(([id]) => Number(id)).sort(byRank).slice(0, calendarMax)
    : [];
  return [...premiere, ...old, ...fromCalendar];
}

/** Z wyniku sond { id: bool } zostawia id wskaźników z nowym rokiem. */
export function idsWithNewYear(probe) {
  return Object.entries(probe).filter(([, v]) => v).map(([id]) => id);
}

/** Budżet nocnego „Fetch data” (zapytań do BDL): osobny od biblioteki, żeby razem z jej 2 × 3000 zmieścić się w limicie 7 dni. */
export const NIGHTLY_REQUEST_BUDGET = 600;
/** Przybliżony koszt pełnego pobrania jednego wskaźnika (województwa, powiaty, gminy); tyle samo zakłada biblioteka. */
export const REQUESTS_PER_INDICATOR = 45;

/**
 * Plan nocnego pobierania z wyników sondy { id: 'new' | 'missing' | 'current' }.
 * Najpierw nowe lata (zawsze, bez limitu porcji), potem zaległe (bez pliku) w kolejności z config/indicators.json,
 * aż do wyczerpania budżetu zapytań; reszta zaległych czeka na następną noc.
 */
export function planNightly({ order, probe, budget = NIGHTLY_REQUEST_BUDGET, perIndicator = REQUESTS_PER_INDICATOR }) {
  const fresh = order.filter((id) => probe[id] === 'new');
  const missing = order.filter((id) => probe[id] === 'missing');
  const room = Math.max(0, Math.floor(budget / perIndicator) - fresh.length);
  const backlog = missing.slice(0, room);
  return { fresh, backlog, left: missing.slice(room), ids: [...fresh, ...backlog] };
}

/** Prawdziwy komunikat do podsumowania w Actions: ile nowych, ile zaległych pobrano, ile zostało. */
export function describeNightly(plan, total) {
  const list = (ids) => (ids.length ? ` (${ids.join(', ')})` : '');
  const lines = [
    `Nowe lata w już pobranych wskaźnikach: ${plan.fresh.length}${list(plan.fresh)}.`,
    `Zaległe (wskaźnik bez pliku): pobieram ${plan.backlog.length}${list(plan.backlog)}, zostaje ${plan.left.length}${list(plan.left)} na kolejne noce.`,
    `Razem do pobrania tej nocy: ${plan.ids.length} z ${total} wskaźników.`,
  ];
  if (plan.ids.length === 0) lines.push('Nic nowego i nic zaległego: wszystkie wskaźniki mają plik i aktualny rok. Biblioteka GUS ma własne przebiegi (fetch-library).');
  return lines.join('\n');
}
