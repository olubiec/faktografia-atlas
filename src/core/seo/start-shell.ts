// Statyczna powłoka ekranu startowego `/` (wydajność: LCP przed uruchomieniem JS).
// Build (scripts/seo/build-pages.mjs) wstawia ją do dist/index.html przed #root. Gdy React się zamontuje, StartPage ją zdejmuje
// (`removeStartShell`), a na innych adresach niż `/` zdejmuje ją skrypt inline – wszystkie trasy dzielą ten sam index.html.
// Powłoka leży nad #root (position:absolute), więc zawartość React pod nią nie przesuwa układu (CLS). Klasy są te same co w Header i StartPage, więc wygląd i układ się zgadzają (brak migotania i przesunięć).
import { START_SITE_NAME, START_TAGLINE } from '../start/copy';
import { escapeHtml } from './html';
import { organizationLd, serializeLd, websiteLd } from './json-ld';

/** Identyfikator elementu powłoki (wspólny dla szablonu, skryptu i `removeStartShell`). */
export const START_SHELL_ID = 'start-shell';

/** Znacznik w index.html, przed którym build wstawia powłokę. */
export const START_SHELL_ANCHOR = '<div id="root">';

/** Zdejmuje powłokę (jeśli jest); wołane po zamontowaniu StartPage i przy wejściu na inną trasę. */
export function removeStartShell(doc: Pick<Document, 'getElementById'> = document): void {
  doc.getElementById(START_SHELL_ID)?.remove();
}

/**
 * Skrypt inline tuż po #root: na `/` czyści zapasową treść #root (powłoka ją zastępuje), na innych adresach zdejmuje powłokę.
 * Wykonuje się przed pierwszym malowaniem, więc inne trasy nie mrugają ekranem startowym.
 */
export const START_SHELL_SCRIPT =
  `(function(){var s=document.getElementById('${START_SHELL_ID}');if(!s)return;` +
  `if(location.pathname==='/'){var r=document.getElementById('root');if(r)r.textContent='';}else{s.remove();}})();`;

/**
 * Nagłówek (logo), obszar mapy (kwadrat jak pierwszy kadr StartBackground) i baner z h1.
 * Bez JS (`noscript`) powłoka jest ukryta, bo zostaje zapasowa treść #root.
 */
export function renderStartShell(): string {
  const name = escapeHtml(START_SITE_NAME);
  const tagline = escapeHtml(START_TAGLINE);
  return (
    `<div id="${START_SHELL_ID}" aria-hidden="true" class="absolute inset-x-0 top-0 z-30 min-h-screen bg-kalka text-tusz">` +
    // D21: nazwa serwisu i organizacja dla Google już w surowym HTML; ze zdjęciem powłoki dane wstawia StartPage (bez powtórzeń).
    `<script type="application/ld+json">${serializeLd([websiteLd(), organizationLd()])}</script>` +
    `<noscript><style>#${START_SHELL_ID}{display:none}</style></noscript>` +
    `<header class="relative z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-linia bg-kalka px-4 text-tusz md:h-18 md:px-8">` +
    `<div class="flex min-h-11 shrink-0 items-center">` +
    `<picture><source srcset="/brand/faktografia-logo-jasne.svg" media="(prefers-color-scheme: dark)">` +
    `<img src="/brand/faktografia-logo-granat.svg" alt="${name}" width="114" height="40" class="relative -top-1.5 -ml-3 h-10 w-auto md:-top-2 md:-ml-3.5 md:h-12"></picture></div></header>` +
    `<div class="mx-auto w-full max-w-3xl px-4 pb-12 pt-6 md:px-8 md:pb-16"><div class="relative">` +
    `<div class="aspect-square w-full"></div>` +
    `<div class="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/3 items-center bg-kalka/70 px-4 md:px-8">` +
    `<h1 class="m-0 font-extrabold tracking-[-0.02em] text-tusz"><span class="sr-only">${name}</span> ` +
    `<span class="text-lg md:text-2xl">${tagline}</span></h1></div></div></div></div>`
  );
}

/**
 * Linki `preload` do fontów baneru (extrabold 800: łacina i łacina rozszerzona dla polskich liter), czytane z arkusza CSS.
 * Dzięki nim krój ładuje się równolegle z arkuszem, a nie po nim – tekst h1 maluje się od razu docelowym krojem
 * (bez zamiany kroju, która liczyłaby się jako późniejszy, większy kandydat na LCP).
 */
export function bannerFontPreloads(css: string): string {
  const urls = [...css.matchAll(/font-weight:800;src:url\(([^)]+?\.woff2)\)/g)].map((m) => m[1]);
  return urls.map((u) => `<link rel="preload" href="${escapeHtml(u)}" as="font" type="font/woff2" crossorigin>`).join('');
}

/** Wstawia powłokę i skrypt do dist/index.html; bez znacznika #root zgłasza błąd (build ma się przerwać). */
export function injectStartShell(indexHtml: string, headExtra = ''): string {
  const at = indexHtml.indexOf(START_SHELL_ANCHOR);
  if (at < 0) throw new Error(`Brak ${START_SHELL_ANCHOR} w dist/index.html – nie ma gdzie wstawić powłoki startu.`);
  const end = indexHtml.indexOf('</div>', at) + '</div>'.length;
  const body =
    indexHtml.slice(0, at) + renderStartShell() + indexHtml.slice(at, end) +
    `<script>${START_SHELL_SCRIPT}</script>` + indexHtml.slice(end);
  return headExtra ? body.replace('</head>', `${headExtra}</head>`) : body;
}
