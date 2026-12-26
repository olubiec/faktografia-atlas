// Model strony miejsca (docs/SEO.md §2, D3, D8): tytuł, opis, H1, zdania, tabela, linki, decyzja o indeksie.
// Czysta funkcja na danych z public/data/profiles/<WW>.json; zero tekstu z AI i liczb spoza danych.
import type { ProfileShard, ProfileShardItem } from '../data/load-profile';
import { formatValue } from '../format/number';
import type { Indicator } from '../profile/profile';
import { isCityCounty } from '../units/label';
import { extremes, factLead, highlightLead, mergeLead, type PageFacts, type TwinLink } from './fact-lead';
import { highlightsSection, type HighlightsContext, type HighlightsSection } from './highlight-page';
import { plainFacts } from './plain-facts';
import { placeBasics } from './place-basics';
import { everydayFacts, popularFirst } from './place-lead';
import type { UnitPaths, SlugUnit } from './slug';
import { compareTable, type CompareTable } from './place-compare';
import { buildRows, latestYear, valueBefore, type PageRow, type TypicalValues } from './unit-rows';
import {
  extremeSentence,
  pageDescription,
  pageTitle,
  plNumber,
  populationRankSentence,
  populationSentence,
  unitHeading,
  unitKind,
  type UnitKind,
} from './sentences';

export type { PageRow };
export interface PageLink {
  teryt: string;
  name: string;
  path: string;
}

/** Wskaźnik z config/indicators.json (tylko pola potrzebne stronie). */
export type PageIndicator = Pick<Indicator, 'id' | 'name' | 'unit' | 'higherIsBetter'>;
/** Plik profilu województwa (kształt z scripts/data/build-profiles.mjs). */
export type PageProfile = Pick<ProfileShard, 'generatedAt' | 'years' | 'units'>;
export type PageProfileItem = ProfileShardItem;
export interface UnitPageContext {
  units: readonly SlugUnit[];
  paths: UnitPaths;
  indicators: readonly PageIndicator[];
  /** Plik faktów województwa (W26-F03); brak = `lead` tylko ze zdań S06. */
  facts?: PageFacts;
  highlights?: HighlightsContext; // wyróżniki województwa (H04); brak = model jak przed H04
  typical?: TypicalValues; // D24: mediany kraju do kolumny „Typowa gmina”
  monthly?: ReadonlyMap<string, string>; // D23: TERYT → zdanie o bezrobociu z najnowszego miesiąca
}

export interface UnitPage {
  teryt: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kind: UnitKind;
  lead: string[];
  rows: PageRow[];
  /** D24: gminy powiatu albo powiaty województwa obok siebie. */
  compare?: CompareTable | null;
  /** W26-F03: `around` – sąsiedzi na mapie (wspólna granica), `twin` – bliźniak z innego województwa (F8). */
  links: { parents: PageLink[]; children: PageLink[]; neighbours: PageLink[]; around?: PageLink[]; twin?: TwinLink | null };
  /** Szablony zdań faktów w `lead` (audyt S08). */
  templates?: string[];
  /** H04: sekcja „Co wyróżnia…” z linkami „Podobne pod względem…” (tylko z `ctx.highlights`). */
  highlights?: HighlightsSection & { similarLinks: PageLink[] };
  indexable: boolean;
  lastmod: string;
}

const MIN_FRESH_INDICATORS = 10;
const LINKS_NEIGHBOURS = 6;
/** Linki: nadrzędne, podrzędne i 6 sąsiadów w rankingu ludności w województwie. */
function pageLinks(unit: SlugUnit, profile: PageProfile, ctx: UnitPageContext): UnitPage['links'] {
  const link = (u: SlugUnit): PageLink => ({ teryt: u.teryt, name: unitHeading(u, ctx.units), path: ctx.paths.pathByTeryt.get(u.teryt) ?? '' });
  const byTeryt = new Map(ctx.units.map((u) => [u.teryt, u]));
  const parentTeryts = unit.level === 'gmi' ? [unit.teryt.slice(0, 4), unit.teryt.slice(0, 2)] : unit.level === 'pow' ? [unit.teryt.slice(0, 2)] : [];
  const parents = parentTeryts.flatMap((t) => (byTeryt.has(t) ? [link(byTeryt.get(t)!)] : []));

  const city = isCityCounty(unit.teryt);
  const children =
    unit.level === 'woj'
      ? ctx.units.filter((u) => u.level === 'pow' && u.parent === unit.teryt)
      : unit.level === 'pow' && !city
        ? ctx.units.filter((u) => u.level === 'gmi' && u.parent === unit.teryt)
        : [];

  // Sąsiedzi: ten sam rodzaj (gminy bez miast na prawach powiatu; powiaty razem z miastami) w tym samym pliku profilu.
  const sameClass = (u: SlugUnit) =>
    u.level === unit.level && u.teryt !== unit.teryt && (u.level !== 'gmi' || !isCityCounty(u.teryt));
  const population = (t: string) =>
    profile.units[t]?.find((i) => i.indicatorId === 'population')?.value ?? null;
  const ranked = Object.keys(profile.units)
    .filter((t) => t === unit.teryt || (byTeryt.has(t) && sameClass(byTeryt.get(t)!)))
    .filter((t) => population(t) !== null)
    .sort((a, b) => population(b)! - population(a)! || a.localeCompare(b));
  const at = ranked.indexOf(unit.teryt);
  let neighbours: string[] = [];
  if (unit.level !== 'woj' && at >= 0) {
    const others = ranked.filter((t) => t !== unit.teryt);
    const start = Math.max(0, Math.min(at - LINKS_NEIGHBOURS / 2, others.length - LINKS_NEIGHBOURS));
    neighbours = others.slice(start, start + LINKS_NEIGHBOURS);
  }

  const near = neighbours.flatMap((t) => (byTeryt.has(t) ? [link(byTeryt.get(t)!)] : []));
  return { parents, children: children.map(link), neighbours: near };
}

/** Buduje model strony jednostki. Gmina miasta na prawach powiatu daje ten sam model co powiat. */
export function buildUnitPage(unitIn: SlugUnit, profile: PageProfile, ctx: UnitPageContext): UnitPage {
  const byTeryt = new Map(ctx.units.map((u) => [u.teryt, u]));
  const unit = unitIn.level === 'gmi' && isCityCounty(unitIn.teryt) ? (byTeryt.get(unitIn.teryt.slice(0, 4)) ?? unitIn) : unitIn;
  const kind = unitKind(unit.teryt, unit.level);
  const heading = unitHeading(unit, ctx.units);
  const items = profile.units[unit.teryt] ?? [];
  const get = (id: string) => items.find((i) => i.indicatorId === id && i.value !== null && i.year !== null);
  const voiv = byTeryt.get(unit.teryt.slice(0, 2));
  const bareName = unit.name.replace(/^powiat\s+/i, '');

  const pop = get('population');
  const before = pop ? valueBefore(profile, pop, 10) : null;
  const { best, worst } = extremes(items, ctx);
  const fl = ctx.facts ? factLead(unit, ctx.facts, ctx) : null;
  // D19: najpierw podstawy (ludność, rodzaj, województwo); tytuł z faktu zostaje jako zapas (D26: gminy też od ludności).
  const basics = ctx.highlights && pop ? placeBasics(unit, heading, { value: pop.value!, year: pop.year! }, ctx.units, ctx.highlights.usedTitles, plainFacts(items, { value: pop.value!, before })) : null;
  const hl = ctx.highlights ? highlightsSection(unit.teryt, heading, { pathByTeryt: ctx.paths.pathByTeryt, ...ctx.highlights, ...(basics?.title ? { usedTitles: undefined } : {}) }) : null;
  const intro = populationSentence(kind, bareName, pop ? { value: pop.value!, year: pop.year!, before } : null);
  const everyday = hl ? everydayFacts(unit.level, items, ctx.monthly?.get(unit.teryt)) : []; // D21: pensja i bezrobocie przed ciekawostkami
  const lead = everyday.length ? [...(intro ? [intro] : []), ...everyday] : hl ? highlightLead(intro, hl.cards, { best, worst }) : mergeLead(fl, intro, [
    [populationRankSentence(kind, voiv?.name ?? '', {
      rank: kind === 'województwo' ? (pop?.rankNational ?? null) : (pop?.rankVoivodeship ?? null),
      total: kind === 'województwo' ? (pop?.totalNational ?? 0) : (pop?.totalVoivodeship ?? 0),
      year: pop?.year ?? null,
      national: kind === 'województwo',
    }), 'population'],
    [extremeSentence('best', best), best?.id],
    [extremeSentence('worst', worst), worst?.id],
  ]);

  const ind = (id: string) => ctx.indicators.find((i) => i.id === id);
  const parts: string[] = [];
  if (pop) parts.push(`ludność ${plNumber(pop.value!)}`);
  const unemp = get('unemployment-rate');
  if (unemp) parts.push(`bezrobocie${unemp.fromParent ? ' w powiecie' : ''} ${formatValue(unemp.value, ind('unemployment-rate')?.unit ?? '%')}`);
  const income = get('income-per-capita');
  if (income) parts.push(`dochody budżetu ${formatValue(income.value, 'zł')} na mieszkańca`);

  const fresh = items.filter((i) => {
    const latest = latestYear(profile, i);
    return i.value !== null && i.year !== null && latest !== null && i.year >= latest - 1;
  }).length;

  const links = pageLinks(unit, profile, ctx);
  const similarLinks = (hl?.similar ?? []).flatMap((x) => (byTeryt.has(x.teryt) ? [{ teryt: x.teryt, name: unitHeading(byTeryt.get(x.teryt)!, ctx.units), path: x.path }] : []));
  return {
    teryt: unit.teryt,
    path: ctx.paths.pathByTeryt.get(unit.teryt) ?? '',
    title: basics?.title ?? hl?.title ?? pageTitle(heading, pop?.year ?? null),
    description: (hl && basics?.description(hl.cards)) || (hl?.description ?? pageDescription(heading, pop?.year ?? null, parts)),
    h1: heading,
    kind,
    lead,
    rows: buildRows(profile, items, ctx, unit.level),
    compare: compareTable(unit.level, links.children, profile),
    links: { ...links, ...(fl ? { around: fl.around, twin: fl.twin } : {}) },
    ...(hl ? { templates: hl.templates } : fl ? { templates: fl.templates } : {}),
    ...(hl ? { highlights: { ...hl, cards: popularFirst(hl.cards), similarLinks } } : {}),
    indexable: fresh >= MIN_FRESH_INDICATORS,
    lastmod: profile.generatedAt,
  };
}
