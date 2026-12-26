// Spis map do pobrania `/mapy-do-pobrania` (docs/SEO.md D25): jedna strona dla szkół i redakcji. Stały szablon, bez tekstu z AI.
import { escapeAttr as attr, escapeHtml as text } from './html';
import { downloadLinks, MAPS_PATH, type DownloadFiles } from './downloads';
import { a, breadcrumbLd, crumbNav, H2, renderDocument, SECTION, type PageAssets } from './page-template';
import { MAP_HEIGHT, MAP_WIDTH, rankingMapSrc } from './ranking-map';
import { plural } from './topics';

export interface MapEntry extends DownloadFiles {
  /** Krótka nazwa wskaźnika i temat z config/indicators.json (zmienne z biblioteki nie mają tematu). */
  name: string;
  group: string | null;
  level: 'woj' | 'pow';
}

const OTHER = 'Więcej wskaźników';

/** Karta wskaźnika: miniatura mapy powiatów (albo województw) i pliki obu map. */
function card(entries: readonly MapEntry[]): string {
  const main = entries.find((e) => e.level === 'pow') ?? entries[0]!;
  const files = entries.map((e) => `<p class="mt-3 text-sm">${a(e.path, e.level === 'pow' ? 'Mapa powiatów' : 'Mapa województw')} <span class="text-olowek">${text(e.period)} r.</span></p>
<ul class="flex flex-wrap gap-x-4 text-sm">${downloadLinks(e)}</ul>`);
  return `<li class="border-t border-linia pt-4"><h3 class="font-bold">${text(main.name)}</h3>
<img src="${attr(rankingMapSrc(main.path))}" alt="${attr(main.alt ?? main.title)}" width="${MAP_WIDTH}" height="${MAP_HEIGHT}" loading="lazy" decoding="async" class="mt-3 block h-auto w-full border border-linia">
${files.join('\n')}</li>`;
}

export function renderMapsPage(entries: readonly MapEntry[], lastmod: string, assets: PageAssets): string {
  const groups = new Map<string, Map<string, MapEntry[]>>();
  for (const e of [...entries.filter((x) => x.group), ...entries.filter((x) => !x.group)]) {
    const byName = groups.get(e.group ?? OTHER) ?? new Map<string, MapEntry[]>();
    byName.set(e.name, [...(byName.get(e.name) ?? []), e]);
    groups.set(e.group ?? OTHER, byName);
  }
  const crumbs = [{ teryt: '', name: 'Faktografia', path: '/' }, { teryt: '', name: 'Rankingi', path: '/ranking' }, { teryt: '', name: 'Mapy do pobrania', path: MAPS_PATH }];
  const sections = [...groups].map(([group, byName], i) => `<section aria-labelledby="mapy-${i}" class="${SECTION}"><h2 id="mapy-${i}" class="${H2}">${text(group)}</h2>
<ul class="mt-4 grid gap-x-8 gap-y-8 sm:grid-cols-2">${[...byName.values()].map(card).join('\n')}</ul></section>`);
  const main = `${crumbNav(crumbs)}
<h1 class="mt-6 text-3xl md:text-4xl font-extrabold leading-tight break-words">Mapy Polski do pobrania</h1>
<p class="mt-4 max-w-prose">Gotowe mapy województw i powiatów z danymi GUS: ${plural(entries.length, 'mapa', 'mapy', 'map')} z tabelami. Bezpłatnie na lekcję, do artykułu i do prezentacji.</p>
<p class="mt-4 max-w-prose">Podaj źródło: „GUS, Bank Danych Lokalnych, opracowanie faktografia.eu, CC BY 4.0”. Kod do wstawienia mapy na stronę internetową znajdziesz w rankingu, pod mapą.</p>
${sections.join('\n')}`;
  return renderDocument({
    path: MAPS_PATH,
    title: 'Mapy Polski do pobrania – województwa i powiaty, dane GUS',
    description: `Gotowe mapy Polski z danymi GUS (${entries.length}): ludność, zarobki, bezrobocie, mieszkania. Pliki PNG, SVG i tabele CSV, bezpłatnie dla szkół i mediów.`,
    indexable: true, lastmod, ld: [breadcrumbLd(crumbs)],
  }, main, assets);
}
