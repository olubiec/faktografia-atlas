// HTML tła rankingu (docs/SEO.md D24): trzy liczby pod wstępem, słupki rok po roku i tabela województw.
// Każda wartość przez escape; w `style` tylko szerokość w %.
import { escapeAttr as attr, escapeHtml as text } from './html';
import { H2, SECTION } from './page-template';
import { trendSentences, TYPICAL, type Edge, type Place, type RankingBackground } from './ranking-background';

const MANY = { gmi: 'gmin', pow: 'powiatów', woj: 'województw' } as const;
const FEW = { gmi: 'gminy', pow: 'powiaty', woj: 'województwa' } as const;
const link = (p: Place) => (p.path ? `<a href="${attr(p.path)}" class="inline-flex min-h-[44px] items-center underline underline-offset-4">${text(p.name)}</a>` : text(p.name));
const tied = (n: number, level: RankingBackground['level']) => `${n} ${n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? FEW[level] : MANY[level]}`;

/** „Najmniej / typowy powiat / najwięcej” – liczby z nazwami miejsc. */
export function scaleBlock(b: RankingBackground): string {
  const cell = (title: string, value: string, below: string) =>
    `<div class="border-t border-tusz pt-2"><dt class="text-sm text-olowek">${text(title)}</dt><dd class="font-bold tabular-nums sm:text-lg">${text(value.replace(/\u00a0(?=[^\d\s]*$)/u, ' '))}</dd><dd class="text-sm break-words">${below}</dd></div>`;
  const edge = (title: string, e: Edge) => cell(title, e.value, e.place ? link(e.place) : text(tied(e.count, b.level)));
  return `<dl id="skala" class="mt-6 grid max-w-prose grid-cols-3 gap-3">${edge('najmniej', b.low)}${cell(TYPICAL[b.level], b.typical, 'połowa ma więcej, połowa mniej')}${edge('najwięcej', b.high)}</dl>`;
}

/** „Jak to się zmieniało”: typowa wartość w kolejnych latach; bez pasków, gdy są wartości ujemne. */
export function trendSection(b: RankingBackground): string {
  const sentences = trendSentences(b);
  if (!b.trend || sentences.length === 0) return '';
  const { years } = b.trend;
  const max = Math.max(...years.map((y) => y.value));
  const bars = max > 0 && years.every((y) => y.value >= 0);
  const rows = years.map((y, i) => {
    const bar = bars ? `<span class="h-2 min-w-0 flex-1" aria-hidden="true"><span class="block h-2 ${i === years.length - 1 ? 'bg-tusz' : 'bg-olowek'}" style="width:${Math.max(1, Math.round((y.value / max) * 1000) / 10)}%"></span></span>` : '';
    return `<li class="flex items-center gap-3 py-1 text-sm"><span class="w-10 shrink-0 font-mono tabular-nums">${y.year}</span>${bar}<span class="shrink-0 font-mono tabular-nums ${bars ? 'w-28 text-right' : ''}">${text(y.text)}</span></li>`;
  });
  return `<section aria-labelledby="zmiana" class="${SECTION}"><h2 id="zmiana" class="${H2}">Jak to się zmieniało</h2>
<p class="mt-3 max-w-prose">${sentences.map(text).join(' ')}</p>
<ul class="mt-3 max-w-prose">${rows.join('')}</ul></section>`;
}

const AREAS =
  'w-full table-fixed border-collapse text-sm [&_td]:border-b [&_td]:border-linia [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_td]:break-words ' +
  '[&_th]:border-b [&_th]:border-tusz [&_th]:py-2 [&_th]:pr-3 [&_th]:text-left [&_th]:font-bold';

/** „Województwa”: typowa, najwyższa i najniższa wartość w każdym województwie. */
export function areasSection(b: RankingBackground): string {
  if (b.areas.length === 0) return '';
  const value = (v: string, cls = '') => `<span class="block font-mono max-sm:text-xs tabular-nums ${cls}">${text(v)}</span>`;
  const rows = b.areas.map((x) => `<tr><td>${link({ ...x.place, name: x.place.name.replace(/^Województwo /u, '').replace('zachodniop', 'zachodnio\u00adp') })}${value(x.typical, 'font-bold')}</td><td>${link(x.high.place)}${value(x.high.value)}</td><td>${link(x.low.place)}${value(x.low.value)}</td></tr>`);
  return `<section aria-labelledby="wojewodztwa-h" class="${SECTION}"><h2 id="wojewodztwa-h" class="${H2}">Województwa</h2>
<div class="mt-3"><table class="${AREAS}"><caption class="pb-2 text-left text-olowek">Pod nazwą województwa: ${TYPICAL[b.level]} (mediana). Obok miejsca z najwyższą i najniższą wartością.</caption>
<thead><tr><th scope="col" class="w-2/5">Województwo</th><th scope="col">Najwięcej</th><th scope="col">Najmniej</th></tr></thead>
<tbody>
${rows.join('\n')}
</tbody></table></div></section>`;
}
