// Codzienny alarm o skoku albo spadku wyświetleń w Google (docs/SEO.md §9.1). Logika: src/core/seo/gsc-spike.ts.
// Użycie: node scripts/seo/gsc-spike.mjs [--dry-run]   (--dry-run wypisuje zgłoszenie zamiast je zakładać)
// Brak sekretu → komunikat i kod 0. Błąd sieci → ::warning::, kod 0.
import path from 'node:path';
import { parseArgs } from 'node:util';
import { accessToken, loadAccount, searchAnalytics } from './gsc-client.mjs';
import { createIssue, issueTitles } from './issues.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const { values: args } = parseArgs({ options: { 'dry-run': { type: 'boolean', default: false } } });
const account = loadAccount('alarm o skokach pominięty');
const day = (ago) => new Date(Date.now() - ago * 86_400_000).toISOString().slice(0, 10);

const { createServer } = await import('vite');
const vite = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true } });
try {
  const core = await vite.ssrLoadModule('/src/core/seo/gsc-spike.ts');
  const token = await accessToken(account);
  const rows = (await searchAnalytics(token, { start: day(21), end: day(0) }, ['date'])).rows ?? [];
  const dates = rows.map((r) => r.keys[0]).sort();
  const titles = args['dry-run'] ? [] : await issueTitles(core.SPIKE_LABEL);
  // Google bywa, że domyka kilka dni naraz, więc sprawdzamy trzy ostatnie, od najnowszego.
  const spike = dates.slice(-3).reverse().map((d) => core.findSpike(rows.filter((r) => r.keys[0] <= d))).find((s) => s && !core.alreadyReported(s, titles));
  if (!spike) console.log(`Bez nowych skoków i spadków (dane do ${dates.at(-1) ?? 'brak'}).`);
  else {
    const one = { start: spike.date, end: spike.date };
    const [now, before] = await Promise.all([searchAnalytics(token, one, ['query', 'page']), searchAnalytics(token, { start: spike.from, end: spike.to }, ['query', 'page'])]);
    const ai = await searchAnalytics(token, one, [], { type: 'web', scope: 'generativeAi' }).then((r) => r.rows?.[0]?.impressions ?? 0).catch(() => null);
    const body = core.renderSpike(spike, core.spikeCauses(spike, now.rows ?? [], before.rows ?? []), ai);
    const title = core.spikeTitle(spike);
    console.log(args['dry-run'] ? `# ${title}\n\n${body}` : `Zgłoszenie: ${await createIssue({ title, body, label: core.SPIKE_LABEL, description: 'Skok lub spadek wyświetleń w Google' })}`);
  }
} catch (err) {
  console.log(`::warning::Alarm o skokach: ${err.message}`);
} finally {
  await vite.close();
}
