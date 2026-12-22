// Nasze zaplanowane działania (roboty z .github/workflows), niezależne od kalendarza GUS.
// Plan powstaje sam z plików workflow (cron → dni i godziny czasu polskiego). Tu zostają tylko polskie tytuły.
// Czyste funkcje: bez zegara i sieci. `runs` = [{ wf, date, ok, at?, url?, event?, conclusion? }] (zapisuje je calendar-board.yml).
import { buildPlan, loadWorkflows, toPoland } from './calendar-workflows.mjs';

/** Mapa „nazwa workflowu → tytuł po ludzku”. Workflow bez wpisu dostaje tytuł z własnego `name:`.
 * Nazwy usuniętych lub scalonych workflowów zostają: tablica pokazuje przebiegi z ostatnich 14 dni. */
export const OWN_TITLES = {
  'Fetch data': 'Pobranie danych GUS do mapy',
  'Fetch library': 'Biblioteka zmiennych BDL: kolejne pobrania',
  'Fetch premieres': 'Premiery GUS z dnia: sprawdzenie i pobranie',
  'Fetch localities (PRNG)': 'Miejscowości (PRNG): pobranie ręczne',
  'BDL record': 'Nagranie odpowiedzi BDL (ręcznie)',
  'SEO – IndexNow': 'Zgłoszenie adresów do wyszukiwarek (IndexNow)',
  'SEO – kontrola produkcji': 'Kontrola strony na produkcji',
  'SEO – co dzień': 'SEO co dzień: IndexNow, kontrola produkcji, mapa do Google, lista dnia (#696)',
  'SEO – lista dnia': 'Lista dnia SEO: 10 adresów do ręcznego zgłoszenia w Google (#696)',
  'SEO – wysyłka mapy do Google': 'Wysyłka mapy strony do Google',
  'SEO – raport tygodniowy': 'Raport tygodniowy SEO (Search Console)',
  'SEO – mnożniki tematów (Search Console)': 'Mnożniki tematów z Search Console',
  'Calendar board': 'Odświeżenie tego kalendarza',
  CI: 'Testy (CI)',
  'Update snapshots': 'Odświeżenie wzorców zrzutów',
};
/** Zdarzeniowe (CI, zrzuty): nie wchodzą do planu dziennego, ale liczą się jako „wykonane”, gdy były przebiegi. */
export const EVENT_ONLY = ['CI', 'Update snapshots'];
export const titleOf = (wf) => OWN_TITLES[wf] ?? wf;

/** Plan z workflowów w repo (.github/workflows względem katalogu, z którego uruchomiono proces). */
export const loadPlan = (dir = '.github/workflows') => buildPlan(loadWorkflows(dir), OWN_TITLES, EVENT_ONLY);
let defaultPlan;
const dflt = () => (defaultPlan ??= loadPlan());

const DAY = 86400_000;
const shift = (date, n) => new Date(new Date(`${date}T00:00:00Z`).getTime() + n * DAY).toISOString().slice(0, 10);

/** Działania zaplanowane na dzień (czas polski): [{ wf, title, at, daily }], z godzinami z cron po zamianie UTC → PL. */
export function planOn(date, plan = dflt()) {
  const out = [];
  for (const e of plan) {
    const times = new Set();
    for (const utcDate of [shift(date, -1), date]) {
      const dow = new Date(`${utcDate}T00:00:00Z`).getUTCDay();
      for (const c of e.crons) {
        if (!c.dows.includes(dow)) continue;
        for (const h of c.hours) for (const m of c.minutes) {
          const pl = toPoland(`${utcDate}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00Z`);
          if (pl.date === date) times.add(pl.time);
        }
      }
    }
    if (times.size) out.push({ wf: e.wf, title: e.title, daily: e.daily, at: [...times].sort().join(' i ') });
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}
/** Tylko działania nie-codzienne (codzienne są w osobnej sekcji, nie w każdej komórce siatki). */
export const ownOn = (date, plan) => planOn(date, plan).filter((a) => !a.daily);

/** Przebiegi → data polska (z `at`, a gdy go brak z `date`); pomijamy trwające i pominięte (`skipped`). */
function normalize(runs) {
  return (runs ?? [])
    .filter((r) => r.conclusion !== 'skipped' && r.conclusion !== null && r.status !== 'in_progress' && r.status !== 'queued')
    .map((r) => ({ ...r, day: r.at ? toPoland(r.at).date : r.date }));
}

/** Wszystkie przebiegi dnia, zgrupowane po workflow: liczba, ile udanych, link do przebiegu, rodzaje uruchomienia. */
function ranOn(date, runs, planned, titles) {
  const by = new Map();
  for (const r of runs.filter((x) => x.day === date)) {
    const g = by.get(r.wf) ?? { wf: r.wf, title: titles.get(r.wf) ?? titleOf(r.wf), total: 0, ok: 0, failed: 0, url: null, events: [], offPlan: !planned.has(r.wf) };
    g.total++;
    if (r.ok) g.ok++; else g.failed++;
    if (r.url && (!r.ok || !g.url || g.failed === 0)) g.url = r.url;
    if (r.event && !g.events.includes(r.event)) g.events.push(r.event);
    by.set(r.wf, g);
  }
  return [...by.values()].sort((a, b) => a.title.localeCompare(b.title, 'pl'));
}

/**
 * Status działań dla dni z ostatnich `back` dni (włącznie z dzisiaj): zrobione (✅ jest udany przebieg w tym dniu),
 * nie zrobione (❌ minął dzień bez udanego przebiegu) i czeka (🕐 dzisiaj, jeszcze bez przebiegu).
 * `ran` = wszystkie przebiegi dnia, także spoza planu (ręczne, po innym robocie). Niezrobione z dnia D trafiają też do D+1.
 */
export function pastStatus(today, runs, back = 14, plan = dflt()) {
  const norm = normalize(runs);
  const ok = new Set(norm.filter((r) => r.ok).map((r) => `${r.wf}|${r.day}`));
  const titles = new Map(plan.map((e) => [e.wf, e.title]));
  const out = {};
  for (let i = back; i >= 0; i--) {
    const date = shift(today, -i);
    const planned = planOn(date, plan);
    out[date] = { done: [], missed: [], waiting: [], carried: [], ran: ranOn(date, norm, new Set(planned.map((a) => a.wf)), titles) };
    for (const a of planned) {
      const bucket = ok.has(`${a.wf}|${date}`) ? 'done' : date === today ? 'waiting' : 'missed';
      out[date][bucket].push(a);
    }
    const prev = out[shift(date, -1)];
    if (prev) out[date].carried = prev.missed.map((a) => ({ ...a, from: shift(date, -1) }));
  }
  return out;
}
