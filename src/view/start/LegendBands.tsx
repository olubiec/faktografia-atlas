// Progi klas legendy mapy na wykresach kart ról: cienkie linie z liczbami i podpis klasy gminy. Bez kolorów legendy – wykres jest neutralny.
// SVG (linie) i HTML (liczby, podpis) – napisy mają stały rozmiar z tokenów.
import { formatValue } from '../../core/format/number';
import type { DistEntry } from '../../core/facts/percentile-types';
import { bandText, labelledEdges, type LegendBands } from '../../core/facts/legend-bands';
import { PAD, W } from './chartGeometry';

const span = W - 2 * PAD;

export interface ThresholdLinesProps {
  dist: DistEntry;
  bands: LegendBands;
  y1: number;
  y2: number;
}

/** Pionowe linie progów klas na osi wartości (tylko te, które mają podpisaną liczbę pod osią). */
export function ThresholdLines({ dist, bands, y1, y2 }: ThresholdLinesProps) {
  return (
    <g data-slot="legend-thresholds" aria-hidden={true}>
      {labelledEdges(dist, bands.edges).map((t) => (
        <line key={t.value} data-threshold={t.value} x1={PAD + t.pos * span} x2={PAD + t.pos * span} y1={y1} y2={y2} strokeWidth={0.75} strokeDasharray="2 2" className="stroke-olowek" />
      ))}
    </g>
  );
}

export interface LegendNotesProps {
  /** Rozkład gmin: gdy podany, pod osią stoją liczby progów (wykresy poziome). */
  dist?: DistEntry;
  bands: LegendBands;
  value: number;
  unit: string | null;
}

/** Liczby progów pod osią (gdy jest rozkład) i podpis klasy legendy, w której leży gmina. */
export function LegendNotes({ dist, bands, value, unit }: LegendNotesProps) {
  const fmt = (v: number) => formatValue(v, unit);
  const k = bands.classOf(value);
  const left = (pos: number) => `${((PAD + pos * span) / W) * 100}%`;
  const ticks = dist ? labelledEdges(dist, bands.edges) : [];
  const rows = ticks.some((t) => t.row === 1) ? 'h-8' : 'h-4';
  return (
    <>
      {ticks.length > 0 && (
        <div className={`relative w-full text-xs tabular-nums text-olowek ${rows}`} data-slot="legend-ticks" aria-hidden={true}>
          {ticks.map((t) => (
            <span key={t.value} className={`absolute -translate-x-1/2 whitespace-nowrap font-semibold text-tusz ${t.row ? 'top-4' : 'top-0'}`} style={{ left: left(t.pos) }}>
              {formatValue(t.value, null)}
            </span>
          ))}
        </div>
      )}
      <p className="m-0 break-words text-xs text-olowek" data-slot="legend-class">
        {`Klasa na mapie: ${k + 1} z ${bands.bands.length} (${bandText(bands.bands[k], fmt)})`}
      </p>
    </>
  );
}
