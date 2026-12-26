// Bezrobocie co miesiąc (docs/SEO.md D23): `/bezrobocie/powiaty` i `/bezrobocie/wojewodztwa`. Stały adres, treść zmienia się
// z każdym miesiącem GUS (public/data/monthly/unemployment.json, robot fetch-monthly.mjs). Zdania z szablonów, liczby z pliku.
import { escapeAttr as attr, escapeHtml as text } from './html';
import { a, breadcrumbLd, crumbNav, H2, renderDocument, SECTION, type PageAssets } from './page-template';
import { median, LEVELS } from './ranking-page';
import { filterForm, TABLE } from './ranking-table';
import { datasetLd } from './dataset-ld';
import { csvSrc, downloadsSection, monthlyCsv } from './downloads';
import { H1 } from './ranking-template';
import { plNumber, showValue } from './sentences';
import type { SlugUnit, UnitPaths } from './slug';

export interface MonthlyFile { unit: string; periods: string[]; values: Record<string, (number | null)[]>; fetchedAt: string }
export type MonthlyLevel = 'woj' | 'pow';
export interface MonthlyRow { teryt: string; rank: number; name: string; path: string; value: number; month: number | null; year: number | null }
export interface MonthlyContext { units: readonly SlugUnit[]; paths: UnitPaths; headings: ReadonlyMap<string, string>; yearly: Record<MonthlyLevel, string> }

/** [mianownik, dopełniacz, miejscownik] */
const MONTHS = [
  ['styczeń', 'stycznia', 'styczniu'], ['luty', 'lutego', 'lutym'], ['marzec', 'marca', 'marcu'], ['kwiecień', 'kwietnia', 'kwietniu'],
  ['maj', 'maja', 'maju'], ['czerwiec', 'czerwca', 'czerwcu'], ['lipiec', 'lipca', 'lipcu'], ['sierpień', 'sierpnia', 'sierpniu'],
  ['wrzesień', 'września', 'wrześniu'], ['październik', 'października', 'październiku'], ['listopad', 'listopada', 'listopadzie'], ['grudzień', 'grudnia', 'grudniu'],
] as const;
const WHERE = { woj: 'w województwach', pow: 'w powiatach' } as const;
const WHICH = { woj: 'Które województwo', pow: 'Który powiat' } as const;

export const monthlyPath = (level: MonthlyLevel) => `/bezrobocie/${LEVELS[level].slug}`;
/** „2026-11” → „listopad 2026”, „listopada 2026”, „listopadzie 2026”. */
export function monthName(period: string, form: 0 | 1 | 2 = 0): string {
  return `${MONTHS[Number(period.slice(5)) - 1]![form]} ${period.slice(0, 4)}`;
}
const yearAgo = (period: string) => `${Number(period.slice(0, 4)) - 1}${period.slice(4)}`;
const points = (d: number) => `${d > 0 ? '+' : d < 0 ? '−' : ''}${plNumber(Math.abs(d), 1)}`;
const round = (d: number) => Math.round(d * 10) / 10;

/** Miejsca od najniższej stopy (jak w rankingu rocznym); remisy dzielą miejsce. */
export function monthlyRows(file: MonthlyFile, level: MonthlyLevel, ctx: Pick<MonthlyContext, 'units' | 'paths' | 'headings'>): MonthlyRow[] {
  const last = file.periods.length - 1;
  const ago = file.periods.indexOf(yearAgo(file.periods[last]!));
  const change = (row: (number | null)[], at: number) => (at >= 0 && row[at] != null ? round(row[last]! - row[at]!) : null);
  const rows = ctx.units.filter((u) => u.level === level).flatMap((u) => {
    const row = file.values[u.teryt];
    if (row?.[last] == null) return [];
    return [{ teryt: u.teryt, rank: 0, name: ctx.headings.get(u.teryt) ?? u.name, path: ctx.paths.pathByTeryt.get(u.teryt) ?? '', value: row[last]!, month: change(row, last - 1), year: change(row, ago) }];
  });
  rows.sort((x, y) => x.value - y.value || x.name.localeCompare(y.name, 'pl'));
  rows.forEach((r, i) => (r.rank = i > 0 && rows[i - 1]!.value === r.value ? rows[i - 1]!.rank : i + 1));
  return rows;
}

const names = (rows: readonly MonthlyRow[]) => (rows.length > 3 ? `${rows.slice(0, 3).map((r) => r.name).join(', ')} i ${rows.length - 3} innych` : rows.map((r) => r.name).join(', '));

/** Zdanie do wstępu strony powiatu lub województwa: najświeższy miesiąc zamiast wartości rocznej (place-lead.ts). */
export function monthlySentences(file: MonthlyFile, ctx: Pick<MonthlyContext, 'units' | 'paths' | 'headings'>): Map<string, string> {
  const period = file.periods.at(-1)!;
  const out = new Map<string, string>();
  for (const level of ['woj', 'pow'] as const) {
    const rows = monthlyRows(file, level, ctx);
    for (const r of rows) {
      const before = r.year === null ? '' : `; rok wcześniej ${showValue(round(r.value - r.year), file.unit)}`;
      out.set(r.teryt, `Bezrobocie: ${showValue(r.value, file.unit)} (koniec ${monthName(period, 1)}) – ${r.rank}. miejsce na ${rows.length} ${LEVELS[level].gen}, licząc od najniższego${before}.`);
    }
  }
  return out;
}

export interface MonthlyPage { path: string; title: string; description: string; lead: string[]; answers: { q: string; a: string }[]; rows: MonthlyRow[]; period: string; html: string; indexable: boolean; lastmod: string; csv: string }

/** Jedna strona; null, gdy w pliku nie ma danych tego poziomu. */
export function buildMonthlyPage(file: MonthlyFile, level: MonthlyLevel, ctx: MonthlyContext, assets: PageAssets): MonthlyPage | null {
  const rows = monthlyRows(file, level, ctx);
  if (rows.length < 2) return null;
  const period = file.periods.at(-1)!;
  const [now, genitive, inMonth] = [monthName(period), monthName(period, 1), monthName(period, 2)];
  const { gen, column } = LEVELS[level];
  const show = (v: number) => showValue(v, file.unit);
  const [lowest, highest] = [rows.filter((r) => r.value === rows[0]!.value), rows.filter((r) => r.value === rows.at(-1)!.value)];
  const [min, max] = [show(rows[0]!.value), show(rows.at(-1)!.value)];
  const mid = show(median(rows.map((r) => r.value))!);
  const moved = rows.filter((r): r is MonthlyRow & { year: number } => r.year !== null);
  const [up, down] = [moved.filter((r) => r.year > 0).length, moved.filter((r) => r.year < 0).length];
  const title = `Bezrobocie ${WHERE[level]} – ${now} (GUS)`;
  const lead = [
    `Najwyższe bezrobocie w końcu ${genitive}: ${names(highest)} (${max}). Najniższe: ${names(lowest)} (${min}).`,
    `Mediana dla ${rows.length} ${gen} to ${mid}.`,
    ...(moved.length ? [`Od końca ${monthName(yearAgo(period), 1)} stopa bezrobocia wzrosła w ${up} z ${moved.length} ${gen}, a spadła w ${down}.`] : []),
  ];
  const rise = moved.reduce<(typeof moved)[number] | null>((m, r) => (!m || r.year > m.year ? r : m), null);
  const answers = [
    { q: `${WHICH[level]} ma najwyższe bezrobocie w ${inMonth}?`, a: `${names(highest)}: ${max} (GUS, ${now}).` },
    { q: `${WHICH[level]} ma najniższe bezrobocie w ${inMonth}?`, a: `${names(lowest)}: ${min} (GUS, ${now}).` },
    ...(rise && rise.year > 0 ? [{ q: 'Gdzie bezrobocie najbardziej wzrosło w ciągu roku?', a: `${rise.name}: o ${plNumber(rise.year, 1)} pkt proc., do ${show(rise.value)} (GUS, ${now}).` }] : []),
  ];
  const long = `Stopa bezrobocia ${WHERE[level]}, ${now}: najwyższa ${highest[0]!.name} (${max}), najniższa ${lowest[0]!.name} (${min}). Tabela ze zmianą w miesiąc i w rok.`;
  const description = long.length <= 160 ? long : `Stopa bezrobocia ${WHERE[level]}, ${now}: od ${min} do ${max}. Tabela ${rows.length} ${gen} ze zmianą w miesiąc i w rok. Dane GUS.`;
  const path = monthlyPath(level);
  const crumbs = [{ teryt: '', name: 'Faktografia', path: '/' }, { teryt: '', name: 'Rankingi', path: '/ranking' }, { teryt: '', name: `Bezrobocie ${WHERE[level]} co miesiąc`, path }];
  const cell = (d: number | null, cls = '') => `<td${cls}>${d === null ? '–' : points(d)}</td>`;
  const tr = (r: MonthlyRow) => `<tr${level === 'pow' ? ` data-w="${attr(r.teryt.slice(0, 2))}"` : ''}><td>${r.rank}</td><td>${r.path ? `<a href="${attr(r.path)}">${text(r.name)}</a>` : text(r.name)}</td><td>${text(show(r.value))}</td>${cell(r.month, ' class="max-sm:hidden"')}${cell(r.year)}</tr>`;
  const voivodeships = ctx.units.filter((u) => u.level === 'woj').map((u) => [u.teryt, u.name] as const);
  const other = level === 'pow' ? 'woj' : 'pow';
  const main = `${crumbNav(crumbs)}
<h1 class="${H1}">${text(title)}</h1>
<p class="mt-4 max-w-prose">${lead.map(text).join(' ')}</p>
<section aria-labelledby="tabela" class="${SECTION}"><h2 id="tabela" class="${H2}">Tabela</h2>
${level === 'pow' ? `${filterForm(voivodeships, column)}\n` : ''}<div class="mt-3 overflow-x-auto"><table class="${TABLE}">
<caption class="pb-2 text-left text-olowek">Miejsca od najniższej stopy bezrobocia. Zmiany w punktach procentowych.</caption>
<thead><tr><th scope="col">Nr</th><th scope="col">${column}</th><th scope="col">Stopa</th><th scope="col" class="max-sm:hidden">W miesiąc</th><th scope="col">W rok</th></tr></thead>
<tbody>
${rows.map(tr).join('\n')}
</tbody></table></div></section>
<section aria-labelledby="pytania-h" class="${SECTION}"><h2 id="pytania-h" class="${H2}">Pytania i odpowiedzi</h2>
${answers.map((x) => `<h3 class="mt-6 font-bold">${text(x.q)}</h3><p class="mt-2 max-w-prose">${text(x.a)}</p>`).join('\n')}</section>
${downloadsSection({ path, title, period: now, map: null })}
<section aria-labelledby="o-danych" class="${SECTION}"><h2 id="o-danych" class="${H2}">O danych</h2>
<p class="mt-3 max-w-prose">Stopa bezrobocia rejestrowanego to udział osób zarejestrowanych w urzędach pracy wśród aktywnych zawodowo. Zimą zwykle rośnie, a latem spada, dlatego najlepiej porównywać ten sam miesiąc rok do roku. Strona pokazuje najnowszy miesiąc, który GUS udostępnił w Banku Danych Lokalnych.</p>
<ul class="mt-3 flex flex-wrap gap-x-6"><li>${a(monthlyPath(other), `Bezrobocie ${WHERE[other]} co miesiąc`)}</li><li>${a(ctx.yearly[level], 'Ranking roczny i mapa')}</li></ul></section>`;
  const ld = datasetLd({ h1: title, description, path, lastmod: file.fetchedAt, scopeName: 'Polska', indicatorName: 'Stopa bezrobocia rejestrowanego', unit: file.unit }, period, csvSrc(path));
  const doc = { path, title, description, indexable: true, lastmod: file.fetchedAt, ld: [ld, breadcrumbLd(crumbs)] };
  return { path, title, description, lead, answers, rows, period, html: renderDocument(doc, main, assets), indexable: true, lastmod: file.fetchedAt, csv: monthlyCsv(rows, file, ctx.units, level) };
}

/** Obie strony; bez pliku robota (pierwsza noc po wdrożeniu) – żadnej. */
export function buildMonthlySite(file: MonthlyFile | null, ctx: MonthlyContext, assets: PageAssets): MonthlyPage[] {
  if (!file?.periods.length) return [];
  return (['pow', 'woj'] as const).flatMap((level) => buildMonthlyPage(file, level, ctx, assets) ?? []);
}
