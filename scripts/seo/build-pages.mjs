// Generator statycznych stron miejsc i mapy strony (S07, docs/SEO.md D4, D7).
// Uruchamiany po `vite build`: czyta dist/ i public/data, zapisuje dist/<adres>/index.html i dist/sitemap*.xml.
// Moduły TS z src/core/seo ładuje przez Vite (ssrLoadModule) – bez nowych pakietów.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { feature } from 'topojson-client';
import { createServer } from 'vite';
import { pngRenderer } from './ranking-images.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const dist = path.join(root, 'dist');
const dataDir = path.join(root, 'public/data');
/** Limit rozmiaru strony gminy bez kompresji (warunek S07). */
const MAX_GMINA_BYTES = 80 * 1024;
/** Limit rozmiaru strony rankingu bez kompresji (warunek S10). */
const MAX_RANKING_BYTES = 120 * 1024;
/** Limit pliku statycznej mapy rankingu (SVG bez kompresji). */
const MAX_MAP_BYTES = 200 * 1024;
/** Limit obrazka rankingu do udostępnień (PNG 1200×630). */
const MAX_IMAGE_BYTES = 300 * 1024;
/** Plik „Znajdź swoją gminę” (wczytywany dopiero po dotknięciu pola). */
const MAX_FINDER_BYTES = 280 * 1024;
/** Limit mapy PNG do pobrania (1280 px szerokości) i tabeli CSV (D25). */
const MAX_DOWNLOAD_BYTES = 700 * 1024;

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));
const started = performance.now();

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
  const { buildUnitPaths } = await vite.ssrLoadModule('/src/core/seo/slug.ts');
  const { buildUnitPage } = await vite.ssrLoadModule('/src/core/seo/unit-page.ts');
  const { renderUnitPage } = await vite.ssrLoadModule('/src/core/seo/page-template.ts');
  const { buildSitemaps, isIndexed } = await vite.ssrLoadModule('/src/core/seo/sitemap.ts');
  const { placesIndex } = await vite.ssrLoadModule('/src/core/seo/unit-link.ts');
  const { absoluteUrl } = await vite.ssrLoadModule('/src/core/seo/site.ts');
  const { auditPages, readPage, summarize } = await vite.ssrLoadModule('/src/core/seo/audit.ts');

  const config = await readJson(path.join(root, 'config/seo.json'));
  const indicators = await readJson(path.join(root, 'config/indicators.json'));
  const units = await readJson(path.join(dataDir, 'units.json'));
  const localities = await readJson(path.join(dataDir, 'localities.json'));

  // Arkusz stylów aplikacji: ten sam, który podpina dist/index.html (bez skryptu aplikacji).
  const indexHtml = await readFile(path.join(dist, 'index.html'), 'utf8');
  const css = [...indexHtml.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"/g)].map((m) => m[1]);
  if (css.length === 0) throw new Error('Brak arkusza CSS w dist/index.html – najpierw `vite build`.');
  // Wydajność `/`: statyczna powłoka z h1 w dist/index.html (LCP przed JS); idempotentne przy ponownym uruchomieniu.
  const { injectStartShell, bannerFontPreloads, START_SHELL_ID } = await vite.ssrLoadModule('/src/core/seo/start-shell.ts');
  if (!indexHtml.includes(`id="${START_SHELL_ID}"`)) {
    const cssText = (await Promise.all(css.map((href) => readFile(path.join(dist, href), 'utf8')))).join('\n');
    await writeFile(path.join(dist, 'index.html'), injectStartShell(indexHtml, bannerFontPreloads(cssText)));
    console.log('Strona startowa: wstawiono statyczną powłokę z h1 do dist/index.html.');
  }
  const entry = indexHtml.match(/<script type="module"[^>]*src="([^"]+\.js)"/)?.[1];

  // Strony stałe: adresy z public/sitemap.xml (S01) – jedno źródło listy.
  const staticSitemap = await readFile(path.join(root, 'public/sitemap.xml'), 'utf8');
  const staticPaths = [...staticSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  const collator = new Intl.Collator('pl');
  const localitiesByGmina = new Map();
  for (const l of localities) {
    const list = localitiesByGmina.get(l.gminaTeryt) ?? [];
    list.push(l);
    localitiesByGmina.set(l.gminaTeryt, list);
  }
  // Najpierw miasta, potem reszta alfabetycznie; same nazwy (D3).
  const localityNames = (teryt) =>
    (localitiesByGmina.get(teryt) ?? [])
      .sort((a, b) => Number(b.kind === 'miasto') - Number(a.kind === 'miasto') || collator.compare(a.name, b.name))
      .map((l) => l.name);

  const paths = buildUnitPaths(units);
  const ctx = { units, paths, indicators };
  const byTeryt = new Map(units.map((u) => [u.teryt, u]));
  const sitemapPages = [];
  /** Streszczenia stron do audytu S08 (bez całego HTML w pamięci). */
  const auditList = [];
  let maxGmina = { bytes: 0, path: '' };

  // Rankingi liczymy przed stronami miejsc: karty wyróżników (H04) i tabela „Dane GUS” (W40-S04) linkują tylko do istniejących stron rankingów.
  const ranking = await vite.ssrLoadModule('/src/core/seo/ranking-template.ts');
  const { polandAverage } = await vite.ssrLoadModule('/src/core/seo/dwelling-rankings.ts');
  const { rankingPath } = await vite.ssrLoadModule('/src/core/seo/ranking-page.ts');
  // Rankingi wskaźników (S10): 380 stron + spis /ranking, własna mapa strony dopisana do indeksu.
  const explanations = await readJson(path.join(dataDir, 'explanations.json'));
  const values = {};
  for (const ind of indicators) values[ind.id] = await readJson(path.join(dataDir, 'values', `${ind.id}.json`));
  // W41-S11 (D13): rankingi zmiennych z biblioteki (config/seo.json → libraryRankings); bez pliku wartości strony nie powstają.
  const library = [];
  for (const lib of config.libraryRankings ?? []) {
    const v = await readJson(path.join(dataDir, 'values', `${lib.id}.json`)).catch((e) => { if (e.code === 'ENOENT') return null; throw e; });
    if (v) { values[lib.id] = v; library.push(lib); } else console.log(`Ranking ${lib.id}: brak pliku wartości – pomijam.`);
  }
  // D21: własny obrazek 1200×630 dla każdego indeksowanego rankingu (bez resvg = wspólny obrazek).
  const { rankingImageSrc } = await vite.ssrLoadModule('/src/core/seo/ranking-og.ts');
  const toPng = await pngRenderer();
  // D23: bezrobocie co miesiąc (robot fetch-monthly.mjs); brak pliku = bez tych stron.
  const { buildMonthlySite, monthlySentences } = await vite.ssrLoadModule('/src/core/seo/monthly-page.ts');
  const monthlyFile = await readJson(path.join(dataDir, 'monthly/unemployment.json')).catch((e) => { if (e.code === 'ENOENT') return null; throw e; });
  const unemployment = indicators.find((i) => i.id === 'unemployment-rate');
  const monthlyCtx = { units, paths, headings: ranking.rankingHeadings(units), yearly: { woj: rankingPath(unemployment, 'woj'), pow: rankingPath(unemployment, 'pow') } };
  const monthlyPages = buildMonthlySite(monthlyFile, monthlyCtx, { css });
  if (monthlyFile) ctx.monthly = monthlySentences(monthlyFile, monthlyCtx);
  const monthly = Object.fromEntries(['woj', 'pow'].flatMap((l) => { const p = monthlyPages.find((x) => x.path.endsWith(l === 'woj' ? 'wojewodztwa' : 'powiaty')); return p ? [[l, p.path]] : []; }));
  console.log(`Bezrobocie co miesiąc: ${monthlyPages.length} stron${monthlyFile ? `, miesiąc ${monthlyFile.periods.at(-1)}` : ' (brak pliku robota)'}.`);
  const rankingCtx = { monthly, images: toPng !== null, units, paths, headings: ranking.rankingHeadings(units), indicators, explanations: explanations.items, indexGminy: config.indexGminy, library, polandAverage: (id, year) => polandAverage(id, year, values) };
  // Statyczne mapy rankingów: granice z public/geo (to samo źródło co mapa na /mapa).
  const topo = await readJson(path.join(root, 'public/geo/admin.topo.json'));
  const geo = Object.fromEntries(['woj', 'pow', 'gmi'].map((l) => [l, feature(topo, topo.objects[l]).features]));
  const rankingPages = [...ranking.buildRankingSite(values, rankingCtx, { css }, geo), ...monthlyPages];
  const rankingPaths = new Set(rankingPages.map((p) => p.path));
  const indicatorById = new Map(indicators.map((i) => [i.id, i]));
  const rankingOf = (id, level) => {
    const ind = indicatorById.get(id);
    const p = ind ? rankingPath(ind, level) : null;
    return p && rankingPaths.has(p) ? p : null;
  };
  // H04: wyróżniki (public/data/highlights/<WW>.json) z krótkimi nazwami; indeks faktów głównych do „Podobne pod względem…”.
  const { withShortNames } = await vite.ssrLoadModule('/src/core/data/load-highlights.ts');
  const { buildMainIndex } = await vite.ssrLoadModule('/src/core/seo/highlight-page.ts');
  const highlightFiles = (await readdir(path.join(dataDir, 'highlights')).catch(() => [])).filter((f) => /^\d{2}\.json$/.test(f));
  const { withCardNames } = await vite.ssrLoadModule('/src/core/highlights/names.ts');
  const clearNames = await readJson(path.join(root, 'config/indicator-names.json'));
  const highlightShards = new Map();
  for (const f of highlightFiles) highlightShards.set(f.slice(0, 2), withCardNames(withShortNames(await readJson(path.join(dataDir, 'highlights', f))), clearNames));
  const mainIndex = buildMainIndex([...highlightShards.values()]);
  const unitNames = new Map(units.map((u) => [u.teryt, u.name]));
  const usedTitles = new Set();

  // D24: mediany kraju do tabeli „Dane GUS” i linki do rankingu od razu z tym miejscem.
  const { typicalValues } = await vite.ssrLoadModule('/src/core/seo/unit-rows.ts');
  const { finderFile, withPlace } = await vite.ssrLoadModule('/src/core/seo/place-finder.ts');
  ctx.typical = typicalValues(values, units, indicators);
  const finderPaths = new Set(rankingPages.filter((p) => p.finder).map((p) => p.path));
  const rankingFor = (teryt) => (id, level) => {
    const p = rankingOf(id, level);
    return p && finderPaths.has(p) ? withPlace(p, teryt) : p;
  };

  const lastPopulation = (teryt) => values.population.values[teryt]?.at(-1) ?? null;
  const profileFiles = (await readdir(path.join(dataDir, 'profiles'))).filter((f) => /^\d{2}\.json$/.test(f)).sort();
  for (const file of profileFiles) {
    const profile = await readJson(path.join(dataDir, 'profiles', file));
    const woj = file.slice(0, 2);
    // W26-F03: fakty, sąsiedzi i bliźniak z pliku robota faktów (brak pliku = strony bez faktów).
    const facts = await readJson(path.join(dataDir, 'facts', `${woj}.json`)).catch(() => undefined);
    // Każdy adres raz: gmina miasta na prawach powiatu ma adres powiatu (terytByPath daje TERYT powiatu).
    for (const [urlPath, teryt] of paths.terytByPath) {
      if (teryt.slice(0, 2) !== woj) continue;
      const unit = byTeryt.get(teryt);
      const shard = highlightShards.get(woj);
      const highlights = shard ? { shard, names: unitNames, index: mainIndex, rankingPath: rankingFor(teryt), usedTitles } : undefined;
      const page = buildUnitPage(unit, profile, { ...ctx, facts, highlights });
      const size = { population: lastPopulation(teryt), highlights: page.highlights?.cards.length ?? 0 };
      const indexable = isIndexed({ level: unit.level, indexable: page.indexable, ...size }, config);
      const html = renderUnitPage(
        {
          ...page,
          indexable,
          level: unit.level,
          centroid: unit.centroid ?? null,
          localities: unit.level === 'gmi' ? localityNames(teryt) : undefined,
        },
        { css },
        // W40-S04: nazwa wskaźnika w tabeli → ranking na poziomie strony (tylko istniejące strony rankingów).
        rankingFor(teryt),
      );
      const bytes = Buffer.byteLength(html, 'utf8');
      if (unit.level === 'gmi' && bytes > maxGmina.bytes) maxGmina = { bytes, path: urlPath };
      if (unit.level === 'gmi' && bytes > MAX_GMINA_BYTES) {
        throw new Error(`Strona ${urlPath} ma ${bytes} B (limit ${MAX_GMINA_BYTES} B).`);
      }
      const dir = path.join(dist, urlPath);
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, 'index.html'), html);
      const hl = page.highlights ? { level: unit.level, mainFact: page.highlights.mainFact, count: page.highlights.cards.length } : undefined;
      auditList.push(readPage(urlPath, html, page.templates, hl));
      sitemapPages.push({ path: urlPath, level: unit.level, indexable, lastmod: page.lastmod, ...size });
    }
  }

  // S09 (D9): spis miejsc `/miejsca` – 16 województw z powiatami i miastami; link w stopce każdej strony aplikacji.
  // S10 + F04: pod spisem rankingi wskaźników i tematy; /miejsca też przechodzi audyt (linki do nowych stron).
  const discover = await vite.ssrLoadModule('/src/core/seo/discover-site.ts');
  const { topicsSection } = await vite.ssrLoadModule('/src/core/seo/discover-template.ts');
  const { topicsOf } = await vite.ssrLoadModule('/src/core/seo/topics.ts');
  const placesExtra = `${ranking.rankingIndexSection(indicators, 'rankingi', library)}\n${topicsSection(topicsOf(indicators))}`;
  const { renderPlacesPage } = await vite.ssrLoadModule('/src/core/seo/places-page.ts');
  const placesLastmod = sitemapPages.map((p) => p.lastmod).sort().at(-1);
  const placesHtml = renderPlacesPage(placesIndex(units), placesLastmod, { css }, placesExtra);
  await mkdir(path.join(dist, 'miejsca'), { recursive: true });
  await writeFile(path.join(dist, 'miejsca', 'index.html'), placesHtml);
  auditList.push(readPage('/miejsca', placesHtml));
  staticPaths.push(absoluteUrl('/miejsca'));

  const sitemaps = buildSitemaps(sitemapPages, staticPaths, config);

  const rankingMap = await vite.ssrLoadModule('/src/core/seo/ranking-map.ts');
  let maxRanking = { bytes: 0, path: '' };
  let maxFinder = 0;
  const { csvSrc, mapPngSrc } = await vite.ssrLoadModule('/src/core/seo/downloads.ts');
  const downloads = { csv: 0, png: 0, max: 0 };
  const saveDownload = async (kind, target, body) => {
    const size = Buffer.byteLength(body);
    if (size > MAX_DOWNLOAD_BYTES) throw new Error(`Plik ${target} ma ${size} B (limit ${MAX_DOWNLOAD_BYTES} B).`);
    downloads[kind]++;
    downloads.max = Math.max(downloads.max, size);
    await writeFile(path.join(dist, target), body);
  };
  let maxImage = { bytes: 0, count: 0 };
  let maxMap = { bytes: 0, path: '', count: 0 };
  for (const page of rankingPages) {
    const bytes = Buffer.byteLength(page.html, 'utf8');
    if (bytes > maxRanking.bytes) maxRanking = { bytes, path: page.path };
    if (bytes > MAX_RANKING_BYTES) throw new Error(`Strona ${page.path} ma ${bytes} B (limit ${MAX_RANKING_BYTES} B).`);
    await mkdir(path.join(dist, page.path), { recursive: true });
    await writeFile(path.join(dist, page.path, 'index.html'), page.html);
    if (page.mapSvg) {
      const mapBytes = Buffer.byteLength(page.mapSvg, 'utf8');
      if (mapBytes > MAX_MAP_BYTES) throw new Error(`Mapa ${page.path} ma ${mapBytes} B (limit ${MAX_MAP_BYTES} B).`);
      if (mapBytes > maxMap.bytes) maxMap = { ...maxMap, bytes: mapBytes, path: page.path };
      maxMap.count++;
      await writeFile(path.join(dist, rankingMap.rankingMapSrc(page.path)), page.mapSvg);
    }
    if (page.imageSvg) {
      const png = toPng(page.imageSvg);
      if (png.length > maxImage.bytes) maxImage = { ...maxImage, bytes: png.length };
      if (png.length > MAX_IMAGE_BYTES) throw new Error(`Obrazek ${page.path} ma ${png.length} B (limit ${MAX_IMAGE_BYTES} B).`);
      maxImage.count++;
      await writeFile(path.join(dist, rankingImageSrc(page.path)), png);
      await saveDownload('png', mapPngSrc(page.path), toPng(page.mapSvg, 2));
    }
    if (page.csv) await saveDownload('csv', csvSrc(page.path), page.csv);
    if (page.finder) {
      maxFinder = Math.max(maxFinder, Buffer.byteLength(page.finder, 'utf8'));
      await writeFile(path.join(dist, finderFile(page.path)), page.finder);
    }
    auditList.push(readPage(page.path, page.html));
  }
  if (maxFinder > MAX_FINDER_BYTES) throw new Error(`Plik wyszukiwarki miejsca ma ${maxFinder} B (limit ${MAX_FINDER_BYTES} B).`);
  console.log(`Wyszukiwarka miejsc: ${finderPaths.size} plików; największy ${(maxFinder / 1024).toFixed(1)} KB.`);
  console.log(`Do pobrania: ${downloads.csv} tabel CSV, ${downloads.png} map PNG; największy plik ${(downloads.max / 1024).toFixed(1)} KB.`);
  console.log(`Obrazki rankingów: ${maxImage.count} plików PNG; największy ${(maxImage.bytes / 1024).toFixed(1)} KB.`);
  console.log(`Mapy rankingów: ${maxMap.count} plików SVG; największa ${maxMap.path} ${(maxMap.bytes / 1024).toFixed(1)} KB.`);
  const rankingLastmod = rankingPages.map((p) => p.lastmod).sort().at(-1);
  sitemaps[ranking.RANKING_SITEMAP] = ranking.rankingSitemap(rankingPages);
  sitemaps['sitemap.xml'] = ranking.withSitemapEntry(sitemaps['sitemap.xml'], ranking.RANKING_SITEMAP, rankingLastmod);
  console.log(
    `Rankingi: ${rankingPages.length} stron (indeksowane: ${rankingPages.filter((p) => p.indexable).length}); ` +
      `największa ${maxRanking.path} ${(maxRanking.bytes / 1024).toFixed(1)} KB.`,
  );
  // F04: 7 tematów /temat/<grupa>, zestawienia /zestawienie/<slug> (config/lists.json) i spis /zestawienia.
  const factsConfig = await readJson(path.join(root, 'config/facts.json'));
  const factFiles = (await readdir(path.join(dataDir, 'facts'))).filter((f) => /^\d{2}\.json$/.test(f)).sort();
  const shards = await Promise.all(factFiles.map((f) => readJson(path.join(dataDir, 'facts', f))));
  const discoverCtx = {
    units, paths, headings: rankingCtx.headings, indicators, explanations: explanations.items, values,
    lists: await readJson(path.join(root, 'config/lists.json')),
    relativeChangeUnits: factsConfig.relativeChangeUnits, boundaryJump: factsConfig.thresholds.boundaryJump,
  };
  const discoverPages = discover.buildDiscoverSite(discoverCtx, discover.factsFromShards(shards), { css, entry });
  for (const page of discoverPages) {
    await mkdir(path.join(dist, page.path), { recursive: true });
    await writeFile(path.join(dist, page.path, 'index.html'), page.html);
    auditList.push(readPage(page.path, page.html));
  }
  sitemaps[discover.DISCOVER_SITEMAP] = ranking.rankingSitemap(discoverPages);
  const discoverLastmod = discoverPages.map((p) => p.lastmod).sort().at(-1);
  sitemaps['sitemap.xml'] = ranking.withSitemapEntry(sitemaps['sitemap.xml'], discover.DISCOVER_SITEMAP, discoverLastmod);
  console.log(`Tematy i zestawienia: ${discoverPages.length} stron (indeksowane: ${discoverPages.filter((p) => p.indexable).length}).`);
  // W26-F05: „Nowe dane GUS” – pozycje z public/data/news.json (dopisuje je robot razem z danymi, D22).
  const newsItems = (await readJson(path.join(dataDir, 'news.json')).catch(() => ({ items: [] }))).items ?? [];
  const newsSite = await vite.ssrLoadModule('/src/core/facts/news-page.ts');
  // W30-D10: kalendarium (public/data/calendar.json) tylko do statycznej strony /nowe-dane; brak pliku = puste sekcje.
  const calendarPublic = await vite.ssrLoadModule('/src/core/facts/calendar-public.ts');
  const calendar = calendarPublic.parsePublicCalendar(await readJson(path.join(dataDir, 'calendar.json')).catch(() => null));
  const news = newsSite.buildNewsSite(newsItems, { ...discoverCtx, gminaMinPopulation: discoverCtx.lists.gminaMinPopulation,
    boundaryJump: factsConfig.news?.boundaryJump ?? discoverCtx.boundaryJump, recordMinYears: factsConfig.thresholds.recordMinYears, rows: factsConfig.news?.rows }, { css }, calendar);
  for (const page of news.pages) {
    await mkdir(path.join(dist, page.path), { recursive: true });
    await writeFile(path.join(dist, page.path, 'index.html'), page.html);
    auditList.push(readPage(page.path, page.html));
  }
  if (news.pages.length) {
    sitemaps[newsSite.NEWS_SITEMAP] = ranking.rankingSitemap(news.pages);
    sitemaps['sitemap.xml'] = ranking.withSitemapEntry(sitemaps['sitemap.xml'], newsSite.NEWS_SITEMAP, news.pages.map((p) => p.lastmod).sort().at(-1));
  }
  for (const e of news.skipped) console.warn(`Nowe dane: brak danych do strony ${e.id} ${e.year} – pominięta.`);
  console.log(`Nowe dane GUS: ${news.pages.length} stron.`);
  for (const [name, xml] of Object.entries(sitemaps)) await writeFile(path.join(dist, name), xml);

  // Strażnik jakości (S08): błąd przerywa budowę, ostrzeżenia trafiają do podsumowania.
  const sitemapUrls = Object.entries(sitemaps)
    .filter(([name]) => name !== 'sitemap.xml')
    .flatMap(([, xml]) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  const { errors, warnings, counts } = summarize(auditPages(auditList, sitemapUrls, { knownPaths: staticPaths }));
  console.log(`Audyt SEO: ${errors.length} błędów, ${warnings.length} ostrzeżeń${counts ? ` (${counts})` : ''}.`);
  for (const w of warnings.filter((x) => x.code === 'template-share')) console.log(`  [${w.code}] ${w.message}`);
  if (errors.length > 0) {
    for (const e of errors.slice(0, 200)) console.error(`  [${e.code}] ${e.path}: ${e.message}`);
    if (errors.length > 200) console.error(`  … i ${errors.length - 200} kolejnych.`);
    throw new Error(`Audyt SEO: ${errors.length} błędów – strony nie przechodzą (docs/SEO.md §5).`);
  }

  const indexed = sitemapPages.filter((p) => p.indexable).length;
  const seconds = ((performance.now() - started) / 1000).toFixed(1);
  console.log(
    `Strony miejsc: ${sitemapPages.length} (indeksowane: ${indexed}, nieindeksowane: ${sitemapPages.length - indexed}); ` +
      `największa gmina ${maxGmina.path} ${(maxGmina.bytes / 1024).toFixed(1)} KB; ` +
      `mapa strony: ${Object.keys(sitemaps).join(', ')}; czas ${seconds} s.`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await vite.close();
}
