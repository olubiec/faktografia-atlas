// Spis miejsc `/miejsca` (S09, docs/SEO.md D9): 16 województw z powiatami i miastami, pod nimi rankingi i tematy.
// Ta sama ramka co pozostałe strony statyczne (D21): menu, stopka, obrazek do udostępnień.
import { escapeAttr as attr } from './html';
import { a, breadcrumbLd, H2, mapButton, renderDocument, SECTION, type PageAssets } from './page-template';
import { H1 } from './ranking-template';

export interface PlacesVoivodeship {
  teryt: string;
  name: string;
  path: string;
  children: readonly { name: string; path: string }[];
}

export const PLACES_PATH = '/miejsca';

/** Pełny dokument `/miejsca`; `extra` to gotowe sekcje HTML (rankingi, tematy). */
export function renderPlacesPage(voivodeships: readonly PlacesVoivodeship[], lastmod: string, assets: PageAssets, extra = ''): string {
  const sections = voivodeships.map(
    (v) => `<section aria-labelledby="w${attr(v.teryt)}" class="${SECTION}"><h2 id="w${attr(v.teryt)}" class="${H2}">${a(v.path, v.name)}</h2>
<ul class="mt-3 flex flex-wrap gap-x-6">${v.children.map((c) => `<li>${a(c.path, c.name)}</li>`).join('')}</ul></section>`,
  );
  const main = `<h1 class="${H1}">Miejsca w Polsce</h1>
<p class="mt-4 max-w-prose">Województwa, powiaty i miasta na prawach powiatu. Gminy są na stronach powiatów.</p>
${mapButton('/mapa', 'Otwórz mapę')}
${sections.join('\n')}
${extra}`;
  const crumbs = [{ teryt: '', name: 'Faktografia', path: '/' }, { teryt: '', name: 'Miejsca', path: PLACES_PATH }];
  return renderDocument(
    {
      path: PLACES_PATH,
      title: 'Miejsca: województwa, powiaty i miasta – Faktografia',
      description: 'Spis 16 województw z powiatami i miastami na prawach powiatu. Każde miejsce ma stronę z danymi GUS.',
      indexable: true,
      lastmod,
      ld: [breadcrumbLd(crumbs)],
    },
    main,
    assets,
  );
}
