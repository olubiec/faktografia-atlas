// Miesięczna stopa bezrobocia (docs/SEO.md D23): czyste funkcje robota scripts/data/fetch-monthly.mjs, testowane bez sieci.
// GUS trzyma w BDL osobną zmienną na każdy miesiąc (temat P3559), a rok jest osią: listopad 2026 = zmienna „listopad”, rok 2026.
import { dataUrl } from './record-bdl.mjs';

export const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
/** Zmienna BDL stycznia; kolejne miesiące mają kolejne numery (grudzień = 461691). Robot sprawdza nazwy w API. */
const JANUARY = 461680;
export const monthVariable = (month) => JANUARY + month - 1;
/** Ile miesięcy trzyma plik: bieżący, poprzedni, ten sam rok wcześniej i jeden zapasu. */
export const KEEP = 14;
/** Tyle części powiatów musi mieć wartość, żeby miesiąc uznać za opublikowany. */
const COVERAGE = 0.9;
/** Typowa zmiana miesiąc do miesiąca to 0–0,4 pkt proc.; większa u połowy powiatów oznacza błąd danych. */
const MAX_MEDIAN_STEP = 2;

export function nextPeriod(period) {
  const [y, m] = period.split('-').map(Number);
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
}

/** Jedno zapytanie: czy BDL ma już wartości powiatów dla tego miesiąca. */
export function periodProbeUrl(period) {
  const [y, m] = period.split('-').map(Number);
  const url = new URL(dataUrl(monthVariable(m), 5, 0));
  url.searchParams.set('year', String(y));
  return url.toString();
}

/** Czy nazwa zmiennej z API (n1…n5) to stopa bezrobocia właściwego miesiąca. */
export function isMonthVariable(variable, month) {
  const name = ['n1', 'n2', 'n3', 'n4', 'n5'].map((k) => variable?.[k]).filter(Boolean).join(' ').toLocaleLowerCase('pl');
  return name.includes(MONTHS[month - 1]) && name.includes('stopa bezrobocia');
}

/** Dokłada wartości jednej zmiennej miesiąca (IndicatorValues po latach) do słownika okres → { TERYT: wartość }. */
export function addMonth(byPeriod, month, data) {
  data.years.forEach((year, i) => {
    const row = {};
    for (const [teryt, series] of Object.entries(data.values)) if (typeof series[i] === 'number') row[teryt] = series[i];
    if (Object.keys(row).length) byPeriod[`${year}-${String(month).padStart(2, '0')}`] = row;
  });
  return byPeriod;
}

/** Plik → słownik okresów (do dopisania nowego miesiąca). */
export const toPeriods = (file) =>
  Object.fromEntries((file?.periods ?? []).map((p, i) => [p, Object.fromEntries(Object.entries(file.values).flatMap(([t, row]) => (row[i] == null ? [] : [[t, row[i]]])))]));

/** Słownik okresów → plik: ostatnie KEEP pełnych miesięcy bez dziury. null, gdy nie ma ani jednego. */
export function toMonthlyFile(byPeriod, units, fetchedAt) {
  const powiats = units.filter((u) => u.level === 'pow').map((u) => u.teryt);
  const full = Object.keys(byPeriod).filter((p) => powiats.filter((t) => byPeriod[p][t] != null).length >= COVERAGE * powiats.length).sort();
  if (!full.length) return null;
  let from = full.length - 1;
  while (from > 0 && full.length - from < KEEP && nextPeriod(full[from - 1]) === full[from]) from--;
  const periods = full.slice(from);
  const values = {};
  for (const u of units) {
    if (u.level === 'gmi') continue;
    const row = periods.map((p) => byPeriod[p][u.teryt] ?? null);
    if (row.some((v) => v !== null)) values[u.teryt] = row;
  }
  return { id: 'unemployment-monthly', unit: '%', periods, values, fetchedAt };
}

/** Problemy, przez które pliku nie zapisujemy (pusta lista = w porządku). */
export function monthlyProblems(file, units) {
  if (!file) return ['brak pełnego miesiąca'];
  const problems = [];
  const last = file.periods.length - 1;
  const voivodeships = units.filter((u) => u.level === 'woj' && file.values[u.teryt]?.[last] != null).length;
  if (voivodeships !== 16) problems.push(`ostatni miesiąc ma ${voivodeships} z 16 województw`);
  if (Object.values(file.values).some((row) => row.some((v) => v !== null && (v < 0 || v > 60)))) problems.push('wartość spoza zakresu 0–60%');
  if (last > 0) {
    const steps = Object.values(file.values).filter((r) => r[last] != null && r[last - 1] != null).map((r) => Math.abs(r[last] - r[last - 1])).sort((a, b) => a - b);
    if ((steps[Math.floor(steps.length / 2)] ?? 0) > MAX_MEDIAN_STEP) problems.push('połowa miejsc zmieniła się o ponad 2 pkt proc. w miesiąc');
  }
  return problems;
}

/** Czy liczby lub miesiące są inne niż w zapisanym pliku (sama data pobrania się nie liczy). */
export const monthlyChanged = (before, after) => JSON.stringify([before?.periods, before?.values]) !== JSON.stringify([after.periods, after.values]);
