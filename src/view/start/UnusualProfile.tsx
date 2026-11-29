// Nietypowość: gładki profil rozkładu gmin (wykres obszarowy z histogramu), z progami klas legendy mapy;
// mediana jako kreska i znacznik tej gminy na krzywej. Zamiast kropek – jedna ciągła forma.
import { legendBands, profilePoints } from '../../core/facts/legend-bands';
import { ChartFrame } from './ChartFrame';
import { ThresholdLines } from './LegendBands';
import type { FormProps } from './RoleForms';
import { PAD, W, anchorOf, smoothPath, xOf } from './chartGeometry';

const BASE = 54;
const TOP = 22;

export function UnusualProfile({ dist, value, name, label, unit = null }: FormProps) {
  const span = W - 2 * PAD;
  const pts = profilePoints(dist).map((p) => ({ x: PAD + p.x * span, y: BASE - p.h * (BASE - TOP) }));
  const line = smoothPath(pts, BASE);
  const area = `${line} L ${pts[pts.length - 1].x} ${BASE} L ${pts[0].x} ${BASE} Z`;
  const bands = legendBands(dist);
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  // Wysokość krzywej pod znacznikiem: interpolacja między sąsiednimi punktami profilu.
  const j = Math.max(1, pts.findIndex((p) => p.x >= x));
  const [a, b] = [pts[j - 1], pts[j]];
  const cy = b.x === a.x ? a.y : a.y + ((x - a.x) / (b.x - a.x)) * (b.y - a.y);
  return (
    <ChartFrame role="unusual" label={label} height={74} dist={dist} legend={bands && { bands, value, unit }}>
      <path d={area} className="fill-linia" />
      <path d={line} fill="none" strokeWidth={1.5} strokeLinejoin="round" className="stroke-tusz" />
      {bands && <ThresholdLines dist={dist} bands={bands} y1={TOP - 6} y2={BASE + 4} />}
      <line x1={mx} x2={mx} y1={TOP - 6} y2={BASE} strokeWidth={1} className="stroke-olowek" />
      <line x1={x} x2={x} y1={cy} y2={BASE} strokeWidth={1} className="stroke-tusz" />
      <circle cx={x} cy={cy} r={5} data-marker={x} className="fill-tusz stroke-arkusz" strokeWidth={1.5} />
      <text x={x} y={Math.max(11, cy - 9)} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{name}</text>
    </ChartFrame>
  );
}
