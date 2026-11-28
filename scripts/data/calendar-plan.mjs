// Nasze zaplanowane działania (roboty z .github/workflows), niezależne od kalendarza GUS.
// Czyste funkcje: bez zegara i sieci. `runs` = [{ wf, date, ok }] (przebiegi workflowów z GitHuba, zapisuje je calendar-board.yml).
/** `wf` = nazwa workflowu w GitHub Actions; `at` = godzina czasu polskiego (orientacyjnie). */
export const OWN_PLAN = [
  { every: 'day', at: '03:10', wf: 'Fetch data', title: 'Pobranie danych GUS do mapy' },
  { every: 'day', at: '05:40 i 17:40', wf: 'Fetch library', title: 'Biblioteka zmiennych BDL: kolejne pobrania' },
  { every: 'day', at: '05:17', wf: 'SEO – IndexNow', title: 'Zgłoszenie adresów do wyszukiwarek (IndexNow)' },
  { every: 'day', at: '05:17', wf: 'SEO – kontrola produkcji', title: 'Kontrola strony na produkcji' },
  { every: 'day', at: '06:43', wf: 'SEO – lista dnia', title: 'Lista dnia SEO: 10 adresów do ręcznego zgłoszenia w Google (#696)' },
  { every: 'day', at: '07:20', wf: 'Calendar board', title: 'Odświeżenie tego kalendarza' },
  { every: 'day', at: '11:40 i 12:10', wf: 'Fetch premieres', title: 'Premiery GUS z dnia: sprawdzenie i pobranie' },
  { every: 'mon', at: '06:17', wf: 'SEO – raport tygodniowy', title: 'Raport tygodniowy SEO (Search Console)' },
  { every: 'mon', at: '06:47', wf: 'SEO – mnożniki tematów (Search Console)', title: 'Mnożniki tematów z Search Console' },
];

const DAY = 86400_000;
const shift = (date, n) => new Date(new Date(`${date}T00:00:00Z`).getTime() + n * DAY).toISOString().slice(0, 10);
export const planOn = (date) => OWN_PLAN.filter((a) => a.every === 'day' || new Date(`${date}T00:00:00Z`).getUTCDay() === 1);
/** Tylko działania tygodniowe (codzienne są w osobnej sekcji, nie w każdej komórce siatki). */
export const ownOn = (date) => planOn(date).filter((a) => a.every !== 'day');

/**
 * Status działań dla dni z ostatnich `back` dni (włącznie z dzisiaj): zrobione (✅ jest udany przebieg w tym dniu),
 * nie zrobione (❌ minął dzień bez udanego przebiegu: limit, błąd, brak uruchomienia) i czeka (🕐 dzisiaj, jeszcze bez przebiegu).
 * Niezrobione z dnia D trafiają też do dnia D+1 jako `carried` („przeskakują na kolejny dzień”).
 */
export function pastStatus(today, runs, back = 7) {
  const ok = new Set((runs ?? []).filter((r) => r.ok).map((r) => `${r.wf}|${r.date}`));
  const out = {};
  for (let i = back; i >= 0; i--) {
    const date = shift(today, -i);
    out[date] = { done: [], missed: [], waiting: [], carried: [] };
    for (const a of planOn(date)) {
      const bucket = ok.has(`${a.wf}|${date}`) ? 'done' : date === today ? 'waiting' : 'missed';
      out[date][bucket].push(a);
    }
    const prev = out[shift(date, -1)];
    if (prev) out[date].carried = prev.missed.map((a) => ({ ...a, from: shift(date, -1) }));
  }
  return out;
}
