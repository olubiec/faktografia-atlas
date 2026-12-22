// Mini-kontekst karty wyróżnika (docs/CIEKAWOSTKI.md §C9), wersja uproszczona (13.12.2026, prośba właściciela:
// „logiczne, ładne, minimalistyczne, bardzo proste”). Dwa wzory zamiast czterech wykresów:
// 1) słupki z podpisem i liczbą w każdym wierszu – porównanie dwóch wartości (M: miejsce i typowe miejsce,
//    Z: rok początkowy i ostatni, S: miejsce i najbliższy sąsiad); bez osi i legendy, bo każdy wiersz mówi, co to jest;
// 2) skala „najmniej – najwięcej” z kropką miejsca (K/R/T) – gdzie miejsce leży wśród wszystkich jednostek poziomu.
// Tekst w zwykłym HTML (zawija się, nie nachodzi na siebie), kolory z tokenów, bez animacji.
import { levelWords, num, valueText } from '@/core/highlights/sentences';
import type { DistTuple, Highlight } from '@/core/highlights/types';
import type { Level } from '@/core/facts/types';

export interface HighlightContextProps {
  highlight: Highlight;
  unit: string;
  name: string;
  /** Rozkład kraju z pliku (`dist`) – mediana i zakres do skali K/R/T. */
  dist?: DistTuple | null;
}

const TYPICAL: Record<Level, string> = { gmi: 'typowa gmina', pow: 'typowy powiat', woj: 'typowe województwo' };
const NEIGHBOUR: Record<Level, { max: string; min: string }> = {
  gmi: { max: 'sąsiednia gmina z najwyższą wartością', min: 'sąsiednia gmina z najniższą wartością' },
  pow: { max: 'sąsiedni powiat z najwyższą wartością', min: 'sąsiedni powiat z najniższą wartością' },
  woj: { max: 'sąsiednie województwo z najwyższą wartością', min: 'sąsiednie województwo z najniższą wartością' },
};

/** Liczba w wierszu: krótka jednostka (%, zł) zostaje, długą („na 1000 mieszkańców”) podaje już duża liczba karty. */
const short = (v: number, unit: string) => (unit.length <= 3 ? valueText(v, unit) : num(v));
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

interface Row {
  label: string;
  value: number;
  /** Wiersz miejsca: ciemny słupek i pogrubiony tekst. */
  me?: boolean;
}

interface BarsProps {
  rows: Row[];
  unit: string;
  kind: 'dist' | 'change' | 'neighbours';
  label: string;
}

/** Słupki poziome od zera. Przy wartościach ujemnych słupki skłamałyby – zostają same wiersze z liczbami. */
function Bars({ rows, unit, kind, label }: BarsProps) {
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows.every((r) => r.value >= 0) && max > 0;
  return (
    <div role="img" aria-label={label} className="flex flex-col gap-2" data-slot="highlight-context" data-kind={kind}>
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-1" aria-hidden="true">
          <p className={`m-0 flex min-w-0 items-baseline justify-between gap-3 text-sm ${r.me ? 'font-semibold text-tusz' : 'text-olowek'}`}>
            <span className="min-w-0 break-words">{r.label}</span>
            <span className="shrink-0 tabular-nums">{short(r.value, unit)}</span>
          </p>
          {bars && (
            <div className="h-2 w-full bg-kalka">
              {/* Najmniejszy słupek ma choć wąski ślad, żeby było widać, że wartość jest, tylko mała. */}
              <div className={`h-2 ${r.me ? 'bg-tusz' : 'bg-olowek'}`} style={{ width: `${Math.max(1, (r.value / max) * 100)}%` }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** Pozycja 0–1 miejsca na skali „najmniej → najwięcej”: z miejsca w rankingu (K), inaczej z rozkładu kraju. */
function scalePosition(h: Highlight, dist: DistTuple | null | undefined): number | null {
  const c = h.compare;
  if (c.kind === 'K' && c.total > 1) {
    const fromEnd = (c.rank - 1) / (c.total - 1);
    return c.dir === 1 ? 1 - fromEnd : fromEnd;
  }
  if (dist) {
    const [, lo, hi] = dist;
    if (hi > lo) return clamp01((h.value - lo) / (hi - lo));
  }
  if (c.kind === 'R' || c.kind === 'J') return c.dir === 1 ? 1 : 0;
  if (c.kind === 'T') return 0.5;
  return null;
}

function Scale({ h, name, unit, dist }: { h: Highlight; name: string; unit: string; dist?: DistTuple | null }) {
  const x = scalePosition(h, dist);
  if (x === null) return null;
  const words = levelWords(h.level);
  const median = dist ? dist[0] : null;
  const label = `${name}: ${valueText(h.value, unit)}${median !== null ? `; mediana ${words.genPl} w Polsce: ${valueText(median, unit)}` : ''}`;
  // Kropka cała w polu także na samym brzegu (1. albo ostatnie miejsce).
  const pct = `${(1.5 + x * 97).toFixed(1)}%`;
  return (
    <div role="img" aria-label={label} className="flex flex-col gap-1" data-slot="highlight-context" data-kind="dist">
      <p className="m-0 text-xs text-olowek" aria-hidden="true">{`${name} wśród wszystkich ${words.genPl} w Polsce`}</p>
      <div className="relative h-4 w-full" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linia" />
        <div className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 bg-tusz" style={{ left: pct }} />
      </div>
      <p className="m-0 flex justify-between gap-3 text-xs text-olowek" aria-hidden="true">
        <span>najmniej</span>
        <span>najwięcej</span>
      </p>
    </div>
  );
}

export function HighlightContext({ highlight: h, unit, name, dist }: HighlightContextProps) {
  const c = h.compare;
  switch (c.kind) {
    case 'K':
    case 'R':
    case 'J':
    case 'T':
      return <Scale h={h} name={name} unit={unit} dist={dist} />;
    case 'M': {
      const words = levelWords(h.level);
      const label = `${name}: ${valueText(h.value, unit)}; mediana ${words.genPl} w Polsce: ${valueText(c.median, unit)}`;
      const rows = [
        { label: name, value: h.value, me: true },
        { label: TYPICAL[h.level], value: c.median },
      ];
      return <Bars rows={rows} unit={unit} kind="dist" label={label} />;
    }
    case 'Z': {
      const label = `${name}: ${valueText(c.fromValue, unit)} w ${c.fromYear}, ${valueText(h.value, unit)} w ${h.year}`;
      const rows = [
        { label: String(c.fromYear), value: c.fromValue },
        { label: String(h.year), value: h.value, me: true },
      ];
      return <Bars rows={rows} unit={unit} kind="change" label={label} />;
    }
    case 'S': {
      const above = h.value > c.max;
      const other = above ? c.max : c.min;
      const label = `${name}: ${valueText(h.value, unit)}; ${c.count} sąsiadów od ${num(c.min)} do ${num(c.max)}`;
      const rows = [
        { label: name, value: h.value, me: true },
        { label: above ? NEIGHBOUR[h.level].max : NEIGHBOUR[h.level].min, value: other },
      ];
      return <Bars rows={rows} unit={unit} kind="neighbours" label={label} />;
    }
    case 'W':
      return <p className="m-0 text-sm text-olowek" data-slot="highlight-context" data-kind="woj">{`${c.rank}. miejsce z ${c.total} ${levelWords(h.level).genPl} województwa`}</p>;
    default:
      return null;
  }
}
