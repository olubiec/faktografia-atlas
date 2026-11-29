// Wspólna rama wykresów kart ról: SVG o stałym układzie (320 jednostek), podpisy osi w HTML pod spodem.
import type { ReactNode } from 'react';
import type { DistEntry } from '../../core/facts/percentile-types';
import { ChartAxis } from './ChartAxis';
import type { LegendBands } from '../../core/facts/legend-bands';
import { LegendNotes } from './LegendBands';
import { PAD, W } from './chartGeometry';

export interface ChartFrameProps {
  role: string;
  label: string;
  height: number;
  dist?: DistEntry;
  /** Progi klas legendy mapy: liczby progów pod osią (gdy jest rozkład) i podpis klasy gminy. */
  legend?: { bands: LegendBands; value: number; unit: string | null } | null;
  /** Treść HTML pod osią (np. tabelka wartości). */
  below?: ReactNode;
  children: ReactNode;
}

export function ChartFrame({ role, label, height, dist, legend, below, children }: ChartFrameProps) {
  return (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={label} className="block h-auto w-full" data-chart={role}>
        {children}
      </svg>
      {dist && <ChartAxis dist={dist} pad={PAD} width={W} />}
      {legend && <LegendNotes dist={dist} bands={legend.bands} value={legend.value} unit={legend.unit} />}
      {below}
    </figure>
  );
}
