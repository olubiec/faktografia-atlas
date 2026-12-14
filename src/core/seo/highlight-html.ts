// HTML sekcji „Co wyróżnia …” strony miejsca (wydzielone z highlight-page.ts – limit linii).
import type { HighlightsSection } from './highlight-page';
import { escapeAttr as attr, escapeHtml as text } from './html';

const lowerFirst = (s: string) => (/^\p{Lu}\p{Ll}/u.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

// HTML sekcji (wywoływany z page-template.ts): te same klasy co reszta szablonu strony miejsca, każdy tekst przez escape.
const LINK = 'inline-flex min-h-[44px] items-center text-tusz underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-tusz';
const link = (href: string, label: string) => `<a href="${attr(href)}" class="${LINK}">${text(label)}</a>`;

/** „Gmina Wieliczka” → „gminę Wieliczka” (nagłówek „Co wyróżnia …”). */
export const accusative = (h1: string) =>
  h1.replace(/^Gmina( miejska| wiejska| miejsko-wiejska)? /u, (_, k: string | undefined) => `gminę${k ? k.replace(/a$/u, 'ą') : ''} `).replace(/^(Powiat|Województwo) /u, (m) => m.toLowerCase());

/** `<section>` „Co wyróżnia {nazwa}” z kartami jako `<article>` i „Podobne pod względem…”. */
export function highlightsHtml(section: HighlightsSection, h1: string, similar: readonly { name: string; path: string }[]): string {
  const cards = section.cards.map(
    (c) => `<article class="mt-3 border border-linia px-4 py-2"><h3 class="font-bold">${text(c.heading)}</h3>
<p class="mt-2 text-xl font-extrabold break-words">${text(c.number)}</p><p class="mt-2 max-w-prose">${text(c.sentence)}</p>
<p class="mt-2 text-sm text-olowek">${text(`${c.label}. ${c.source}`)}</p>${c.ranking ? `<p>${link(c.ranking, 'Pełny ranking')}</p>` : ''}</article>`,
  );
  const more = similar.length && section.topic
    ? `<h3 class="mt-6 font-bold">${text(`Podobne pod względem: ${lowerFirst(section.topic)}`)}</h3><ul class="mt-3 flex flex-wrap gap-x-6">${similar.map((l) => `<li>${link(l.path, l.name)}</li>`).join('')}</ul>`
    : '';
  return `<section aria-labelledby="wyrozniki" class="mt-12 md:mt-16"><h2 id="wyrozniki" class="text-xl font-bold text-tusz">${text(`Co wyróżnia ${accusative(h1)}`)}</h2>
${cards.join('\n')}${more}</section>`;
}
