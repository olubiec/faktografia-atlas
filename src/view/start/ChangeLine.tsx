// Wykres „Największa zmiana w 10 lat”: linia rok po roku (gdy mamy serię) albo dwa punkty, przerywana linia poziomu z początku okna.
// Wartość każdego roku podaje tabelka HTML pod wykresem (zawija się, więc nic się nie nakłada nawet na 320 px).
import { fmtNumber } from '../../core/facts/anomaly-cards';
import { linePlan, type SeriesPoint } from '../../core/facts/role-charts';
import { ChartFrame } from './ChartFrame';
import { PAD, W } from './chartGeometry';

export interface ChangeLineProps {
  series: SeriesPoint[];
  name: string;
  unitLabel: string;
}

export function ChangeLine({ series, name, unitLabel }: ChangeLineProps) {
  const first = series[0];
  const last = series[series.length - 1];
  const { xy, refY } = linePlan(series, { x0: PAD + 6, x1: W - PAD - 6, y0: 8, y1: 48 });
  const unit = unitLabel ? ` (${unitLabel})` : '';
  const cells = series.map((p) => `${p.year}: ${fmtNumber(p.value)}`);
  const label = `${name}: zmiana w latach ${first.year}–${last.year}${unit}; ${cells.join(', ')}`;
  const end = xy[xy.length - 1];
  const start = xy[0];
  return (
    <ChartFrame
      role="change"
      label={label}
      height={56}
      below={
        <ul className="m-0 grid list-none grid-cols-3 gap-x-2 gap-y-1 p-0 text-xs tabular-nums" data-slot="change-values" aria-hidden={true}>
          {cells.map((c, i) => (
            <li key={series[i].year} className={`min-w-0 break-words ${i === series.length - 1 ? 'font-bold text-tusz' : 'text-olowek'}`}>
              {c}
            </li>
          ))}
        </ul>
      }
    >
      <line x1={PAD} x2={W - PAD} y1={refY} y2={refY} strokeWidth={1} strokeDasharray="3 3" className="stroke-linia" />
      <polyline points={xy.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" strokeWidth={2.5} strokeLinejoin="round" className="stroke-tusz" />
      {series.length > 2 && xy.slice(1, -1).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={2} className="fill-tusz" />)}
      <circle cx={start.x} cy={start.y} r={5} strokeWidth={2} className="fill-arkusz stroke-tusz" />
      <circle cx={end.x} cy={end.y} r={6} className="fill-tusz" />
    </ChartFrame>
  );
}
