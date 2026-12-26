// Nocna sonda: dla każdego wskaźnika z config/indicators.json i rankingu z biblioteki (config/seo.json → libraryRankings) jedno zapytanie o rok po ostatnim pobranym.
// Wypisuje po przecinku id do pobrania tej nocy: najpierw wskaźniki z nowym rokiem, potem zaległe (bez pliku wartości)
// w kolejności z config/indicators.json, do limitu porcji (library-plan.mjs). Puste = nic do pobrania.
// Raport po polsku trafia na stderr i (gdy ustawiono PROBE_SUMMARY_FILE) do pliku dla podsumowania w Actions.
// Użycie: BDL_CLIENT_ID=… node scripts/data/probe-new-year.mjs   (koszt: 1 zapytanie na wskaźnik zamiast ok. 40)
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchList, fetchWithRetry } from './fetch-values.mjs';
import { describeNightly, hasNewYear, planNightly, yearProbeUrl } from './library-plan.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export async function probeAll(indicators, readYears, fetchJson) {
  const probe = {};
  for (const ind of indicators) {
    const years = await readYears(ind.id);
    // Brak pliku wartości = trzeba pobrać w całości.
    probe[ind.id] = !years?.length || hasNewYear(await fetchJson(yearProbeUrl(ind.bdlVarId, years)));
  }
  return probe;
}

/** Rozdziela wynik sondy (true = pobrać) na zaległe (brak pliku) i nowe lata; reszta to „current”. */
export async function classifyProbe(indicators, readYears, fetchJson) {
  const probe = await probeAll(indicators, readYears, fetchJson);
  const out = {};
  for (const ind of indicators) {
    const missing = !(await readYears(ind.id))?.length;
    out[ind.id] = missing ? 'missing' : probe[ind.id] ? 'new' : 'current';
  }
  return out;
}

async function main() {
  const clientId = process.env.BDL_CLIENT_ID;
  if (!clientId) {
    console.error('Brak BDL_CLIENT_ID.');
    process.exit(1);
  }
  const config = async (name) => JSON.parse(await readFile(path.join(root, 'config', name), 'utf8'));
  const indicators = fetchList(await config('indicators.json'), await config('seo.json'), null);
  const readYears = async (id) => {
    try {
      return JSON.parse(await readFile(path.join(root, `public/data/values/${id}.json`), 'utf8')).years;
    } catch {
      return null;
    }
  };
  const probe = await classifyProbe(indicators, readYears, (url) => fetchWithRetry(url, clientId));
  const plan = planNightly({ order: indicators.map((i) => i.id), probe, budget: Number(process.env.PROBE_REQUEST_BUDGET) || undefined });
  const report = describeNightly(plan, indicators.length);
  console.error(report);
  if (process.env.PROBE_SUMMARY_FILE) await writeFile(process.env.PROBE_SUMMARY_FILE, `${report}\n`);
  console.log(plan.ids.join(','));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
