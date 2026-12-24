// Mini-kontekst karty wyróżnika (docs/CIEKAWOSTKI.md §C9), wersja uproszczona (13.12.2026, prośba właściciela:
// „logiczne, ładne, minimalistyczne, bardzo proste”). Dwa wzory zamiast czterech wykresów:
// 1) słupki z podpisem i liczbą w każdym wierszu – porównanie dwóch wartości (M: miejsce i typowe miejsce,
//    Z: rok początkowy i ostatni, S: miejsce i najbliższy sąsiad); bez osi i legendy, bo każdy wiersz mówi, co to jest;
// 2) pasek „wyżej niż X% gmin” (K/R/T/J, core/highlights/scale.ts): wypełnienie = miejsce w stawce, kreska = typowa jednostka,
//    na końcach miejsca z najniższą i najwyższą wartością w kraju.
// Tekst w zwykłym HTML (zawija się, nie nachodzi na siebie), kolory z tokenów, bez animacji.
import { levelWords, num, valueText } from '@/core/highlights/sentences';
import { scaleView, shortText, type ScaleEnd } from '@/core/highlights/scale';
import type { DistTuple, EndsTuple, Highlight } from '@/core/highlights/types';
import type { Level } from '@/core/facts/types';

export interface HighlightContextProps {
  highlight: Highlight;
  unit: string;
  name: string;
  /** Rozkład kraju z pliku (`dist`) – mediana do skali K/R/T/J. */
  dist?: DistTuple | null;
  /** Miejsca z najniższą i najwyższą wartością w kraju. */
  ends?: EndsTuple | null;
}

const TYPICAL: Record<Level, string> = { gmi: 'typowa gmina', pow: 'typowy powiat', woj: 'typowe województwo' };
const NEIGHBOUR: Record<Level, { max: string; min: string }> = {
  gmi: { max: 'sąsiednia gmina z najwyższą wartością', min: 'sąsiednia gmina z najniższą wartością' },
  pow: { max: 'sąsiedni powiat z najwyższą wartością', min: 'sąsiedni powiat z najniższą wartością' },
  woj: { max: 'sąsiednie województwo z najwyższą wartością', min: 'sąsiednie województwo z najniższą wartością' },
};

/** Liczba w wierszu: krótka jednostka (%, zł) zostaje, długą („na 1000 mieszkańców”) podaje już duża liczba karty. */
const short = (v: number, unit: string) => (unit.length <= 3 ? valueText(v, unit) : num(v));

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

function End({ end, unit, align }: { end: ScaleEnd; unit: string; align: string }) {
  return (
    <span className={`flex min-w-0 flex-1 flex-col ${align}`}>
      <span>{end.title}</span>
      {end.text !== null && <span className="font-semibold tabular-nums text-tusz">{shortText(end.text, unit)}</span>}
      {end.place && <span className="max-w-full break-words">{end.place}</span>}
    </span>
  );
}

/** Pasek „wyżej niż X%”: wypełniony do miejsca w stawce, kreska typowej jednostki w połowie, pod spodem końce skali. */
function Scale({ h, name, unit, dist, ends }: { h: Highlight; name: string; unit: string; dist?: DistTuple | null; ends?: EndsTuple | null }) {
  const x = scaleView(h, unit, name, dist, ends);
  if (!x) return null;
  return (
    <div role="img" aria-label={x.label} className="flex flex-col gap-2" data-slot="highlight-context" data-kind="dist">
      <p className="m-0 text-sm font-semibold text-tusz" aria-hidden="true">{x.headline}</p>
      <div className="relative py-1" aria-hidden="true">
        <div className="h-2 w-full bg-kalka">
          <div className="h-2 bg-tusz" data-slot="scale-fill" style={{ width: `${Math.max(1, x.at)}%` }} />
        </div>
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-olowek" />
      </div>
      <div className="flex justify-between gap-3 text-xs text-olowek" aria-hidden="true">
        <End end={x.low} unit={unit} align="items-start" />
        {x.typical && <End end={x.typical} unit={unit} align="items-center text-center" />}
        <End end={x.high} unit={unit} align="items-end text-right" />
      </div>
    </div>
  );
}

export function HighlightContext({ highlight: h, unit, name, dist, ends }: HighlightContextProps) {
  const c = h.compare;
  switch (c.kind) {
    case 'K':
    case 'R':
    case 'J':
    case 'T':
      return <Scale h={h} name={name} unit={unit} dist={dist} ends={ends} />;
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
