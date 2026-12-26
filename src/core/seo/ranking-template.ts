// Statyczne dokumenty HTML rankingów (S10) i ich mapa strony. Ten sam szkielet co strony miejsc (page-template).
import type { Feature } from 'geojson';
import type { IndicatorValues } from '../profile/profile';
import { escapeHtml as text } from './html';
import { datasetLd } from './dataset-ld';
import { csvSrc, downloadsSection, MAPS_PATH, rankingCsv, type DownloadFiles } from './downloads';
import { renderMapsPage, type MapEntry } from './maps-page';
import { a, breadcrumbLd, crumbNav, H2, mapButton, renderDocument, SECTION, type PageAssets } from './page-template';
import { comparableSeries, libraryLevels, type LibraryRanking } from './library-ranking';
import { buildRankingPage, LEVELS, RANKING_ROOT, rankingPath, type RankingContext, type RankingPage, type RankingSpec } from './ranking-page';
import { noteHtml } from './dwelling-rankings';
import { rankingImageSrc, rankingImageSvg } from './ranking-og';
import { areasSection, scaleBlock, trendSection } from './background-html';
import { aboutSection } from './list-extras';
import { finderForm } from './place-finder';
import { rankingExtras, type RankingExtras } from './ranking-extras';
import { insightsFor, insightsSection, type RankingInsight } from './ranking-insights';
import { rankingMapAlt, rankingMapFigure, rankingMapSrc, rankingMapSvg, type RankingMapInput } from './ranking-map';
import { rankingTable, TABLE, type FilterOptions } from './ranking-table';
import { shortIndicatorName, unitHeading } from './sentences';
import { absoluteUrl } from './site';
import type { SlugUnit } from './slug';

export const H1 = 'mt-6 text-3xl md:text-4xl font-extrabold leading-tight break-words';
export { datasetLd, TABLE };

/** Wszystkie rankingi: 3 poziomy na wskaźnik + ranking gmin w każdym województwie; zmienne z biblioteki tylko do `minLevel`, w Polsce. */
export function rankingSpecs(indicators: RankingContext['indicators'], units: readonly SlugUnit[], library: readonly LibraryRanking[] = []): RankingSpec[] {
  const voivodeships = units.filter((u) => u.level === 'woj');
  return [
    ...indicators.flatMap((ind) => [
      ...(['woj', 'pow', 'gmi'] as const).map((level) => ({ indicatorId: ind.id, level, voivodeship: null, path: rankingPath(ind, level) })),
      ...voivodeships.map((v) => ({ indicatorId: ind.id, level: 'gmi' as const, voivodeship: v.teryt, path: rankingPath(ind, 'gmi', v) })),
    ]),
    ...library.flatMap((lib) => libraryLevels(lib).map((level) => ({ indicatorId: lib.id, level, voivodeship: null, path: rankingPath(lib, level) }))),
  ];
}

/** Nagłówki wszystkich jednostek (powtórzone nazwy gmin z rodzajem i powiatem). */
export function rankingHeadings(units: readonly SlugUnit[]): Map<string, string> {
  return new Map(units.map((u) => [u.teryt, unitHeading(u, units)]));
}

/** „Pytania i odpowiedzi” (D12): zwykłe h3 + p, bez znaczników FAQPage. */
const answersSection = (page: RankingPage) =>
  page.answers.length === 0
    ? ''
    : `<section id="pytania" aria-labelledby="pytania-h" class="${SECTION}"><h2 id="pytania-h" class="${H2}">Pytania i odpowiedzi</h2>
${page.answers.map((x) => `<h3 class="mt-6 font-bold">${text(x.q)}</h3><p class="mt-2 max-w-prose">${text(x.a)}</p>`).join('\n')}</section>`;

const linkList = (id: string, title: string, links: RankingPage['related'][number]['links']) =>
  links.length === 0
    ? ''
    : `<section aria-labelledby="${id}" class="${SECTION}"><h2 id="${id}" class="${H2}">${text(title)}</h2>
<ul class="mt-3 flex flex-wrap gap-x-6">${links.map((l) => `<li>${a(l.path, l.name)}</li>`).join('')}</ul></section>`;

/** Statyczna mapa rankingu (obrazek obok strony), gdy strona ma wartości do mapy. */
function mapFigure(page: RankingPage): string {
  if (page.mapValues.length === 0) return '';
  const alt = rankingMapAlt({ title: page.h1, values: page.mapValues, unit: page.unit });
  return rankingMapFigure(rankingMapSrc(page.path), alt, `Mapa: ${page.h1}. Źródło: GUS, Bank Danych Lokalnych.`);
}

type InsightLinks = Pick<RankingContext, 'paths' | 'headings'> & Partial<Pick<RankingContext, 'units'>>;
const filterOptions = (links?: InsightLinks): FilterOptions => (links?.units ?? []).filter((u) => u.level === 'woj').map((u) => [u.teryt, u.name]);

/** Pełny dokument strony rankingu; `insights` (W42-S13) to sekcja „Co ciekawego”. Długa tabela (powiaty, gminy) jest na końcu, 16 województw – zaraz pod mapą. */
export function renderRankingPage(page: RankingPage, assets: PageAssets, insights: readonly RankingInsight[] = [], links?: InsightLinks, extras?: RankingExtras, files?: DownloadFiles): string {
  const [b, level] = [extras?.background, page.spec.level];
  const table = rankingTable(page, filterOptions(links));
  const insightsHtml = links ? insightsSection(insights, links.headings, links.paths) : '';
  const long = level !== 'woj' && table !== '';
  const main = `${crumbNav(page.crumbs)}
<h1 class="${H1}">${text(page.h1)}</h1>
<p class="mt-4 max-w-prose">${page.lead.map(text).join(' ')}</p>
${noteHtml(page.note)}${extras?.finder && level !== 'woj' ? finderForm(level, extras.finder) : ''}
${b ? scaleBlock(b) : ''}
<p class="mt-6 flex flex-wrap gap-x-6 gap-y-3">${mapButton(page.mapHref, 'Zobacz na mapie', 'mt-0')}${long ? a('#tabela', 'Przejdź do tabeli') : ''}${files ? a('#pobierz', files.map ? 'Pobierz mapę i tabelę' : 'Pobierz tabelę') : ''}</p>
${mapFigure(page)}
${long ? '' : `${insightsHtml}\n${table}`}
${aboutSection(page.explanation, 'O wskaźniku')}
${b ? trendSection(b) : ''}
${b ? areasSection(b) : ''}
${long ? insightsHtml : ''}
${answersSection(page)}
${files ? downloadsSection(files) : ''}
${long ? table : ''}
${page.related.map((r) => linkList(r.id, r.title, r.links)).join('\n')}`;
  return renderDocument({ ...page, ld: [datasetLd(page, page.year === null ? null : String(page.year), files && csvSrc(page.path)), breadcrumbLd(page.crumbs)] }, main, assets);
}

type IndexIndicator = RankingContext['indicators'][number];

/** Sekcja „Rankingi”: każdy wskaźnik z linkami do rankingu województw, powiatów i gmin (spis `/ranking`, `/miejsca`). */
export function rankingIndexSection(indicators: readonly IndexIndicator[], headingId = 'rankingi', library: readonly LibraryRanking[] = []): string {
  const all = [...indicators.map((ind) => ({ ind, levels: ['woj', 'pow', 'gmi'] as const })), ...library.map((ind) => ({ ind, levels: libraryLevels(ind) }))];
  const items = all.map(
    ({ ind, levels }) =>
      `<li class="mt-2"><span class="font-bold">${text(shortIndicatorName(ind.name, ind.unit))}</span><span class="flex flex-wrap gap-x-6">${levels
        .map((l) => a(rankingPath(ind, l), LEVELS[l].short))
        .join('')}</span></li>`,
  );
  return `<section aria-labelledby="${headingId}" class="${SECTION}"><h2 id="${headingId}" class="${H2}">Rankingi</h2><ul class="mt-3">${items.join('')}</ul></section>`;
}

/** Spis rankingów `/ranking`. */
export function renderRankingIndex(indicators: readonly IndexIndicator[], lastmod: string, assets: PageAssets, library: readonly LibraryRanking[] = [], maps = false): string {
  const count = indicators.length + library.length;
  const crumbs = [
    { teryt: '', name: 'Faktografia', path: '/' },
    { teryt: '', name: 'Rankingi', path: RANKING_ROOT },
  ];
  const main = `${crumbNav(crumbs)}
<h1 class="${H1}">Rankingi wskaźników GUS</h1>
<p class="mt-4 max-w-prose">Ranking województw, powiatów i gmin dla ${count} wskaźników z Banku Danych Lokalnych GUS: ludność, rynek pracy, budżety gmin, mieszkania, środowisko i kultura.</p>${maps ? `\n<p class="mt-3">${a(MAPS_PATH, 'Mapy Polski do pobrania (PNG i tabele)')}</p>` : ''}
${rankingIndexSection(indicators, 'lista', library)}`;
  const doc = {
    path: RANKING_ROOT,
    title: 'Rankingi województw, powiatów i gmin – dane GUS',
    description: `Rankingi ${count} wskaźników GUS dla województw, powiatów i gmin Polski: miejsca, wartości, mediana i link do mapy. Źródło: Bank Danych Lokalnych.`,
    indexable: true,
    lastmod,
    ld: [breadcrumbLd(crumbs)],
  };
  return renderDocument(doc, main, assets);
}

export interface BuiltRankingPage {
  path: string;
  html: string;
  indexable: boolean;
  lastmod: string;
  /** Poziom rankingu; spis `/ranking` ma null. */
  level: RankingPage['spec']['level'] | null;
  /** Plik SVG mapy do zapisania pod `rankingMapSrc(path)`; brak, gdy strona nie ma mapy. */
  mapSvg?: string;
  /** Rysunek SVG obrazka do udostępnień; generator zamienia go na PNG pod `rankingImageSrc(path)`. */
  imageSvg?: string;
  /** Tabela do pobrania pod `csvSrc(path)` (D25). */
  csv?: string;
  /** Plik wyszukiwarki miejsca (JSON) do zapisania pod `finderFile(path)`: rankingi powiatów i gmin w Polsce. */
  finder?: string;
}

/** Granice jednostek według poziomu (TopoJSON public/geo/admin.topo.json rozpakowany w generatorze). */
export type RankingGeo = Partial<Record<RankingPage['spec']['level'], readonly Feature[]>>;

const teryt = (f: Feature) => String(f.properties?.teryt ?? '');

function mapInput(page: RankingPage, geo: RankingGeo | undefined): RankingMapInput | undefined {
  const all = geo?.[page.spec.level];
  if (!all || page.mapValues.length === 0) return undefined;
  const voiv = page.spec.voivodeship;
  const features = voiv ? all.filter((f) => teryt(f).startsWith(voiv)) : all;
  return { features, values: page.mapValues, title: page.h1, unit: page.unit, year: page.year };
}

/** Wszystkie strony rankingów i spis `/ranking` (generator: scripts/seo/build-pages.mjs). */
export function buildRankingSite(
  values: Readonly<Record<string, IndicatorValues>>,
  ctx: RankingContext,
  assets: PageAssets,
  geo?: RankingGeo,
): BuiltRankingPage[] {
  const pages: BuiltRankingPage[] = [];
  const maps: MapEntry[] = [];
  for (const spec of rankingSpecs(ctx.indicators, ctx.units, ctx.library)) {
    const all = values[spec.indicatorId];
    if (!all) throw new Error(`Brak public/data/values/${spec.indicatorId}.json`);
    const v = comparableSeries(all, ctx.library?.find((l) => l.id === spec.indicatorId));
    const page = buildRankingPage(spec, v, ctx);
    const input = mapInput(page, geo);
    const image = input && ctx.images && page.indexable ? { image: rankingImageSrc(page.path) } : {};
    const { extras, finder } = rankingExtras(page, v, ctx);
    const ind = ctx.indicators.find((i) => i.id === spec.indicatorId) ?? ctx.library!.find((l) => l.id === spec.indicatorId)!;
    const files: DownloadFiles | undefined = page.year === null ? undefined : { path: page.path, title: page.h1, period: String(page.year), map: !input ? null : 'image' in image ? 'png' : 'svg', ...(input ? { alt: rankingMapAlt(input) } : {}) };
    if (files?.map && spec.level !== 'gmi') maps.push({ ...files, name: page.indicatorName, group: (ind as { group?: string }).group ?? null, level: spec.level });
    // Bez pliku mapy strona nie pokazuje obrazka (żadnych linków do nieistniejących plików).
    const html = renderRankingPage(input ? { ...page, ...image } : { ...page, mapValues: [] }, assets, insightsFor(spec, page.year, v, { ...ctx, indicators: [...ctx.indicators, ...(ctx.library ?? [])] }), ctx, extras, files);
    pages.push({ path: page.path, html, indexable: page.indexable, lastmod: page.lastmod, level: spec.level, ...(input ? { mapSvg: rankingMapSvg(input) } : {}), ...(input && 'image' in image ? { imageSvg: rankingImageSvg(input) } : {}), ...(finder ? { finder } : {}), ...(files ? { csv: rankingCsv(page, v, ctx, ind.higherIsBetter) } : {}) });
  }
  const lastmod = pages.map((p) => p.lastmod).sort().at(-1) ?? new Date(0).toISOString();
  if (maps.length) pages.push({ path: MAPS_PATH, html: renderMapsPage(maps, lastmod, assets), indexable: true, lastmod, level: null });
  pages.push({ path: RANKING_ROOT, html: renderRankingIndex(ctx.indicators, lastmod, assets, ctx.library, maps.length > 0), indexable: true, lastmod, level: null });
  return pages;
}

export const RANKING_SITEMAP = 'sitemap-rankingi.xml';
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** `sitemap-rankingi.xml`: tylko strony indeksowane, `lastmod` = dzień pobrania danych. */
export function rankingSitemap(pages: readonly Pick<BuiltRankingPage, 'path' | 'indexable' | 'lastmod'>[]): string {
  const rows = pages
    .filter((p) => p.indexable)
    .map((p) => `  <url><loc>${xml(absoluteUrl(p.path))}</loc><lastmod>${xml(p.lastmod.slice(0, 10))}</lastmod></url>\n`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('')}</urlset>\n`;
}

/** Dopisuje plik do indeksu `sitemap.xml` (z sitemap.ts) przed znacznikiem zamykającym. */
export function withSitemapEntry(indexXml: string, file: string, lastmod: string): string {
  const entry = `  <sitemap><loc>${xml(absoluteUrl(`/${file}`))}</loc><lastmod>${xml(lastmod.slice(0, 10))}</lastmod></sitemap>\n`;
  if (!indexXml.includes('</sitemapindex>')) throw new Error('sitemap.xml nie jest indeksem map strony');
  return indexXml.replace('</sitemapindex>', `${entry}</sitemapindex>`);
}
