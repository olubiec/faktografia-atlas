#!/usr/bin/env node
// Kontrola nazw wskaźników z biblioteki GUS (docs/CIEKAWOSTKI.md §C10): node scripts/data/library-names.mjs <available.json> [--all]
// Wypisuje wskaźniki bez zrozumiałej nazwy; z --all całą listę „id | nazwa | nazwa z GUS”. Bez sieci.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [file, flag] = process.argv.slice(2);
if (!file) throw new Error('Podaj ścieżkę do available.json');
const vite = await createServer({
  root, configFile: false, logLevel: 'error', appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  resolve: { alias: { '@': path.join(root, 'src') } },
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { variables } = JSON.parse(await readFile(file, 'utf8'));
  const names = JSON.parse(await readFile(path.join(root, 'config/indicator-names.json'), 'utf8'));
  const { nameIssues, renderNameIssues } = await vite.ssrLoadModule('/src/core/catalog/name-report.ts');
  if (flag === '--all') {
    const { clearName } = await vite.ssrLoadModule('/src/core/catalog/clear-name.ts');
    const { isPopular } = await vite.ssrLoadModule('/src/core/catalog/curation.ts');
    for (const v of variables) if (isPopular(v)) console.log(`${v.id} | ${clearName(v, names)} | ${v.n} [${v.u}]`);
  } else {
    console.log(renderNameIssues(nameIssues(variables, names)));
  }
} finally {
  await vite.close();
}
