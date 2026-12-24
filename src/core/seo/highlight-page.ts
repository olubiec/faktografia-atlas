// Wyróżniki na statycznej stronie miejsca (H04, docs/CIEKAWOSTKI.md §C9): tytuł i opis z najmocniejszego faktu,
// model kart sekcji „Co wyróżnia…”, „Podobne pod względem…” i additionalProperty do JSON-LD.
// Te same karty co panel w profilu i na stronie startowej (highlightCards); czysta logika, bez HTML.
import config from '../../../config/highlights.json';
import { times } from '../facts/human-scale';
import type { Level } from '../facts/types';
import { highlightCards, type HighlightCard } from '../highlights/cards';
import { contextOf, indicatorOf, type HighlightsShard } from '../highlights/codec';
import { changeText, levelWords, valueText } from '../highlights/sentences';
import type { Highlight } from '../highlights/types';
import { TITLE_MAX } from './audit';
import { highlightVisual, type HighlightVisual } from './highlight-html';
import { similarUnits } from './highlight-index';
import { titleIndicatorName } from './title-names';

export interface HighlightsContext {
  /** Plik wyróżników województwa (z krótkimi nazwami – withShortNames). */
  shard: HighlightsShard;
  /** TERYT → nazwa (województwo do kart „W województwie”). */
  names?: ReadonlyMap<string, string>;
  /** Fakt główny → jednostki (wszystkie województwa) – do „Podobne pod względem…”. */
  index?: ReadonlyMap<string, readonly string[]>;
  /** Istniejące adresy: TERYT → ścieżka strony miejsca. */
  pathByTeryt?: ReadonlyMap<string, string>;
  /** Adres strony rankingu wskaźnika na poziomie (null = strony nie ma). */
  rankingPath?: (indicatorId: string, level: Level) => string | null;
  /** Tytuły już użyte na innych stronach (powtórzony → fallback). */
  usedTitles?: Set<string>;
}

export interface HighlightCardModel {
  type: Highlight['type'];
  indicatorId: string | null;
  theme: string | null; // „ludnosc”, „praca”, „kultura”… – kolejność kart (place-lead)
  heading: string;
  label: string;
  number: string;
  sentence: string;
  source: string;
  ranking: string | null;
  /** Obrazek karty (słupki albo skala) – jak w aplikacji. */
  visual: HighlightVisual | null;
}

export interface PropertyValue {
  '@type': 'PropertyValue';
  name: string;
  value: number;
  unitText?: string;
}

export interface HighlightsSection {
  title: string | null;
  description: string | null;
  cards: HighlightCardModel[];
  topic: string | null;
  similar: { teryt: string; path: string }[];
  properties: PropertyValue[];
  templates: string[];
  /** Klucz faktu głównego „wskaźnik|typ” (audyt powtarzalności). */
  mainFact: string | null;
}

const PHRASES: Record<string, string> = {
  ...Object.fromEntries(Object.entries(config.indicators).map(([id, v]) => [id, v.phrase])),
  ...(config.phrases as Record<string, string>),
};
const ONLY_SUCH = { gmi: 'jedyna taka gmina', pow: 'jedyny taki powiat', woj: 'jedyne takie województwo' } as const;
const TYPICAL = { gmi: 'w typowej gminie', pow: 'w typowym powiecie', woj: 'w typowym województwie' } as const;
const lowerFirst = (s: string) => (/^\p{Lu}\p{Ll}/u.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const subjectOf = (shard: HighlightsShard, h: Highlight) => indicatorOf(shard, h.indicatorId)?.[1] ?? '';
const unitOf = (shard: HighlightsShard, h: Highlight) => indicatorOf(shard, h.indicatorId)?.[2] ?? '';

/** Kierunek faktu (1 = więcej / wyżej, −1 = mniej / niżej). */
function dirOf(h: Highlight): number {
  const c = h.compare;
  if (c.kind === 'M') return c.ratio >= 1 ? 1 : -1;
  return 'dir' in c ? c.dir : 0;
}

/** Klucz faktu głównego do „Podobne pod względem…”: wskaźnik + typ + kierunek. */
export const mainKey = (h: Highlight): string => `${h.indicatorId}|${h.type}|${dirOf(h)}`;

/** Pierwszy wyróżnik inny niż T/P – fakt główny strony. */
export const mainHighlight = (cards: readonly HighlightCard[]): HighlightCard | null =>
  cards.find((c) => c.highlight.type !== 'T' && c.highlight.type !== 'P' && c.highlight.indicatorId !== null) ?? null;

/** Kandydaci na tytuł od najdłuższego; null, gdy szablon wymaga krótkiej formy, której nie ma. */
function titleCandidates(heading: string, shard: HighlightsShard, h: Highlight, name = subjectOf(shard, h)): string[] {
  const subject = lowerFirst(name);
  const unit = unitOf(shard, h);
  const phrase = h.indicatorId ? PHRASES[h.indicatorId] : undefined;
  const w = levelWords(h.level);
  const c = h.compare;
  switch (c.kind) {
    case 'M':
      // Krótka forma w dopełniaczu („więcej nowych mieszkań”), a bez niej nazwa tematu przed porównaniem.
      return [
        ...(phrase ? [` niż ${TYPICAL[h.level]}`, ' niż przeciętnie', ''].map((tail) => `${heading}: ${times(c.ratio)} ${phrase}${tail}`) : []),
        `${heading}: ${subject} – ${times(c.ratio)} niż ${TYPICAL[h.level]}`,
        `${heading}: ${subject} – ${times(c.ratio)} niż przeciętnie`,
      ];
    case 'K': {
      const most = c.dir === 1 ? 'najwięcej' : 'najmniej';
      if (c.rank === 1) return [...(phrase ? [`${heading}: ${most} ${phrase} wśród ${c.total} ${w.genPl}`] : []), `${heading}: ${subject} – ${most} wśród ${c.total} ${w.genPl}`];
      const place = `${c.beyond + 1}. ${c.dir === 1 ? 'miejsce' : 'najniższa wartość'} w Polsce`;
      return [`${heading}: ${subject} ${valueText(h.value, unit)} – ${place}`, `${heading}: ${subject} – ${place}`];
    }
    case 'R':
      return [`${heading}: ${subject} ${valueText(h.value, unit)} – ${c.count} z ${c.total} ${w.genPl} ma tyle lub ${c.dir === 1 ? 'więcej' : 'mniej'}`];
    case 'Z':
      return [`${heading}: ${subject} ${changeText(h, unit)} od ${c.fromYear}`];
    case 'J':
      return [`${heading}: ${subject} i ${lowerFirst(indicatorOf(shard, c.second)?.[1] ?? '')} – ${ONLY_SUCH[h.level]} w Polsce`];
    default:
      return [];
  }
}

/** Tytuł ≤ 65 znaków z faktu głównego; null = fallback `pageTitle` (brak krótkiej formy, za długi, powtórzony). */
export function highlightTitle(heading: string, shard: HighlightsShard, h: Highlight, used?: ReadonlySet<string>): string | null {
  return titleCandidates(heading, shard, h).find((t) => t.length <= TITLE_MAX && !used?.has(t)) ?? null;
}

/** Krótsza nazwa tematu do tytułu (titleIndicatorName); null, gdy nie jest krótsza od nazwy z pliku. */
function shorterName(shard: HighlightsShard, h: Highlight): string | null {
  const ind = indicatorOf(shard, h.indicatorId);
  if (!ind) return null;
  const short = titleIndicatorName({ id: ind[0], name: ind[1], unit: ind[2] });
  return short.length < ind[1].length ? short : null;
}

/** „<Nazwa>: <N>. miejsce w Polsce – <krótka nazwa> (<rok>)” – tylko fakt K z pierwszej lub ostatniej dziesiątki kraju. */
function rankTitle(heading: string, shard: HighlightsShard, h: Highlight): string | null {
  const c = h.compare;
  if (c.kind !== 'K' || c.beyond + 1 > RANK_TOP) return null;
  const place = c.dir === 1 ? c.beyond + 1 : c.total - c.beyond;
  return `${heading}: ${place}. miejsce w Polsce – ${lowerFirst(shorterName(shard, h) ?? subjectOf(shard, h))} (${h.year})`;
}
const RANK_TOP = 10;
/**
 * Tytuł strony miejsca z faktów (S03): fakt główny, potem kolejne wyróżniki, potem krótsze nazwy wskaźników,
 * na końcu miejsce w rankingu kraju. Każda próba ≤ 65 znaków i nieużyta; null = fallback `pageTitle`.
 */
export function placeTitle(heading: string, shard: HighlightsShard, cards: readonly HighlightCard[], used?: ReadonlySet<string>): string | null {
  const facts = cards.map((c) => c.highlight).filter((h) => h.type !== 'T' && h.type !== 'P' && h.indicatorId !== null);
  const tries = [
    ...facts.flatMap((h) => titleCandidates(heading, shard, h)),
    ...facts.flatMap((h) => {
      const short = shorterName(shard, h);
      return short ? titleCandidates(heading, shard, h, short) : [];
    }),
    ...facts.flatMap((h) => rankTitle(heading, shard, h) ?? []),
  ];
  return tries.find((t) => t.length <= TITLE_MAX && !used?.has(t)) ?? null;
}

/** Początek zdania wyróżnika do roku włącznie („Temat: wartość (2025).”), bez porównania (do opisu). */
export const firstClause = (s: string) => `${(/^.*?\(\d{4}\)/u.exec(s)?.[0] ?? s).replace(/\.$/, '')}.`;

/** Opis 120–160 znaków: zdanie faktu głównego, drugi wyróżnik (skrócony), „Dane GUS {rok}.”; null = fallback. */
export function highlightDescription(heading: string, cards: readonly HighlightCard[], main: HighlightCard): string | null {
  const year = Math.max(...cards.map((c) => c.highlight.year));
  const tail = `Dane GUS ${year}.`;
  const second = cards.find((c) => c !== main && c.highlight.indicatorId !== null);
  const lead = `${heading}. ${main.sentence}`;
  const options = [
    ...(second ? [`${lead} ${firstClause(second.sentence)} ${tail}`] : []),
    `${lead} ${tail}`,
    `${heading}. ${firstClause(main.sentence)} ${second ? `${firstClause(second.sentence)} ` : ''}${tail}`,
  ];
  return options.find((d) => d.length >= 120 && d.length <= 160) ?? null;
}

/** Sekcja wyróżników strony miejsca; null, gdy jednostka nie ma wyróżników w pliku. */
export function highlightsSection(teryt: string, heading: string, ctx: HighlightsContext): HighlightsSection | null {
  const cards = highlightCards(ctx.shard, teryt, ctx.names);
  if (cards.length === 0) return null;
  const main = mainHighlight(cards);
  const title = main ? placeTitle(heading, ctx.shard, cards, ctx.usedTitles) : null;
  if (title) ctx.usedTitles?.add(title);
  const models = cards.map((c): HighlightCardModel => {
    const h = c.highlight;
    const subject = subjectOf(ctx.shard, h);
    return {
      type: h.type,
      indicatorId: h.indicatorId,
      theme: indicatorOf(ctx.shard, h.indicatorId)?.[3] ?? null,
      // J łączy dwa tematy – nagłówek z etykiety („Jedyne w Polsce”), nie z pierwszego wskaźnika.
      heading: h.type === 'J' ? c.label : subject || c.label,
      label: c.label,
      number: c.number,
      sentence: c.sentence,
      source: c.source,
      ranking: h.indicatorId && ctx.rankingPath ? ctx.rankingPath(h.indicatorId, h.level) : null,
      visual: highlightVisual(h, unitOf(ctx.shard, h), heading, contextOf(ctx.shard, h)),
    };
  });
  const properties = cards.flatMap((c): PropertyValue[] => {
    const h = c.highlight;
    if (h.indicatorId === null || !Number.isFinite(h.value)) return [];
    const unit = unitOf(ctx.shard, h);
    return [{ '@type': 'PropertyValue', name: `${subjectOf(ctx.shard, h)} (${h.year})`, value: h.value, ...(unit ? { unitText: unit } : {}) }];
  });
  return {
    title,
    description: main ? highlightDescription(heading, cards, main) : null,
    cards: models,
    topic: main ? subjectOf(ctx.shard, main.highlight) : null,
    similar: main ? similarUnits(teryt, mainKey(main.highlight), ctx) : [],
    properties,
    // Szablon zdania razem ze wskaźnikiem: ten sam typ zdania o różnych tematach to różne zdania (audyt S08).
    templates: cards.map((c) => `H-${c.template}:${c.highlight.indicatorId ?? 'P'}`),
    mainFact: main ? `${main.highlight.indicatorId}|${main.highlight.type}` : null,
  };
}

export { accusative, highlightVisual, highlightsHtml, type HighlightVisual } from './highlight-html';
export { buildMainIndex, similarUnits } from './highlight-index';
