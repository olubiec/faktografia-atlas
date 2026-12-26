// Tabela rankingu: klasy na <table> (warianty [&_td]), żeby 200–400 wierszy mieściło się w budżecie wagi strony,
// i filtr nad rankingiem powiatów (docs/SEO.md D21). Filtr włącza public/ranking-filter.js; bez JavaScriptu jest ukryty,
// a pełna tabela zostaje w HTML (dla ludzi i dla Google).
import { escapeAttr as attr, escapeHtml as text } from './html';
import { H2, SECTION } from './page-template';
import { LEVELS, type RankingPage, type RankingRow } from './ranking-page';

export const TABLE =
  'w-full border-collapse text-sm [&_td]:border-b [&_td]:border-linia [&_td]:px-3 [&_td]:py-1 [&_td]:align-middle ' +
  '[&_th]:border-b [&_th]:border-tusz [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-bold ' +
  '[&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4 ' +
  '[&_td:first-child]:font-mono [&_td:first-child]:tabular-nums [&_td:last-child]:font-mono [&_td:last-child]:tabular-nums [&_td:last-child]:whitespace-nowrap ' +
  'max-sm:[&_td]:px-1.5 max-sm:[&_th]:px-1.5 [&_small]:block [&_small]:text-xs [&_small]:text-olowek';

export const FILTER_SCRIPT = '/ranking-filter.js';

/** Województwa do listy wyboru: [TERYT, nazwa]. */
export type FilterOptions = readonly (readonly [string, string])[];

const FIELD = 'mt-1 block min-h-[44px] w-full border border-tusz bg-arkusz px-3 text-base text-tusz focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tusz';

export function filterForm(options: FilterOptions, column: string): string {
  return `<form id="filtr" hidden class="mt-3 max-w-prose"><div class="flex flex-col gap-3 sm:flex-row">
<label class="block flex-1 text-sm font-bold">Województwo<select name="woj" class="${FIELD}"><option value="">Cała Polska</option>${options
    .map(([code, name]) => `<option value="${attr(code)}">${text(name)}</option>`)
    .join('')}</select></label>
<label class="block flex-1 text-sm font-bold">${text(column)}<input name="nazwa" type="search" autocomplete="off" placeholder="Wpisz nazwę" class="${FIELD}"></label></div>
<p role="status" class="mt-2 text-sm text-olowek"></p></form>
<script defer src="${FILTER_SCRIPT}"></script>`;
}

/** Zmiana stoi pod wartością, żeby tabela mieściła się na telefonie. */
const tr = (r: RankingRow, code?: string) =>
  `<tr${code ? ` data-w="${attr(code)}"` : ''}><td>${r.rank}</td><td>${r.path ? `<a href="${attr(r.path)}">${text(r.name)}</a>` : text(r.name)}</td><td>${text(r.value)}${r.change ? `<small>${text(r.change)}</small>` : ''}</td></tr>`;

/** Sekcja „Tabela”; `options` (tylko ranking powiatów) dodaje filtr po województwie i nazwie. */
export function rankingTable(page: RankingPage, options: FilterOptions = []): string {
  if (page.top.length === 0) return '';
  const withFilter = options.length > 0 && page.spec.level === 'pow';
  const row = (r: RankingRow) => tr(r, withFilter ? r.woj : undefined);
  const gap = page.bottom.length
    ? `<tr><td colspan="3" class="text-olowek">… pominięto ${page.total - page.top.length - page.bottom.length} pozycji …</td></tr>`
    : '';
  return `<section aria-labelledby="tabela" class="${SECTION}"><h2 id="tabela" class="${H2}">Tabela</h2>
${withFilter ? `${filterForm(options, LEVELS[page.spec.level].column)}\n` : ''}<div class="mt-3 overflow-x-auto"><table class="${TABLE}">
<caption class="pb-2 text-left text-olowek">${text(page.h1)}</caption>
<thead><tr><th scope="col">Miejsce</th><th scope="col">${LEVELS[page.spec.level].column}</th><th scope="col">Wartość${page.changeHeader ? `<small>${text(page.changeHeader)}</small>` : ''}</th></tr></thead>
<tbody>
${page.top.map(row).join('\n')}${gap}
${page.bottom.map(row).join('\n')}
</tbody></table></div></section>`;
}
