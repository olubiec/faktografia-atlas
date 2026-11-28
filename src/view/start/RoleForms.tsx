// Formy wykresów kart ról na osi wartości gmin: skrajność (lizak), mocna strona (bullet), słabsza strona (odchylenie od mediany).
// Na osi stoją progi klas legendy mapy (cienkie linie z liczbami), kolory są neutralne; nietypowość ma osobny plik (UnusualProfile).
// SVG z tokenów (klasy fill-/stroke-), bez animacji i bez czerwonego zakreślenia (należy do karty 1).
import type { DistEntry } from '../../core/facts/percentile-types';
import { legendBands } from '../../core/facts/legend-bands';
import { deviationText, percentileLabel } from '../../core/facts/role-charts';
import { ChartFrame } from './ChartFrame';
import { ThresholdLines } from './LegendBands';
import { PAD, W, anchorOf, xOf } from './chartGeometry';

export interface FormProps {
  dist: DistEntry;
  value: number;
  name: string;
  label: string;
  /** Jednostka do podpisów klas legendy (null = sama liczba). */
  unit?: string | null;
  /** Percentyl gminy w kraju (0–100), gdy karta go zna. */
  percentile?: number;
}

/** Skrajność: oś z progami klas legendy mapy, znacznik gminy na swojej klasie i podpis, ile gmin wyprzedza (albo ile jest przed nią). */
export function ExtremeLollipop({ dist, value, label, percentile, unit = null }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const pos = percentile === undefined ? null : percentileLabel(percentile);
  const bands = legendBands(dist);
  return (
    <ChartFrame role="extreme" label={pos ? `${label}; ${pos.text}` : label} height={64} dist={dist} legend={bands && { bands, value, unit }}>
      <rect x={PAD} y={31} width={W - 2 * PAD} height={6} className="fill-linia" />
      {bands && <ThresholdLines dist={dist} bands={bands} y1={22} y2={46} />}
      <line x1={mx} x2={mx} y1={26} y2={42} strokeWidth={1} className="stroke-olowek" />
      <line x1={x} x2={x} y1={16} y2={34} strokeWidth={2} className="stroke-tusz" />
      <circle cx={x} cy={14} r={7} className="fill-tusz" />
      {pos && <text x={x} y={60} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{pos.text}</text>}
    </ChartFrame>
  );
}

/** Mocna strona (bullet): tło neutralne z progami klas legendy mapy, słupek wartości gminy i kreska mediany. */
export function StrongBullet({ dist, value, label, unit = null }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const bands = legendBands(dist);
  return (
    <ChartFrame role="strong" label={`${label}; ${deviationText(dist.m, value)}`} height={56} dist={dist} legend={bands && { bands, value, unit }}>
      <rect x={PAD} y={12} width={W - 2 * PAD} height={18} className="fill-linia" />
      {bands && <ThresholdLines dist={dist} bands={bands} y1={6} y2={36} />}
      <rect x={PAD} y={17} width={Math.max(2, x - PAD)} height={8} className="fill-tusz" />
      <line x1={mx} x2={mx} y1={8} y2={34} strokeWidth={2} className="stroke-olowek" />
      <text x={x} y={50} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{deviationText(dist.m, value)}</text>
    </ChartFrame>
  );
}

/** Słabsza strona: słupek odchylenia od mediany z progami klas legendy mapy; kreska pod słupkiem wskazuje wartość gminy. */
export function WeakDiverging({ dist, value, label, unit = null }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const bands = legendBands(dist);
  return (
    <ChartFrame role="weak" label={`${label}; ${deviationText(dist.m, value)}`} height={60} dist={dist} legend={bands && { bands, value, unit }}>
      {bands && <ThresholdLines dist={dist} bands={bands} y1={2} y2={44} />}
      <line x1={PAD} x2={W - PAD} y1={14} y2={14} strokeWidth={1} className="stroke-linia" />
      <rect x={Math.min(mx, x)} y={8} width={Math.max(2, Math.abs(x - mx))} height={12} className="fill-tusz" />
      <line x1={mx} x2={mx} y1={4} y2={40} strokeWidth={2} className="stroke-olowek" />
      <line x1={x} x2={x} y1={22} y2={42} strokeWidth={2} className="stroke-tusz" />
      <text x={x} y={55} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{deviationText(dist.m, value)}</text>
    </ChartFrame>
  );
}
