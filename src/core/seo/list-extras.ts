// Dodatki strony zestawienia (docs/SEO.md D24): co mierzy wskaźnik i kto prowadzi w każdym województwie.
// Tylko na 1. stronie zestawienia. Zdania z explanations.json, miejsca z tej samej listy co tabela.
import type { ListResult } from '../facts/lists';
import type { SlugUnit, UnitPaths } from './slug';
import { escapeAttr as attr, escapeHtml as text } from './html';
import { a, H2, LINK, SECTION } from './page-template';

export interface Leader { voivodeship: string; name: string; path: string; value: string; rank: number }

interface LeadersContext { units: readonly Pick<SlugUnit, 'teryt' | 'name' | 'level'>[]; paths: UnitPaths; headings: ReadonlyMap<string, string> }

/** Pierwsza jednostka z każdego województwa; `show` = ta sama liczba co w tabeli. */
export function voivodeshipLeaders(result: ListResult, ctx: LeadersContext, show: (e: ListResult['entries'][number]) => string): Leader[] {
  return ctx.units
    .filter((u) => u.level === 'woj')
    .flatMap((v) => {
      const e = result.entries.find((x) => x.teryt.startsWith(v.teryt));
      return e ? [{ voivodeship: v.name, name: ctx.headings.get(e.teryt) ?? e.teryt, path: ctx.paths.pathByTeryt.get(e.teryt) ?? '', value: show(e), rank: e.rank }] : [];
    })
    .sort((x, y) => x.rank - y.rank);
}

interface Explanation { short?: string | null; howToRead?: string | null; definitionUrl?: string | null }

/** Objaśnienie wskaźnika z linkiem do definicji GUS (zestawienia i rankingi). */
export function aboutSection(ex: Explanation | null, title = 'Co to znaczy'): string {
  const lines = [ex?.short, ex?.howToRead].filter((s): s is string => !!s);
  if (lines.length === 0 && !ex?.definitionUrl) return '';
  return `<section aria-labelledby="o-wskazniku" class="${SECTION}"><h2 id="o-wskazniku" class="${H2}">${text(title)}</h2>${lines.map((s) => `<p class="mt-3 max-w-prose">${text(s)}</p>`).join('')}${
    ex?.definitionUrl ? `<p class="mt-3"><a href="${attr(ex.definitionUrl)}" class="${LINK}" rel="noopener">Definicja GUS</a></p>` : ''
  }</section>`;
}

export function leadersSection(leaders: readonly Leader[]): string {
  if (leaders.length < 2) return '';
  const items = leaders.map(
    (l) => `<li class="border-t border-linia py-2"><span class="block text-sm text-olowek">${text(l.voivodeship)}</span>${l.path ? a(l.path, l.name) : text(l.name)}<span class="block text-sm"><span class="font-mono font-bold tabular-nums">${text(l.value)}</span> – ${l.rank}. miejsce na liście</span></li>`,
  );
  return `<section aria-labelledby="w-wojewodztwach" class="${SECTION}"><h2 id="w-wojewodztwach" class="${H2}">Pierwsze miejsce w każdym województwie</h2>
<ul class="mt-3 grid gap-x-6 sm:grid-cols-2 md:grid-cols-4">${items.join('')}</ul></section>`;
}
