// Robot miesięcznego bezrobocia (docs/SEO.md D23) → public/data/monthly/unemployment.json. Uruchamia go „Fetch data” co noc.
// Zwykła noc: 1 zapytanie, czy GUS dodał następny miesiąc; gdy tak, ok. 5 zapytań o tę zmienną.
// Brak pliku albo --full (niedziela, poprawki GUS): wszystkie 12 miesięcy, ok. 75 zapytań.
// Wypisuje „changed=true|false” (dla $GITHUB_OUTPUT), opis na stderr. Podejrzane dane: plik bez zmian i kod 1.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchIndicatorValues, fetchWithRetry } from './fetch-values.mjs';
import { hasNewYear } from './library-plan.mjs';
import { addMonth, isMonthVariable, monthlyChanged, monthlyProblems, monthVariable, nextPeriod, periodProbeUrl, toMonthlyFile, toPeriods } from './monthly-lib.mjs';
import { variableUrl } from './record-bdl.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
/** Najwyżej tyle zaległych miesięcy w jedną noc. */
const MAX_NEW = 3;

/** Zwraca nowy plik albo null, gdy GUS nic nie dodał. `options` jak w fetchWithRetry (testy podają fetchFn). */
export async function updateMonthly({ before, units, clientId, full = false, options = {}, fetchedAt = new Date().toISOString() }) {
  const month = async (m, byPeriod) => {
    const variable = await fetchWithRetry(variableUrl(monthVariable(m)), clientId, options);
    if (!isMonthVariable(variable, m)) throw new Error(`Zmienna ${monthVariable(m)} to nie stopa bezrobocia miesiąca ${m}.`);
    addMonth(byPeriod, m, await fetchIndicatorValues({ id: `month-${m}`, bdlVarId: monthVariable(m), minLevel: 'pow' }, units, clientId, options));
  };
  const byPeriod = full ? {} : toPeriods(before);
  if (full || !before?.periods?.length) {
    for (let m = 1; m <= 12; m++) await month(m, byPeriod);
  } else {
    let next = nextPeriod(before.periods.at(-1));
    let added = 0;
    while (added < MAX_NEW && hasNewYear(await fetchWithRetry(periodProbeUrl(next), clientId, options))) {
      await month(Number(next.slice(5)), byPeriod);
      next = nextPeriod(next);
      added++;
    }
    if (added === 0) return null;
  }
  return toMonthlyFile(byPeriod, units, fetchedAt);
}

async function main() {
  const clientId = process.env.BDL_CLIENT_ID;
  if (!clientId) throw new Error('Brak BDL_CLIENT_ID.');
  const file = path.join(root, 'public/data/monthly/unemployment.json');
  const before = await readFile(file, 'utf8').then(JSON.parse, () => null);
  const units = JSON.parse(await readFile(path.join(root, 'public/data/units.json'), 'utf8'));
  const after = await updateMonthly({ before, units, clientId, full: process.argv.includes('--full') });
  if (!after && before) {
    console.error(`Bezrobocie miesięczne: nic nowego (ostatni miesiąc ${before.periods.at(-1)}).`);
    console.log('changed=false');
    return;
  }
  const problems = monthlyProblems(after, units);
  if (before && after && after.periods.at(-1) < before.periods.at(-1)) problems.push('nowy plik kończy się wcześniej niż obecny');
  if (problems.length) throw new Error(`Bezrobocie miesięczne: nie zapisuję – ${problems.join('; ')}.`);
  const changed = monthlyChanged(before, after);
  if (changed) {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, `${JSON.stringify(after)}\n`, 'utf8');
  }
  console.error(`Bezrobocie miesięczne: ${after.periods[0]}–${after.periods.at(-1)}, ${changed ? 'zapisane' : 'bez zmian'}.`);
  console.log(`changed=${changed}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
}
