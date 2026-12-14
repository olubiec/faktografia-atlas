// Wyróżnik J – „jedyne w Polsce” (W42-H08): miejsce jest w skrajnych 5% dwóch niepowiązanych wskaźników (|r| < 0,3)
// z popularnych kategorii i żadna inna jednostka poziomu nie ma tego połączenia. Kandydaci liczeni po wyborze mocnych kandydatów: para = wybrany K/R
// miejsca + każdy inny wskaźnik, w którym miejsce jest skrajne (bez pełnego iloczynu par wskaźników).
import type { Candidate } from './candidates';
import type { CorrelationCache } from './correlation';
import { rankOf, type Prepared } from './prepare';
import { COMBO_TAIL_PCT } from './sentences';
import type { ComboHighlight, Dir, Highlight, HighlightsConfig } from './types';

/**
 * Progi J (stałe zadania W42-H08; do config/highlights.json, gdy właściciel zechce je stroić).
 * tail – skrajne 5% z każdej strony · maxR – para niepowiązana · maxUnits – tylko ta jednostka ma to połączenie ·
 * minWeight – oba wskaźniki z popularnych kategorii (waga ≥ 0,9: pieniądze, praca, mieszkania, ludność, dzieci, zdrowie,
 * bezpieczeństwo) · perUnit – najwyżej jeden J na miejsce · maxShare – J ma najwyżej taka część jednostek poziomu (najmocniejsze J), żeby „jedyne” było rzadkie.
 */
export const COMBO = { tail: COMBO_TAIL_PCT / 100, maxR: 0.3, maxUnits: 1, minWeight: 0.9, maxShare: 0.25, perUnit: 1 } as const;

export interface ComboCandidate extends ComboHighlight {
  /** Klucz powszechności: para wskaźników + typ + kierunki. */
  key: string;
  valDir: number;
}

/** Klucz powszechności J: para wskaźników (w kolejności alfabetycznej) + typ + kierunki. */
export const comboKey = (h: ComboHighlight): string => {
  const pair = [h.indicatorId, h.compare.second].sort().join('+');
  return `${pair}|J|${h.compare.dir}${h.compare.secondDir}`;
};

const valOf = (p: Prepared): number => (p.meta.valence === 'u' ? 1 : p.meta.valence === 'd' ? -1 : 0);
const strengthOf = (rank: number, n: number) => -Math.log10(Math.max(rank / n, 1 / n));

/** Skrajności wskaźników jednego poziomu: kierunek ogona (±1) po indeksie jednostki, 0 = poza skrajnymi 10%. */
export class ComboIndex {
  private readonly index: Map<string, number>;
  private readonly ext = new Map<Prepared, Int8Array>();
  private readonly lists = new Map<Prepared, number[]>();
  private readonly counts = new Map<string, [number, number]>();
  private readonly ids = new Map<Prepared, number>();
  private readonly corr: CorrelationCache;
  private readonly config: HighlightsConfig;

  constructor(ids: readonly string[], corr: CorrelationCache, config: HighlightsConfig) {
    this.corr = corr;
    this.config = config;
    this.index = new Map(ids.map((t, i) => [t, i]));
  }

  /** Kierunek skrajności jednostki we wskaźniku (0 = nie jest w skrajnych 10% albo za mało jednostek). */
  dirOf(p: Prepared, teryt: string): number {
    const i = this.index.get(teryt);
    return i === undefined ? 0 : this.extOf(p)[i];
  }

  private extOf(p: Prepared): Int8Array {
    let e = this.ext.get(p);
    if (e) return e;
    e = new Int8Array(this.index.size);
    const list: number[] = [];
    const n = p.sorted.length;
    if (n >= this.config.thresholds.rareMinUnits) {
      for (const [t, v] of p.at) {
        const r = rankOf(p.sorted, v);
        const i = this.index.get(t);
        if (i !== undefined && r.rank / n <= COMBO.tail) {
          e[i] = r.dir;
          list.push(i);
        }
      }
    }
    this.ext.set(p, e);
    this.lists.set(p, list);
    return e;
  }

  private idOf(p: Prepared): number {
    let id = this.ids.get(p);
    if (id === undefined) this.ids.set(p, (id = this.ids.size));
    return id;
  }

  /** [ile jednostek ma obie skrajności w tych kierunkach, ile ma wartości obu wskaźników]. */
  count(a: Prepared, da: number, b: Prepared, db: number): [number, number] {
    const [x, dx, y, dy] = this.idOf(a) < this.idOf(b) ? [a, da, b, db] : [b, db, a, da];
    const key = `${this.idOf(x)}|${dx}|${this.idOf(y)}|${dy}`;
    const hit = this.counts.get(key);
    if (hit) return hit;
    const ex = this.extOf(x);
    const ey = this.extOf(y);
    let both = 0;
    for (const i of this.lists.get(x) as number[]) if (ex[i] === dx && ey[i] === dy) both++;
    let total = 0;
    for (let i = 0; i < x.pct.length; i++) if (!Number.isNaN(x.pct[i]) && !Number.isNaN(y.pct[i])) total++;
    const res: [number, number] = [both, total];
    this.counts.set(key, res);
    return res;
  }

  /** Mnożnik kar kandydata (mała próba, skok, świeżość) odczytany z jego punktów. */
  private penaltyOf(c: Candidate): number {
    const r = rankOf(c.p.sorted, c.value);
    const base = strengthOf(r.rank, c.p.sorted.length) * (this.config.typeWeights as Record<string, number>)[c.type] * c.p.meta.weight;
    return base > 0 ? c.score / base : 1;
  }

  /** Kandydaci J jednostki: picked = wybrane wyróżniki (K/R z nich tworzą pary), all = wszyscy kandydaci jednostki. */
  candidates(teryt: string, picked: readonly Candidate[], all: readonly Candidate[]): ComboCandidate[] {
    // Kolejność niezależna od kolejności źródeł: pierwszy w parze = mocniejszy wybrany wyróżnik, remis = id.
    const order = (a: Candidate, b: Candidate) => b.score - a.score || a.p.meta.id.localeCompare(b.p.meta.id);
    const extreme = (c: Candidate) => (c.type === 'K' || c.type === 'R') && c.p.meta.weight >= COMBO.minWeight && this.dirOf(c.p, teryt) !== 0;
    const extremes = all.filter(extreme).sort(order);
    const firsts = picked.filter(extreme).sort(order);
    const seen = new Set<string>();
    const out: ComboCandidate[] = [];
    for (const a of firsts) {
      const da = this.dirOf(a.p, teryt) as Dir;
      for (const b of extremes) {
        if (b.p === a.p || b.p.level !== a.p.level) continue;
        const pair = [a.p.meta.id, b.p.meta.id].sort().join('+');
        if (seen.has(pair)) continue;
        seen.add(pair);
        const db = this.dirOf(b.p, teryt) as Dir;
        const [count, total] = this.count(a.p, da, b.p, db);
        if (count < 1 || count > COMBO.maxUnits) continue;
        const r = this.corr.abs(a.p, b.p);
        if (r >= COMBO.maxR) continue;
        const score = strengthOf(count, total) * this.config.typeWeights.K * Math.min(a.p.meta.weight, b.p.meta.weight) * Math.min(this.penaltyOf(a), this.penaltyOf(b));
        const h: ComboHighlight = {
          type: 'J', indicatorId: a.p.meta.id, level: a.level, year: a.year, value: a.value, score,
          compare: { kind: 'J', dir: da, second: b.p.meta.id, secondDir: db, secondYear: b.year, secondValue: b.value, count, total, r },
        };
        out.push({ ...h, key: comboKey(h), valDir: Math.sign(da * valOf(a.p) + db * valOf(b.p)) });
      }
    }
    return out;
  }
}

/**
 * Dobór J jednostki: najmocniejszy z punktami ≥ minScore (najwyżej COMBO.perUnit), wskaźniki J się nie powtarzają.
 * Karta pierwszego wskaźnika pary jest już w J (zdanie podaje jego wartość), więc J zajmuje jej miejsce, gdy ma więcej
 * punktów. Bez takiej karty J dochodzi do zestawu albo – przy pełnym – wypiera najsłabszy wyróżnik (zostaje ≥ minCount).
 * Wskaźnik karty jest unikalny w zestawie (J nosi id pierwszego wskaźnika). Liczba kart nigdy nie maleje.
 */
export function pickCombos(cands: readonly ComboCandidate[], regular: readonly Highlight[], config: HighlightsConfig): { combos: ComboHighlight[]; regular: Highlight[] } {
  const th = config.thresholds;
  const sorted = [...cands].sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
  const kept = [...regular];
  const used = new Set<string>();
  const combos: ComboHighlight[] = [];
  for (const c of sorted) {
    if (combos.length >= Math.min(th.perType, COMBO.perUnit) || c.score < th.minScore) break;
    if (used.has(c.indicatorId) || used.has(c.compare.second)) continue;
    const own = kept.find((h) => h.indicatorId === c.indicatorId);
    const out = own ?? (kept.length + combos.length >= th.maxCount ? kept.reduce<Highlight | null>((w, h) => (!w || h.score <= w.score ? h : w), null) : null);
    if (own && own.score >= c.score) continue;
    if (!own && kept.length + combos.length >= th.maxCount && (!out || out.score >= c.score || kept.length <= th.minCount)) continue;
    if (out) kept.splice(kept.indexOf(out), 1);
    used.add(c.indicatorId).add(c.compare.second);
    combos.push({ type: c.type, indicatorId: c.indicatorId, level: c.level, year: c.year, value: c.value, compare: c.compare, score: c.score });
  }
  return { combos, regular: kept };
}
