// Pasma klas legendy mapy na wykresach kart ról: kolory z tych samych tokenów co mapa, progi z liczbami i podpis klasy gminy.
// SVG (pasma) i HTML (liczby, podpis) – napisy mają stały rozmiar z tokenów.
import { formatValue } from '../../core/format/number';
import type { DistEntry } from '../../core/facts/percentile-types';
import { bandText, labelledEdges, type LegendBands } from '../../core/facts/legend-bands';
import { PAD, W, bgOf, fillOf } from './chartGeometry';

const span = W - 2 * PAD;

export interface BandStripProps {
  bands: LegendBands;
  y: number;
  height: number;
  /** Numer klasy gminy: jej pasmo dostaje obrys. */
  active?: number;
}

/** Pasma klas legendy jako pasek na osi wykresu. */
export function BandStrip({ bands, y, height, active }: BandStripProps) {
  return (
    <g data-slot="legend-bands">
      {bands.bands.map((b, i) => (
        <rect key={i} data-band={i} x={PAD + b.from * span} y={y} width={Math.max(1, (b.to - b.from) * span)} height={height} className={`${fillOf(b.token)} ${i === active ? 'stroke-tusz' : 'stroke-arkusz'}`} strokeWidth={i === active ? 1.5 : 1} />
      ))}
    </g>
  );
}

export interface LegendNotesProps {
  dist: DistEntry;
  bands: LegendBands;
  value: number;
  unit: string | null;
}

/** Liczby progów pod osią i podpis klasy legendy, w której leży gmina. */
export function LegendNotes({ dist, bands, value, unit }: LegendNotesProps) {
  const fmt = (v: number) => formatValue(v, unit);
  const k = bands.classOf(value);
  const band = bands.bands[k];
  const left = (pos: number) => `${((PAD + pos * span) / W) * 100}%`;
  return (
    <>
      <div className="relative h-4 w-full text-xs tabular-nums text-olowek" data-slot="legend-ticks" aria-hidden={true}>
        {labelledEdges(dist, bands.edges).map((t) => (
          <span key={t.value} className="absolute top-0 -translate-x-1/2 whitespace-nowrap" style={{ left: left(t.pos) }}>
            {formatValue(t.value, null)}
          </span>
        ))}
      </div>
      <p className="m-0 flex min-w-0 items-center gap-2 break-words text-xs text-olowek" data-slot="legend-class">
        <span aria-hidden={true} className={`inline-block size-3 shrink-0 border border-tusz ${bgOf(band.token)}`} />
        {`Klasa na mapie: ${k + 1} z ${bands.bands.length} (${bandText(band, fmt)})`}
      </p>
    </>
  );
}
