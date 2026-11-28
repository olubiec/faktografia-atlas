// Nietypowość: gładki profil rozkładu gmin (wykres obszarowy z histogramu), pocięty na klasy legendy mapy;
// mediana jako kreska i znacznik tej gminy na krzywej. Zamiast kropek – jedna ciągła forma.
import { useId } from 'react';
import { legendBands, profilePoints } from '../../core/facts/legend-bands';
import { ChartFrame } from './ChartFrame';
import { BandStrip } from './LegendBands';
import type { FormProps } from './RoleForms';
import { PAD, W, anchorOf, fillOf, smoothPath, xOf } from './chartGeometry';

const BASE = 54;
const TOP = 22;

export function UnusualProfile({ dist, value, name, label, unit = null }: FormProps) {
  const uid = useId();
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
      {bands ? (
        <>
          <defs>
            {bands.bands.map((band, i) => (
              <clipPath key={i} id={`${uid}-b${i}`}>
                <rect x={PAD + band.from * span} y={0} width={(band.to - band.from) * span} height={BASE + 1} />
              </clipPath>
            ))}
          </defs>
          {bands.bands.map((band, i) => (
            <path key={i} d={area} clipPath={`url(#${uid}-b${i})`} data-band={i} className={fillOf(band.token)} />
          ))}
        </>
      ) : (
        <path d={area} className="fill-linia" />
      )}
      <path d={line} fill="none" strokeWidth={1.5} strokeLinejoin="round" className="stroke-tusz" />
      {bands && <BandStrip bands={bands} y={BASE + 1} height={5} active={bands.classOf(value)} />}
      <line x1={mx} x2={mx} y1={TOP - 6} y2={BASE} strokeWidth={1} className="stroke-olowek" />
      <line x1={x} x2={x} y1={cy} y2={BASE} strokeWidth={1} className="stroke-tusz" />
      <circle cx={x} cy={cy} r={5} data-marker={x} className="fill-tusz stroke-arkusz" strokeWidth={1.5} />
      <text x={x} y={Math.max(11, cy - 9)} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{name}</text>
    </ChartFrame>
  );
}
