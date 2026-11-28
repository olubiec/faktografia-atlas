// Wspólna rama wykresów kart ról: SVG o stałym układzie (320 jednostek), podpisy osi w HTML pod spodem.
import type { ReactNode } from 'react';
import type { DistEntry } from '../../core/facts/percentile-types';
import { ChartAxis } from './ChartAxis';
import { PAD, W } from './chartGeometry';

export interface ChartFrameProps {
  role: string;
  label: string;
  height: number;
  dist?: DistEntry;
  children: ReactNode;
}

export function ChartFrame({ role, label, height, dist, children }: ChartFrameProps) {
  return (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={label} className="block h-auto w-full" data-chart={role}>
        {children}
      </svg>
      {dist && <ChartAxis dist={dist} pad={PAD} width={W} />}
    </figure>
  );
}
