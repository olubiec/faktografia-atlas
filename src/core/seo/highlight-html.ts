// HTML sekcji „Co wyróżnia …” strony miejsca (wydzielone z highlight-page.ts – limit linii).
// Obrazek karty (S12) jak w aplikacji (src/view/highlights/HighlightContext.tsx): słupki M/Z/S, skala K/R/T/J
// (J: miejsce na skali pierwszego wskaźnika pary).
import type { Level } from '../facts/types';
import type { HighlightsShard } from '../highlights/codec';
import { levelWords, num, valueText } from '../highlights/sentences';
import type { DistTuple, Highlight } from '../highlights/types';
import type { HighlightsSection } from './highlight-page';
import { escapeAttr as attr, escapeHtml as text } from './html';

export type HighlightVisual =
  /** width w % (null = bez pasków, gdy jest wartość ujemna). */
  | { kind: 'bars'; label: string; rows: { label: string; text: string; width: number | null; me: boolean }[] }
  /** left w % – środek kropki na skali „najmniej – najwięcej”. */
  | { kind: 'scale'; label: string; caption: string; left: number };

const TYPICAL: Record<Level, string> = { gmi: 'typowa gmina', pow: 'typowy powiat', woj: 'typowe województwo' };
const NEIGHBOUR: Record<Level, string> = { gmi: 'sąsiednia gmina', pow: 'sąsiedni powiat', woj: 'sąsiednie województwo' };
const short = (v: number, unit: string) => (unit.length <= 3 ? valueText(v, unit) : num(v));
const round1 = (x: number) => Math.round(x * 10) / 10;

/** Rozkład kraju wskaźnika karty z pliku województwa (do skali K/R/T). */
export function distOf(shard: HighlightsShard, h: Highlight): DistTuple | null {
  const i = h.indicatorId === null ? -1 : shard.ind.findIndex((x) => x[0] === h.indicatorId);
  return i < 0 ? null : (shard.dist[h.level]?.[String(i)] ?? null);
}

function barsOf(rows: { label: string; value: number; me?: boolean }[], unit: string, label: string): HighlightVisual {
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows.every((r) => r.value >= 0) && max > 0;
  return {
    kind: 'bars',
    label,
    rows: rows.map((r) => ({ label: r.label, text: short(r.value, unit), width: bars ? Math.max(1, round1((r.value / max) * 100)) : null, me: !!r.me })),
  };
}

/** Pozycja 0–1 na skali: z miejsca w rankingu (K), inaczej z rozkładu kraju. */
function position(h: Highlight, dist: DistTuple | null): number | null {
  const c = h.compare;
  if (c.kind === 'K' && c.total > 1) {
    const fromEnd = (c.rank - 1) / (c.total - 1);
    return c.dir === 1 ? 1 - fromEnd : fromEnd;
  }
  if (dist && dist[2] > dist[1]) return Math.min(1, Math.max(0, (h.value - dist[1]) / (dist[2] - dist[1])));
  if (c.kind === 'R' || c.kind === 'J') return c.dir === 1 ? 1 : 0;
  return c.kind === 'T' ? 0.5 : null;
}

/** Wiersze słupków albo pozycja kropki karty (czysta logika, bez HTML); null dla W/P. */
export function highlightVisual(h: Highlight, unit: string, name: string, dist: DistTuple | null): HighlightVisual | null {
  const c = h.compare;
  const w = levelWords(h.level);
  const me = { label: name, value: h.value, me: true };
  switch (c.kind) {
    case 'K':
    case 'R':
    case 'J':
    case 'T': {
      const x = position(h, dist);
      if (x === null) return null;
      const label = `${name}: ${valueText(h.value, unit)}${dist ? `; mediana ${w.genPl} w Polsce: ${valueText(dist[0], unit)}` : ''}`;
      // Kropka cała w polu także na samym brzegu (1. albo ostatnie miejsce).
      return { kind: 'scale', label, caption: `${name} wśród wszystkich ${w.genPl} w Polsce`, left: round1(1.5 + x * 97) };
    }
    case 'M':
      return barsOf([me, { label: TYPICAL[h.level], value: c.median }], unit, `${name}: ${valueText(h.value, unit)}; mediana ${w.genPl} w Polsce: ${valueText(c.median, unit)}`);
    case 'Z':
      return barsOf([{ label: String(c.fromYear), value: c.fromValue }, { ...me, label: String(h.year) }], unit, `${name}: ${valueText(c.fromValue, unit)} w ${c.fromYear}, ${valueText(h.value, unit)} w ${h.year}`);
    case 'S': {
      const above = h.value > c.max;
      const other = { label: `${NEIGHBOUR[h.level]} z ${above ? 'najwyższą' : 'najniższą'} wartością`, value: above ? c.max : c.min };
      return barsOf([me, other], unit, `${name}: ${valueText(h.value, unit)}; ${c.count} sąsiadów od ${num(c.min)} do ${num(c.max)}`);
    }
    default:
      return null;
  }
}

/** HTML obrazka: tekst przez escape, w `style` tylko szerokość / położenie w %. */
function visualHtml(v: HighlightVisual | null): string {
  if (!v) return '';
  const open = `<div role="img" aria-label="${attr(v.label)}" class="mt-3 flex flex-col gap-2">`;
  if (v.kind === 'scale') {
    return `${open}<p class="text-xs text-olowek" aria-hidden="true">${text(v.caption)}</p><div class="relative h-4 w-full" aria-hidden="true">
<div class="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linia"></div><div class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 bg-tusz" style="left:${v.left}%"></div></div>
<p class="flex justify-between gap-3 text-xs text-olowek" aria-hidden="true"><span>najmniej</span><span>najwięcej</span></p></div>`;
  }
  const rows = v.rows.map(
    (r) => `<div class="flex flex-col gap-1" aria-hidden="true"><p class="flex min-w-0 items-baseline justify-between gap-3 text-sm ${r.me ? 'font-semibold text-tusz' : 'text-olowek'}">
<span class="min-w-0 break-words">${text(r.label)}</span><span class="shrink-0 tabular-nums">${text(r.text)}</span></p>${
      r.width === null ? '' : `<div class="h-2 w-full bg-kalka"><div class="h-2 ${r.me ? 'bg-tusz' : 'bg-olowek'}" style="width:${r.width}%"></div></div>`
    }</div>`,
  );
  return `${open}${rows.join('')}</div>`;
}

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
<p class="mt-2 text-xl font-extrabold break-words">${text(c.number)}</p><p class="mt-2 max-w-prose">${text(c.sentence)}</p>${visualHtml(c.visual)}
<p class="mt-2 text-sm text-olowek">${text(`${c.label}. ${c.source}`)}</p>${c.ranking ? `<p>${link(c.ranking, 'Pełny ranking')}</p>` : ''}</article>`,
  );
  const more = similar.length && section.topic
    ? `<h3 class="mt-6 font-bold">${text(`Podobne pod względem: ${lowerFirst(section.topic)}`)}</h3><ul class="mt-3 flex flex-wrap gap-x-6">${similar.map((l) => `<li>${link(l.path, l.name)}</li>`).join('')}</ul>`
    : '';
  return `<section aria-labelledby="wyrozniki" class="mt-12 md:mt-16"><h2 id="wyrozniki" class="text-xl font-bold text-tusz">${text(`Co wyróżnia ${accusative(h1)}`)}</h2>
${cards.join('\n')}${more}</section>`;
}
