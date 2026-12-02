// Robot wyróżników (W37-H02, docs/KONCEPT-WYROZNIKI.md §5): 20 wskaźników głównych (public/data/values) + biblioteka GUS
// (gałąź data/library, to samo sito co panel startowy) → public/data/highlights/<WW>.json (wszystkie poziomy).
// Logika w src/core/highlights (TS) ładowana przez Vite (ssrLoadModule), jak scripts/data/build-facts.mjs; bez nowych pakietów.
// Użycie: node scripts/data/build-highlights.mjs [--report docs/research/H02-przeglad-wyroznikow.md] [--no-library]
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';
import { loadAnomalySources } from './anomaly-sources.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const dataDir = path.join(root, 'public/data');
const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));
const arg = (name) => process.argv.indexOf(name);
const reportPath = arg('--report') > 0 ? path.resolve(root, process.argv[arg('--report') + 1]) : null;
const LIBRARY_REF = process.env.LIBRARY_REF || 'origin/data/library';
const readLibraryFile = (rel) => {
  try {
    const text = execFileSync('git', ['show', `${LIBRARY_REF}:library/${rel}`], { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const vite = await createServer({
  root,
  configFile: false,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  resolve: { alias: { '@': path.join(root, 'src') } },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { mainSources, mergeSources } = await vite.ssrLoadModule('/src/core/highlights/sources.ts');
  const { buildHighlights } = await vite.ssrLoadModule('/src/core/highlights/select.ts');
  const { encodeShards } = await vite.ssrLoadModule('/src/core/highlights/codec.ts');
  const { ringsFromTopology } = await vite.ssrLoadModule('/src/core/facts/neighbours.ts');
  const { impliedArea, boundaryChangeYears } = await vite.ssrLoadModule('/src/core/facts/boundaries.ts');

  const config = await readJson(path.join(root, 'config/highlights.json'));
  const indicators = await readJson(path.join(root, 'config/indicators.json'));
  const units = await readJson(path.join(dataDir, 'units.json'));
  const values = {};
  let generatedAt = '1970-01-01T00:00:00.000Z';
  for (const ind of indicators) {
    try {
      values[ind.id] = await readJson(path.join(dataDir, 'values', `${ind.id}.json`));
      if (values[ind.id].fetchedAt > generatedAt) generatedAt = values[ind.id].fetchedAt;
    } catch {
      // Brak pliku wskaźnika – pomijamy.
    }
  }
  const population = values.population;
  if (!population) throw new Error('Brak public/data/values/population.json');
  const library = arg('--no-library') > 0 ? [] : await loadAnomalySources({ vite, readLibraryFile, units, population, levels: ['woj', 'pow', 'gmi'] });
  const sources = mergeSources(mainSources(indicators, values), library);
  console.log(`źródła: ${sources.length} (główne ${Object.keys(values).length}, biblioteka ${library.length} przed usunięciem powtórzeń)`);

  const topology = await readJson(path.join(root, 'public/geo/admin.topo.json'));
  const neighbours = ringsFromTopology(topology, config.thresholds.minNeighbours);
  const last = population.years.length - 1;
  const pop = {};
  const boundaryYears = {};
  for (const u of units) {
    const p = population.values[u.teryt]?.[last];
    if (typeof p === 'number') pop[u.teryt] = p;
    const area = impliedArea(population.years, population.values[u.teryt], values.density?.years ?? [], values.density?.values[u.teryt]);
    const ch = boundaryChangeYears(area, config.penalties.boundaryJump);
    if (ch.length) boundaryYears[u.teryt] = ch;
  }
  const t0 = Date.now();
  const build = buildHighlights({ sources, units, neighbours, population: pop, boundaryYears, config });
  console.log(`wyróżniki: ${build.byUnit.size} jednostek, ${build.meta.size} wskaźników w użyciu, ${Date.now() - t0} ms`);
  const shards = encodeShards(build, generatedAt);
  const outDir = path.join(dataDir, 'highlights');
  await mkdir(outDir, { recursive: true });
  for (const [woj, shard] of Object.entries(shards)) {
    const json = JSON.stringify(shard);
    await writeFile(path.join(outDir, `${woj}.json`), json, 'utf8');
    console.log(`highlights/${woj}.json: ${Object.keys(shard.u).length} jednostek, ${shard.ind.length} wskaźników, ${json.length} B`);
  }
  if (reportPath) {
    const { renderHighlightsReport } = await vite.ssrLoadModule('/src/core/highlights/report.ts');
    await writeFile(reportPath, renderHighlightsReport({ build, shards, units, sources: sources.length }), 'utf8');
    console.log(`Raport: ${path.relative(root, reportPath)}`);
  }
} finally {
  await vite.close();
}
