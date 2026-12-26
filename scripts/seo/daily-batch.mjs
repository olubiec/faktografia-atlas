// Codzienna porcja do 10 adresów (S18/S18b, docs/SEO.md §9.3): wylicza adresy dnia, zapisuje treść zgłoszenia
// i wysyła te same adresy do IndexNow (Bing). Google dostaje je z listy do odhaczenia w zgłoszeniu.
//
// Użycie: node scripts/seo/daily-batch.mjs --out-dir <katalog> [--date RRRR-MM-DD] [--done <plik>] [--dry-run]
// Wynik w katalogu: batch.txt (adresy), issue.md (treść), title.txt (tytuł). Odhaczone adresy (lista dnia i sekcja „Zrobione”): ze zgłoszeń z etykietą
// seo-dzien (gh issue list; stałe zgłoszenie i ewentualne starsze duplikaty), chyba że podano --done. Błąd IndexNow lub sieci → ::warning::, kod 0 (nigdy czerwony przebieg).
// Gorące tematy (W40-S05): public/data/calendar.json, config/facts.json (calendarPeaks, trendBoost) i config/indicators.json
// z repo; do 5 miejsc dla rankingów i stron „Nowe dane” tych tematów. Brak pliku lub błąd → ::warning::, lista bez gorących.
import { execFile } from 'node:child_process';
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, promisify } from 'node:util';
import { accessToken, inspectAll, optionalAccount } from './gsc-client.mjs';
import { fetchSitemap, findKey, keyIsLive, submit } from './indexnow.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const run = promisify(execFile);
const warn = (msg) => console.log(`::warning::SEO lista dnia: ${msg}`);

/** Treści wszystkich zgłoszeń seo-dzien (otwartych i zamkniętych). Brak gh lub błąd → pusta lista + ostrzeżenie. */
async function issueBodies(label) {
  try {
    const { stdout } = await run('gh', ['issue', 'list', '--label', label, '--state', 'all', '--limit', '1000', '--json', 'body']);
    return JSON.parse(stdout).map((i) => i.body ?? '');
  } catch (err) {
    warn(`nie udało się odczytać dotychczasowych zgłoszeń (${err.message}); lista bez odhaczeń.`);
    return [];
  }
}

// Zadanie w CI ma 15 min; po 8 min lista powstaje z tego, co udało się sprawdzić.
const INSPECT_BUDGET_MS = 8 * 60_000;
// Jedno pytanie trwa ok. 6 s: przy 5 naraz w 8 min mieściło się 380 adresów, przy 20 mieści się ok. 1500 (limit Google: 600 na minutę, 2000 na dobę).
const INSPECT_CONCURRENCY = 20;

/** Stan wszystkich adresów z mapy w Google (D20). Brak sekretu lub błąd → pusta mapa: lista jak dawniej. */
async function googleStates(vite, urls, date) {
  const { indexStates, inspectionOrder } = await vite.ssrLoadModule('/src/core/seo/index-state.ts');
  const account = optionalAccount();
  if (!account || urls.length === 0) {
    warn('stan w Google nieznany (brak sekretu GSC_SERVICE_ACCOUNT albo mapy strony); lista bez sprawdzenia indeksu.');
    return new Map();
  }
  try {
    return indexStates(await inspectAll(await accessToken(account), inspectionOrder(urls, date), { budgetMs: INSPECT_BUDGET_MS, concurrency: INSPECT_CONCURRENCY }));
  } catch (err) {
    warn(`stan w Google nieznany (${err.message}); lista bez sprawdzenia indeksu.`);
    return new Map();
  }
}

const readJson = async (rel) => JSON.parse(await readFile(path.join(root, rel), 'utf8'));

/** Gorące adresy i zdanie „Na czasie” (hot-pages.ts). Każdy błąd → brak gorących + ostrzeżenie. */
async function hotPages(vite, urls, date) {
  try {
    const hp = await vite.ssrLoadModule('/src/core/seo/hot-pages.ts');
    const { parsePublicCalendar } = await vite.ssrLoadModule('/src/core/facts/calendar-public.ts');
    const { matchPublication } = await import('../data/premieres.mjs');
    const indicators = await readJson('config/indicators.json');
    const facts = await readJson('config/facts.json');
    const calendar = parsePublicCalendar(await readJson('public/data/calendar.json'));
    const topics = hp.hotTopics({
      now: new Date(`${date}T12:00:00Z`),
      calendar,
      peaks: facts.calendarPeaks ?? [],
      trendBoost: facts.trendBoost ?? {},
      indicators,
      matchPlanned: (p) => matchPublication(p, { indicators })?.main ?? [],
    });
    return { hp, topics, indicators, hot: hp.hotUrls(topics, urls, indicators) };
  } catch (err) {
    warn(`gorące tematy niedostępne (${err.message}); lista bez gorących adresów.`);
    return null;
  }
}

/** Wysyła porcję do IndexNow; każdy błąd to ostrzeżenie. */
async function sendIndexNow(urls, siteUrl) {
  if (urls.length === 0) return 'brak adresów';
  try {
    const key = await findKey();
    if (!(await keyIsLive(siteUrl, key, globalThis.fetch))) return 'plik klucza niedostępny';
    const code = await submit(urls, { key, host: new URL(siteUrl).host, siteUrl, fetch: globalThis.fetch });
    return `HTTP ${code}`;
  } catch (err) {
    warn(`IndexNow: ${err.message}`);
    return 'błąd';
  }
}

async function main() {
  const { values: args } = parseArgs({
    options: {
      'out-dir': { type: 'string' },
      date: { type: 'string' },
      done: { type: 'string' },
      'dry-run': { type: 'boolean', default: false },
    },
  });
  if (!args['out-dir']) throw new Error('brak --out-dir');
  const date = args.date ?? new Date().toISOString().slice(0, 10);
  const { createServer } = await import('vite');
  const vite = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true } });
  try {
    const sm = await vite.ssrLoadModule('/src/core/seo/sitemap-diff.ts');
    const db = await vite.ssrLoadModule('/src/core/seo/daily-batch.ts');
    const { SITE_URL } = await vite.ssrLoadModule('/src/core/seo/site.ts');

    let lastmod = new Map();
    try {
      lastmod = sm.parseSitemap(await fetchSitemap(SITE_URL, sm.sitemapLocs));
    } catch (err) {
      warn(`nie udało się pobrać mapy strony (${err.message}); lista dnia pusta.`);
    }
    const urls = [...lastmod.keys()];
    const bodies = args.done ? [await readFile(args.done, 'utf8')] : await issueBodies(db.DAILY_LABEL);
    const done = bodies.flatMap((b) => db.parseCheckedUrls(b));
    const doneDates = db.parseDoneDates(bodies, date);
    const hot = await hotPages(vite, urls, date);
    const states = args['dry-run'] ? new Map() : await googleStates(vite, urls, date);
    const { indexNote, gminyNote, withoutGminy } = await vite.ssrLoadModule('/src/core/seo/index-state.ts');
    const batch = db.pickDailyBatch({ urls, done, date, hot: hot?.hot ?? [], doneDates, lastmod, states });
    const today = new Set(hot ? batch.map((u) => hot.hp.indicatorOfUrl(u, hot.indicators)).filter(Boolean) : []);
    const hotNote = hot ? hot.hp.hotNote(hot.topics, hot.indicators, today) : '';
    const note = [indexNote(states, withoutGminy(urls), done), gminyNote(states, urls), hotNote].filter(Boolean).join('\n\n');

    const out = args['out-dir'];
    await mkdir(out, { recursive: true });
    await writeFile(path.join(out, 'batch.txt'), batch.join('\n') + (batch.length ? '\n' : ''));
    const doneAll = [...new Set(done)];
    await writeFile(path.join(out, 'issue.md'), db.renderIssueBody(batch, date, doneAll, process.env.CALENDAR_URL || undefined, { doneDates, note }));
    await writeFile(path.join(out, 'title.txt'), db.issueTitleUpdated(date));

    const bing = args['dry-run'] ? 'dry-run' : await sendIndexNow(batch, SITE_URL);
    const line = `Lista dnia ${date}: ${batch.length} adresów (w mapie ${urls.length}, sprawdzonych w Google ${states.size}, odhaczonych ${new Set(done).size}, gorących ${hot?.hot.length ?? 0}); IndexNow: ${bing}.`;
    console.log(line);
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, `${line}\n`);
  } finally {
    await vite.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
