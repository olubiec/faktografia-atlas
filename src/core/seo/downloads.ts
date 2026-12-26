// Dane do pobrania i osadzenia (docs/SEO.md D16, D25): tabela CSV, mapa PNG/SVG, gotowy podpis i kod na stronę.
// Dla dziennikarzy, szkół i samorządów. Czyste funkcje; pliki zapisuje scripts/seo/build-pages.mjs.
import type { IndicatorValues } from '../profile/profile';
import { rankUnits } from '../ranking/ranking';
import { shareFileName, toCsv } from '../share/csv';
import type { Unit } from '../units/types';
import { escapeAttr as attr, escapeHtml as text } from './html';
import { a, H2, LINK, SECTION } from './page-template';
import { MAP_WIDTH, rankingMapSrc } from './ranking-map';
import { LEVELS, type RankingContext, type RankingPage } from './ranking-page';
import { absoluteUrl } from './site';
import type { SlugUnit } from './slug';

/** Strona ze wszystkimi mapami (maps-page.ts). */
export const MAPS_PATH = '/mapy-do-pobrania';
/** Pierwszy rok w tabeli do pobrania – ten sam co „zmiana od 2015 r.” na stronie. */
const FIRST_YEAR = 2015;
const CSV_SOURCE = 'GUS, Bank Danych Lokalnych, opracowanie faktografia.eu (CC BY 4.0)';

const file = (pagePath: string, name: string) => `${pagePath.replace(/\/$/, '')}/${name}`;
export const csvSrc = (pagePath: string) => file(pagePath, 'dane.csv');
export const mapPngSrc = (pagePath: string) => file(pagePath, 'mapa.png');

/** Pełna tabela rankingu (także gminy ucięte na stronie): miejsce, nazwa i wartości rok po roku od 2015. */
export function rankingCsv(page: Pick<RankingPage, 'spec' | 'year' | 'indicatorName' | 'unit'>, values: IndicatorValues, ctx: Pick<RankingContext, 'units' | 'headings'>, higherIsBetter: boolean | null): string {
  if (page.year === null) return '';
  const { level, voivodeship } = page.spec;
  const byTeryt = new Map(ctx.units.map((u) => [u.teryt, u]));
  const scope = ctx.units.filter((u) => u.level === level && (!voivodeship || u.teryt.startsWith(voivodeship)));
  const ranked = rankUnits({ values, units: scope as unknown as Unit[], level, year: page.year, parentTeryt: voivodeship ?? undefined, higherIsBetter });
  const years = values.years.map((y, i) => [y, i] as const).filter(([y]) => y >= FIRST_YEAR && y <= page.year!);
  const area = level !== 'woj';
  const header = [`Miejsce (${page.year})`, 'TERYT', LEVELS[level].column, ...(area ? ['Województwo'] : []), ...years.map(([y]) => String(y)), 'Wskaźnik', 'Jednostka', 'Źródło'];
  const rows = ranked.map((r) => [
    r.rank, r.teryt, ctx.headings.get(r.teryt) ?? r.name, ...(area ? [byTeryt.get(r.teryt.slice(0, 2))?.name ?? null] : []),
    ...years.map(([, i]) => values.values[r.teryt]?.[i] ?? null), page.indicatorName, page.unit, CSV_SOURCE,
  ]);
  return toCsv(header, rows);
}

/** Tabela miesięczna (bezrobocie): te same kolumny, zamiast lat miesiące. */
export function monthlyCsv(rows: readonly { teryt: string; rank: number; name: string }[], data: { unit: string; periods: string[]; values: Record<string, (number | null)[]> }, units: readonly SlugUnit[], level: 'woj' | 'pow'): string {
  const area = level === 'pow';
  const names = new Map(units.filter((u) => u.level === 'woj').map((u) => [u.teryt, u.name]));
  return toCsv(
    [`Miejsce (${data.periods.at(-1)})`, 'TERYT', LEVELS[level].column, ...(area ? ['Województwo'] : []), ...data.periods, 'Wskaźnik', 'Jednostka', 'Źródło'],
    rows.map((r) => [r.rank, r.teryt, r.name, ...(area ? [names.get(r.teryt.slice(0, 2)) ?? null] : []), ...data.periods.map((_, i) => data.values[r.teryt]?.[i] ?? null), 'Stopa bezrobocia rejestrowanego', data.unit, CSV_SOURCE]),
  );
}

export interface DownloadFiles {
  path: string;
  title: string;
  /** Rok albo miesiąc danych, słownie („2025”, „listopad 2026”). */
  period: string;
  /** Pliki mapy: `png` dopiero, gdy generator umie go zrobić. */
  map: 'png' | 'svg' | null;
  alt?: string;
}

const download = (href: string, name: string, label: string) => `<a href="${attr(href)}" download="${attr(name)}" class="${LINK}">${text(label)}</a>`;

/** Linki do plików jednej strony; ta sama lista na stronie rankingu i w spisie map. */
export function downloadLinks(x: Pick<DownloadFiles, 'path' | 'title' | 'map'>): string {
  const name = (ext: string) => shareFileName('faktografia', [x.title], ext);
  return [
    ...(x.map === 'png' ? [download(mapPngSrc(x.path), name('png'), 'Mapa (PNG)')] : []),
    ...(x.map ? [download(rankingMapSrc(x.path), name('svg'), 'Mapa do druku (SVG)')] : []),
    download(csvSrc(x.path), name('csv'), 'Tabela (CSV, do Excela)'),
  ].map((l) => `<li>${l}</li>`).join('');
}

/** Kod na cudzą stronę: obrazek z linkiem do rankingu; po nowych danych GUS obrazek zmienia się sam. */
export const embedCode = (x: DownloadFiles) =>
  `<a href="${attr(absoluteUrl(x.path))}"><img src="${attr(absoluteUrl(x.map === 'png' ? mapPngSrc(x.path) : rankingMapSrc(x.path)))}" alt="${attr(x.alt ?? x.title)}" width="${MAP_WIDTH}" loading="lazy"></a>`;

const caption = (x: DownloadFiles) => `Źródło: GUS, Bank Danych Lokalnych (${x.period}). Opracowanie: faktografia.eu, CC BY 4.0.`;
const CODE = 'mt-2 block max-w-prose select-all border border-linia bg-arkusz p-3 text-xs break-words';

/** Sekcja „Pobierz dane” na stronie rankingu i bezrobocia miesięcznego. */
export function downloadsSection(x: DownloadFiles): string {
  return `<section id="pobierz" aria-labelledby="pobierz-h" class="${SECTION}"><h2 id="pobierz-h" class="${H2}">${x.map ? 'Pobierz mapę i tabelę' : 'Pobierz tabelę'}</h2>
<p class="mt-3 max-w-prose">Możesz ich użyć bezpłatnie w artykule, na lekcji i w prezentacji. Podaj tylko źródło.</p>
<ul class="mt-3 flex flex-wrap gap-x-6">${downloadLinks(x)}</ul>
<p class="mt-3 text-sm text-olowek">Gotowy podpis</p>
<code class="${CODE}">${text(caption(x))}</code>
${x.map ? `<p class="mt-4 text-sm text-olowek">Kod mapy na Twoją stronę. Po nowych danych GUS mapa zmieni się sama.</p>
<code class="${CODE}">${text(embedCode(x))}</code>
<p class="mt-3">${a(MAPS_PATH, 'Wszystkie mapy do pobrania')}</p>` : ''}</section>`;
}
