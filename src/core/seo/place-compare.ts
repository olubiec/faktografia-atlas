// Porównanie gmin w powiecie i powiatów w województwie na stronie miejsca (docs/SEO.md D24):
// mieszkańcy i dwie rzeczy, o które ludzie pytają. Liczby z tego samego pliku profilu co reszta strony.
import { escapeAttr as attr, escapeHtml as text } from './html';
import { plNumber, showValue } from './sentences';
import type { SlugUnit } from './slug';
import type { PageLink, PageProfile } from './unit-page';

const COLUMNS = {
  gmi: [
    { id: 'population', unit: 'osoba', head: 'Mieszkańcy' },
    { id: 'income-per-capita', unit: 'zł', head: 'Dochody na osobę' },
    { id: 'dwellings-per-1000', unit: 'na 1000', head: 'Nowe miesz\u00adkania' },
  ],
  pow: [
    { id: 'population', unit: 'osoba', head: 'Mieszkańcy' },
    { id: 'avg-wage', unit: 'zł', head: 'Średnia pensja' },
    { id: 'unemployment-rate', unit: '%', head: 'Bezrobocie' },
  ],
} as const;

export interface CompareTable { level: 'gmi' | 'pow'; heads: string[]; year: number | null; rows: { link: PageLink; values: string[] }[] }

/** Tabela od największej liczby mieszkańców; null, gdy jednostek z danymi jest mniej niż 2. */
export function compareTable(level: SlugUnit['level'], children: readonly PageLink[], profile: PageProfile): CompareTable | null {
  if (level === 'gmi') return null;
  const own = level === 'woj' ? 'pow' : 'gmi';
  const columns = COLUMNS[own];
  const item = (t: string, id: string) => {
    const i = profile.units[t]?.find((x) => x.indicatorId === id);
    return i && !i.fromParent && i.value !== null ? i : undefined;
  };
  const rows = children.map((link) => ({ link, items: columns.map((c) => item(link.teryt, c.id)) }));
  if (rows.filter((r) => r.items[0]).length < 2) return null;
  rows.sort((a, b) => (b.items[0]?.value ?? 0) - (a.items[0]?.value ?? 0));
  const bare = (v: number, unit: string) => (unit === 'zł' || unit === '%' ? showValue(v, unit) : plNumber(v, unit === 'osoba' ? 0 : 1));
  return {
    level: own,
    heads: columns.map((c) => c.head),
    year: Math.max(...rows.flatMap((r) => r.items.flatMap((i) => i?.year ?? []))),
    rows: rows.map((r) => ({ link: r.link, values: r.items.map((i, k) => (i ? bare(i.value!, columns[k]!.unit) : '–')) })),
  };
}

/** W kolumnie „Gmina” bez powtarzania słowa: „Goleniów”, „Maszewo (miejsko-wiejska)”. */
const shortName = (name: string) => name.replace(/^Gmina (miejska|wiejska|miejsko-wiejska) (.+)$/u, '$2 ($1)').replace(/^Gmina /u, '');

const TABLE =
  'w-full border-collapse text-sm [&_td]:border-b [&_td]:border-linia [&_td]:py-1 [&_td]:pr-2 [&_td]:align-middle [&_th]:border-b [&_th]:border-tusz [&_th]:py-2 [&_th]:pr-2 [&_th]:text-left [&_th]:align-bottom [&_th]:font-bold ' +
  '[&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4 ' +
  '[&_td+td]:font-mono max-sm:[&_td+td]:text-xs [&_td+td]:tabular-nums [&_td+td]:whitespace-nowrap';

/** Sekcja „Gminy obok siebie” / „Powiaty i miasta obok siebie”; zastępuje samą listę linków. */
export function compareSection(t: CompareTable): string {
  const title = t.level === 'gmi' ? 'Gminy obok siebie' : 'Powiaty i miasta obok siebie';
  const name = (l: PageLink) => (l.path ? `<a href="${attr(l.path)}">${text(shortName(l.name))}</a>` : text(shortName(l.name)));
  return `<section aria-labelledby="podrzedne" class="mt-12 md:mt-16"><h2 id="podrzedne" class="text-xl font-bold text-tusz">${title}</h2>
<div class="mt-3 overflow-x-auto"><table class="${TABLE}"><caption class="pb-2 text-left text-olowek">Od największej liczby mieszkańców. ${t.level === 'gmi' ? 'Dochody budżetu gminy na mieszkańca, mieszkania oddane na 1000 mieszkańców.' : 'Pensja brutto.'} Dane GUS${t.year ? `, ${t.year}` : ''}.</caption>
<thead><tr><th scope="col">${t.level === 'gmi' ? 'Gmina' : 'Powiat lub miasto'}</th>${t.heads.map((h) => `<th scope="col">${text(h)}</th>`).join('')}</tr></thead>
<tbody>${t.rows.map((r) => `<tr><td>${name(r.link)}</td>${r.values.map((v) => `<td>${text(v)}</td>`).join('')}</tr>`).join('\n')}</tbody></table></div></section>`;
}
