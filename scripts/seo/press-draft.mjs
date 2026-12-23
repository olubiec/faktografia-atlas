// Szkic wiadomości do redakcji w dniu nowych danych GUS (docs/SEO.md §6). Zakłada zgłoszenie; NICZEGO nie wysyła.
// Bierze zatwierdzone pozycje z public/data/news.json, gdy ich strona już działa na produkcji. Logika: src/core/seo/press-draft.ts.
// Użycie: node scripts/seo/press-draft.mjs [--dry-run]   (--dry-run wypisuje szkice, bez sieci i bez zgłoszeń)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { createIssue, issueTitles } from './issues.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const { values: args } = parseArgs({ options: { 'dry-run': { type: 'boolean', default: false } } });
const readJson = async (rel) => JSON.parse(await readFile(path.join(root, rel), 'utf8'));
const isLive = async (url) => (await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(30_000) })).ok;

const items = (await readJson('public/data/news.json').catch(() => ({ items: [] }))).items ?? [];
if (items.length === 0) {
  console.log('Brak zatwierdzonych nowych danych GUS – nie ma czego pisać do redakcji.');
  process.exit(0);
}
const { createServer } = await import('vite');
const vite = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true }, resolve: { alias: { '@': path.join(root, 'src') } } });
try {
  const press = await vite.ssrLoadModule('/src/core/seo/press-draft.ts');
  const { newsPath } = await vite.ssrLoadModule('/src/core/facts/news.ts');
  const { rankingPath } = await vite.ssrLoadModule('/src/core/seo/ranking-page.ts');
  const { searchTopic } = await vite.ssrLoadModule('/src/core/seo/ranking-title.ts');
  const { shortIndicatorName } = await vite.ssrLoadModule('/src/core/seo/sentences.ts');
  const { absoluteUrl } = await vite.ssrLoadModule('/src/core/seo/site.ts');
  const indicators = await readJson('config/indicators.json');
  const voivodeships = (await readJson('public/data/units.json')).filter((u) => u.level === 'woj');
  const titles = args['dry-run'] ? [] : await issueTitles(press.PRESS_LABEL);
  for (const entry of items) {
    const ind = indicators.find((i) => i.id === entry.id);
    if (!ind) continue;
    const topic = searchTopic(ind.id) ?? shortIndicatorName(ind.name, ind.unit);
    if (titles.includes(press.pressTitle(topic, entry.year))) continue;
    const newsUrl = absoluteUrl(newsPath(entry));
    const draft = press.pressDraft({ entry, topic, unit: ind.unit, values: await readJson(`public/data/values/${ind.id}.json`), voivodeships, newsUrl, rankingUrl: absoluteUrl(rankingPath(ind, 'pow')) });
    if (!draft) { console.log(`${entry.id} ${entry.year}: brak danych dla 16 województw – bez szkicu.`); continue; }
    if (args['dry-run']) { console.log(`# ${draft.title}\n\n${draft.body}`); continue; }
    if (!(await isLive(newsUrl))) { console.log(`${newsUrl} jeszcze nie działa – szkic powstanie jutro.`); continue; }
    console.log(`Szkic: ${await createIssue({ ...draft, label: press.PRESS_LABEL, description: 'Szkic wiadomości do redakcji (wysyła właściciel)' })}`);
  }
} catch (err) {
  console.log(`::warning::Szkic do redakcji: ${err.message}`);
} finally {
  await vite.close();
}
