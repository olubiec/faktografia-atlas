// Wykres „Największa zmiana w 10 lat”: linia rok po roku (gdy mamy serię) albo dwa punkty, przerywana linia poziomu z początku okna.
// Poziome linie progów klas legendy mapy (z liczbami po prawej) pokazują, w której klasie leży każdy rok.
// Wartość każdego roku podaje tabelka HTML pod wykresem (zawija się, więc nic się nie nakłada nawet na 320 px).
import { fmtNumber } from '../../core/facts/anomaly-cards';
import { bandsFromEdges, changeRange } from '../../core/facts/legend-bands';
import { linePlan, type SeriesPoint } from '../../core/facts/role-charts';
import { formatValue } from '../../core/format/number';
import { ChartFrame } from './ChartFrame';
import { PAD, W } from './chartGeometry';

export interface ChangeLineProps {
  series: SeriesPoint[];
  name: string;
  unitLabel: string;
  /** Progi klas legendy mapy (rosnąco); bez nich wykres nie rysuje progów. */
  edges?: number[] | null;
}

/** Miejsce po prawej na liczby progów (jednostki viewBox) i minimalny odstęp między podpisami. */
const LABEL_W = 44;
const LABEL_GAP = 11;

export function ChangeLine({ series, name, unitLabel, edges }: ChangeLineProps) {
  const first = series[0];
  const last = series[series.length - 1];
  const bands = edges?.length ? bandsFromEdges(edges) : null;
  const plan = bands ? changeRange(series.map((p) => p.value), bands.edges) : null;
  const right = bands ? W - PAD - LABEL_W : W - PAD;
  const { xy, refY, yOf } = linePlan(series, { x0: PAD + 6, x1: right - 6, y0: 10, y1: 62 }, plan?.range);
  // Podpis progu pomijamy, gdy stałby tuż przy poprzednim (linia zostaje).
  const marks = (plan?.shown ?? [])
    .map((v) => ({ v, y: yOf(v) }))
    .sort((a, b) => a.y - b.y)
    .reduce<{ v: number; y: number; labelled: boolean }[]>((acc, m) => {
      const prev = acc.filter((x) => x.labelled).pop();
      return [...acc, { ...m, labelled: !prev || m.y - prev.y >= LABEL_GAP }];
    }, []);
  const unit = unitLabel ? ` (${unitLabel})` : '';
  const cells = series.map((p) => `${p.year}: ${fmtNumber(p.value)}`);
  const label = `${name}: zmiana w latach ${first.year}–${last.year}${unit}; ${cells.join(', ')}`;
  const lastValue = series[series.length - 1].value;
  const end = xy[xy.length - 1];
  const start = xy[0];
  return (
    <ChartFrame
      role="change"
      label={label}
      height={72}
      legend={bands && { bands, value: lastValue, unit: unitLabel || null }}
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
      {marks.map((m) => (
        <g key={m.v} data-threshold={m.v} aria-hidden={true}>
          <line x1={PAD} x2={right} y1={m.y} y2={m.y} strokeWidth={0.75} strokeDasharray="2 2" className="stroke-olowek" />
          {m.labelled && <text x={W - PAD} y={m.y + 4} textAnchor="end" className="fill-olowek text-xs tabular-nums">{formatValue(m.v, null)}</text>}
        </g>
      ))}
      <line x1={PAD} x2={right} y1={refY} y2={refY} strokeWidth={1} strokeDasharray="3 3" className="stroke-linia" />
      <polyline points={xy.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" strokeWidth={2.5} strokeLinejoin="round" className="stroke-tusz" />
      {series.length > 2 && xy.slice(1, -1).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={2} className="fill-tusz" />)}
      <circle cx={start.x} cy={start.y} r={5} strokeWidth={2} className="fill-arkusz stroke-tusz" />
      <circle cx={end.x} cy={end.y} r={6} className="fill-tusz" />
    </ChartFrame>
  );
}
