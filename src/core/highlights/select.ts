// Dobór 4–8 wyróżników (docs/CIEKAWOSTKI.md §C5): deterministycznie, z różnorodnością, deduplikacją wskaźników
// skorelowanych, regułą uczciwości (mocna i słabsza strona) i korektą powszechności faktu głównego.
import { endsOf } from './scale';
import type { Level } from '../facts/types';
import { candidatesFrom, type Candidate } from './candidates';
import { COMBO, ComboIndex, comboKey, pickCombos, type ComboCandidate } from './combos';
import { CorrelationCache } from './correlation';
import { LEVELS, prepareAll, type Prepared } from './prepare';
import { subjectKey } from './quality';
import type { ComboHighlight, DistTuple, Highlight, HighlightsBuild, HighlightsConfig, HighlightsInput, SourceMeta } from './types';

const byScore = (a: Candidate, b: Candidate) =>
  b.score - a.score || (a.indicatorId as string).localeCompare(b.indicatorId as string) || a.type.localeCompare(b.type);

interface Limits {
  config: HighlightsConfig;
  corr: CorrelationCache;
}

const keys = new WeakMap<Prepared, string>();
/** Klucz tematu wskaźnika (quality.ts), liczony raz na wskaźnik × poziom. */
const keyOf = (p: Prepared): string => keys.get(p) ?? (keys.set(p, subjectKey(p.meta.name, p.meta.unit)).get(p) as string);

/** Czy kandydat mieści się w ograniczeniach; strict = także temat i korelacja (w drugim przebiegu wypełnienia luzujemy). */
function fits(c: Candidate, picked: readonly Candidate[], lim: Limits, strict: boolean): boolean {
  const th = lim.config.thresholds;
  let cat = 0;
  let catType = 0;
  let type = 0;
  for (const x of picked) {
    // Ten sam wskaźnik albo ten sam temat innym wskaźnikiem („Dzieci w żłobkach” i „Dzieci objęte opieką w żłobkach”).
    if (x.indicatorId === c.indicatorId || keyOf(x.p) === keyOf(c.p)) return false;
    if (strict && x.p.meta.topic === c.p.meta.topic) return false;
    if (strict && lim.corr.abs(x.p, c.p) >= th.correlation) return false;
    if (x.p.meta.category === c.p.meta.category) {
      cat++;
      if (x.type === c.type) catType++;
    }
    if (x.type === c.type) type++;
  }
  return cat < th.perCategory && catType < th.perCategoryType && type < th.perType;
}

/** Wybór dla jednej jednostki: mocni kandydaci, uczciwość, wypełnienie miękkimi, karta P, potem T. */
export function selectUnit(all: Candidate[], lim: Limits): Highlight[] {
  const th = lim.config.thresholds;
  // Powtórzony temat (W42-H10): zostaje wskaźnik z najnowszym rokiem, starszy nie startuje.
  const newestOf = new Map<string, number>();
  for (const c of all) newestOf.set(keyOf(c.p), Math.max(newestOf.get(keyOf(c.p)) ?? 0, c.year));
  const sorted = all.filter((c) => c.year >= (newestOf.get(keyOf(c.p)) as number)).sort(byScore);
  const strong = sorted.filter((c) => !c.soft && c.score >= th.minScore);
  const picked: Candidate[] = [];
  for (const c of strong) if (picked.length < th.maxCount && fits(c, picked, lim, true)) picked.push(c);
  // Uczciwość: same plusy albo same minusy → najsłabszy ustępuje najmocniejszemu kandydatowi z drugiej strony.
  const directed = picked.filter((c) => c.valDir !== 0);
  const sides = new Set(directed.map((c) => Math.sign(c.valDir)));
  if (directed.length >= 2 && sides.size === 1) {
    const weakest = directed[directed.length - 1];
    const rest = picked.filter((c) => c !== weakest);
    const other = sorted.find((c) => !c.soft && Math.sign(c.valDir) === -[...sides][0] && c.score >= th.fairnessShare * weakest.score && fits(c, rest, lim, true));
    if (other) picked.splice(picked.indexOf(weakest), 1, other);
  }
  const strongCount = picked.length;
  for (const strict of [true, false]) {
    for (const c of sorted) {
      if (picked.length >= th.minCount) break;
      if (c.type !== 'T' && !picked.includes(c) && fits(c, picked, lim, strict)) picked.push(c);
    }
  }
  const out: Highlight[] = picked.map(strip);
  const typical = new Set(all.filter((c) => c.type === 'T').map((c) => c.indicatorId)).size;
  if (strongCount < 3 && typical >= 3 && out.length < th.maxCount) {
    const of = new Set(all.map((c) => c.indicatorId)).size;
    const any = all[0];
    out.push({ type: 'P', indicatorId: null, level: any.level, year: any.year, value: typical, compare: { kind: 'P', typical, of }, score: lim.config.typeWeights.P });
  }
  for (const c of sorted) {
    if (out.length >= th.minCount) break;
    if (c.type === 'T' && fits(c, picked, lim, false)) {
      picked.push(c);
      out.push(strip(c));
    }
  }
  return ordered(out);
}

/** Kolejność zestawu: wyróżniki bez T/P według punktów, potem T/P (J jak zwykły wyróżnik). */
export function ordered(list: readonly Highlight[]): Highlight[] {
  const soft = (h: Highlight) => h.type === 'T' || h.type === 'P';
  const by = (a: Highlight, b: Highlight) => b.score - a.score;
  return [...list.filter((h) => !soft(h)).sort(by), ...list.filter(soft).sort(by)];
}

function strip(c: Candidate): Highlight {
  return { type: c.type, indicatorId: c.indicatorId, level: c.level, year: c.year, value: c.value, compare: c.compare, score: c.score };
}

const leadKey = (h: Highlight | undefined): string | null => {
  if (!h || h.type === 'T' || h.type === 'P') return null;
  const c = h.compare;
  const dir = 'dir' in c ? c.dir : c.kind === 'M' ? (c.ratio > 1 ? 1 : -1) : 0;
  return `${h.indicatorId}|${h.type}|${dir}`;
};

/**
 * Wskaźniki prawie identyczne (|r| ≥ duplicate na tym samym poziomie) to jedna miara: zostaje wskaźnik główny,
 * potem ten z większą liczbą jednostek (np. noclegi z biblioteki i „Noclegi udzielone turystom na 1000 ludności”).
 */
export function dropDuplicates(list: readonly Prepared[], corr: CorrelationCache, limit: number): Prepared[] {
  const pref = (p: Prepared) => (p.meta.id.startsWith('b') ? 1 : 0);
  const order = [...list].sort((a, b) => pref(a) - pref(b) || b.at.size - a.at.size || a.meta.id.localeCompare(b.meta.id));
  const kept: Prepared[] = [];
  for (const p of order) if (!kept.some((q) => corr.abs(p, q) >= limit)) kept.push(p);
  return list.filter((p) => kept.includes(p));
}

/** Wyróżniki wszystkich jednostek (te same dane = ten sam wynik; bez losowości i zegara). */
export function buildHighlights(inp: HighlightsInput): HighlightsBuild {
  const { list, levels } = prepareAll(inp);
  const meta = new Map<string, SourceMeta>();
  const dist = new Map<string, Partial<Record<Level, DistTuple>>>();
  const scale: NonNullable<HighlightsBuild['scale']> = new Map();
  const names = new Map(inp.units.map((u) => [u.teryt, u.name]));
  for (const p of list) {
    meta.set(p.meta.id, p.meta);
    (scale.get(p.meta.id) ?? scale.set(p.meta.id, {}).get(p.meta.id)!)[p.level] = { sorted: p.sorted, ends: endsOf(p.at, p.sorted, (t) => names.get(t) ?? t) };
    (dist.get(p.meta.id) ?? dist.set(p.meta.id, {}).get(p.meta.id) as Partial<Record<Level, DistTuple>>)[p.level] = p.dist;
  }
  const byUnit = new Map<string, Highlight[]>();
  const combos = new Map<string, ComboHighlight[]>();
  const th = inp.config.thresholds;
  for (const level of LEVELS) {
    const ids = levels[level].ids;
    const corr = new CorrelationCache(Math.min(th.minCommonUnits, Math.floor(ids.length * 0.8)));
    const own = dropDuplicates(list.filter((p) => p.level === level), corr, th.duplicate);
    const newest = Math.max(0, ...own.map((p) => p.year));
    const lim: Limits = { config: inp.config, corr };
    const cands = new Map<string, Candidate[]>();
    for (const t of ids) {
      const ctx = { teryt: t, population: inp.population[t] ?? null, ring: inp.neighbours[t], config: inp.config };
      const list2 = own.flatMap((p: Prepared) => candidatesFrom(p, ctx, newest));
      if (list2.length) cands.set(t, list2);
    }
    // Kandydaci J (combos.ts) po wyborze mocnych kandydatów: pary z wybranych K/R miejsca.
    const index = new ComboIndex(ids, corr, inp.config);
    const jCands = new Map<string, ComboCandidate[]>();
    for (const [t, cs] of cands) {
      const hs = selectUnit(cs, lim);
      const picked = cs.filter((c) => hs.some((h) => h.indicatorId === c.indicatorId && h.type === c.type));
      const js = index.candidates(t, picked, cs);
      if (js.length) jCands.set(t, js);
    }
    // Korekta powszechności: ten sam fakt główny na > commonShare jednostek → × commonFactor, najwyżej commonPasses razy.
    // J liczy się do niej, gdy wyprzedza najmocniejszy zwykły wyróżnik miejsca.
    const factor = new Map<string, number>();
    const adjust = <C extends { key: string; score: number }>(c: C): C => (factor.has(c.key) ? { ...c, score: c.score * (factor.get(c.key) as number) } : c);
    let result = new Map<string, Highlight[]>();
    let picks = new Map<string, ComboHighlight[]>();
    for (let pass = 0; pass <= th.commonPasses; pass++) {
      result = new Map();
      picks = new Map();
      const counts = new Map<string, number>();
      const bump = (k: string | null) => {
        if (k) counts.set(k, (counts.get(k) ?? 0) + 1);
      };
      for (const [t, cs] of cands) {
        const js = jCands.get(t);
        const all = selectUnit(factor.size ? cs.map(adjust) : cs, lim);
        const { combos: j, regular: hs } = js ? pickCombos(factor.size ? js.map(adjust) : js, all, inp.config) : { combos: [], regular: all };
        result.set(t, hs);
        bump(leadKey(hs[0]));
        if (!j.length) continue;
        picks.set(t, j);
        if (j[0].score > (leadKey(hs[0]) ? hs[0].score : 0)) bump(comboKey(j[0]));
      }
      const over = [...counts].filter(([, n]) => n > th.commonShare * cands.size).map(([k]) => k);
      if (!over.length || pass === th.commonPasses) break;
      for (const k of over) factor.set(k, (factor.get(k) ?? 1) * inp.config.thresholds.commonFactor);
    }
    // Rzadkość: J najwyżej na maxShare jednostek poziomu (najmocniejsze J); pozostałe wracają do zwykłego zestawu.
    const capped = [...picks].sort(([a, x], [b, y]) => y[0].score - x[0].score || a.localeCompare(b)).slice(Math.floor(COMBO.maxShare * cands.size));
    for (const [t] of capped) {
      picks.delete(t);
      const cs = cands.get(t) as Candidate[];
      result.set(t, selectUnit(factor.size ? cs.map(adjust) : cs, lim));
    }
    // byUnit = pełny zestaw miejsca (J na swoim miejscu według punktów); combos = same J.
    for (const [t, hs] of result) byUnit.set(t, ordered([...hs, ...(picks.get(t) ?? [])]));
    for (const [t, j] of picks) combos.set(t, j);
  }
  return { byUnit, combos, meta, dist, scale };
}
