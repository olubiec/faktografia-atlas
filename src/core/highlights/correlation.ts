// Korelacja wskaźników (Spearman: Pearson na percentylach) liczona leniwie i trzymana w pamięci podręcznej.
// Służy do tego, żeby jedno miejsce nie dostało pięciu faktów o tym samym (np. trzy miary kanalizacji, dwie miary REGON).
import type { Prepared } from './prepare';

export class CorrelationCache {
  private readonly ids = new Map<Prepared, number>();
  private readonly cache = new Map<number, number>();
  private readonly minCommon: number;

  constructor(minCommon: number) {
    this.minCommon = minCommon;
  }

  private idOf(p: Prepared): number {
    let id = this.ids.get(p);
    if (id === undefined) {
      id = this.ids.size;
      this.ids.set(p, id);
    }
    return id;
  }

  /** |r| dwóch wskaźników tego samego poziomu; za mało wspólnych jednostek = 0 (nie blokujemy). */
  abs(a: Prepared, b: Prepared): number {
    if (a === b) return 1;
    if (a.level !== b.level) return 0;
    const i = this.idOf(a);
    const j = this.idOf(b);
    const key = i < j ? i * 1_000_003 + j : j * 1_000_003 + i;
    const hit = this.cache.get(key);
    if (hit !== undefined) return hit;
    const r = Math.abs(pearson(a.pct, b.pct, this.minCommon));
    this.cache.set(key, r);
    return r;
  }
}

/** Pearson na wspólnych (nie-NaN) pozycjach. */
export function pearson(x: Float64Array, y: Float64Array, minCommon: number): number {
  let n = 0;
  let sx = 0;
  let sy = 0;
  for (let k = 0; k < x.length; k++) {
    if (Number.isNaN(x[k]) || Number.isNaN(y[k])) continue;
    n++;
    sx += x[k];
    sy += y[k];
  }
  if (n < minCommon) return 0;
  const mx = sx / n;
  const my = sy / n;
  let cov = 0;
  let vx = 0;
  let vy = 0;
  for (let k = 0; k < x.length; k++) {
    if (Number.isNaN(x[k]) || Number.isNaN(y[k])) continue;
    const dx = x[k] - mx;
    const dy = y[k] - my;
    cov += dx * dy;
    vx += dx * dx;
    vy += dy * dy;
  }
  return vx > 0 && vy > 0 ? cov / Math.sqrt(vx * vy) : 0;
}
