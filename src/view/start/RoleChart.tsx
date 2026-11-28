// Wykres karty roli: każda rola ma własną formę (histogram, oś z kropką, pasek, hantla, linia), żeby karty nie wyglądały tak samo.
// SVG z tokenów (klasy fill-/stroke-), bez animacji i bez czerwonego zakreślenia (należy do karty 1).
import type { RoleCard } from '../../core/facts/roles';
import type { DistEntry } from '../../core/facts/percentile-types';
import { axisPos } from '../../core/facts/chart-axis';
import { fmtNumber } from '../../core/facts/anomaly-cards';
import { formatValue } from '../../core/format/number';
import { ChartAxis } from './ChartAxis';
import { YouAreHere } from './YouAreHere';

const W = 320;
const PAD = 12;

const xOf = (d: DistEntry, v: number) => PAD + axisPos(d, v) * (W - 2 * PAD);

export interface RoleChartProps {
  card: RoleCard;
  dist: DistEntry;
  name: string;
  unitLabel: string;
  value: number;
  /** Legenda tekstowa pod histogramem (gdy wartość nie stoi w dużej liczbie). */
  caption: boolean;
}

export function RoleChart({ card, dist, name, unitLabel, value, caption }: RoleChartProps) {
  const label = `${name}: ${formatValue(value, unitLabel)}; mediana gmin: ${formatValue(dist.m, unitLabel)}`;
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const anchor = x < 60 ? 'start' : x > W - 60 ? 'end' : 'middle';
  const svg = (h: number, body: React.ReactNode, axis = true) => (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} ${h}`} role="img" aria-label={label} className="block h-auto w-full" data-chart={card.role}>
        {body}
      </svg>
      {axis && <ChartAxis dist={dist} pad={PAD} width={W} />}
    </figure>
  );
  if (card.role === 'extreme') {
    // Oś od najniższych do najwyższych gmin, kreska mediany i duża kropka tej gminy.
    return svg(52, (
      <>
        <line x1={PAD} x2={W - PAD} y1={20} y2={20} strokeWidth={2} className="stroke-linia" />
        <line x1={mx} x2={mx} y1={12} y2={28} strokeWidth={1} className="stroke-olowek" />
        <circle cx={x} cy={20} r={7} className="fill-tusz" />
        <text x={x} y={46} textAnchor={anchor} className="fill-tusz text-xs">{`${name}: ${fmtNumber(value)}`}</text>
      </>
    ));
  }
  if (card.role === 'strong') {
    // Pas skali (od 1. do 99. percentyla gmin): wypełnienie od mediany do wartości gminy, bo skala nie zaczyna się od zera.
    return svg(52, (
      <>
        <rect x={PAD} y={10} width={W - 2 * PAD} height={16} className="fill-linia" />
        <rect x={Math.min(mx, x)} y={10} width={Math.max(2, Math.abs(x - mx))} height={16} className="fill-tusz" />
        <line x1={mx} x2={mx} y1={5} y2={31} strokeWidth={2} className="stroke-olowek" />
        <text x={x} y={46} textAnchor={anchor} className="fill-tusz text-xs">{`${name}: ${fmtNumber(value)}`}</text>
      </>
    ));
  }
  if (card.role === 'weak') {
    // Hantla: odstęp między medianą (pusta kropka) a gminą (pełna kropka).
    return svg(52, (
      <>
        <line x1={PAD} x2={W - PAD} y1={20} y2={20} strokeWidth={1} className="stroke-linia" />
        <line x1={mx} x2={x} y1={20} y2={20} strokeWidth={3} className="stroke-olowek" />
        <circle cx={mx} cy={20} r={6} strokeWidth={2} className="fill-arkusz stroke-olowek" />
        <circle cx={x} cy={20} r={7} className="fill-tusz" />
        <text x={x} y={46} textAnchor={anchor} className="fill-tusz text-xs">{`${name}: ${fmtNumber(value)}`}</text>
      </>
    ));
  }
  if (card.role === 'change' && card.past) {
    // Linia w czasie: wartość sprzed 10 lat i dzisiejsza.
    const lo = Math.min(card.past.value, value);
    const hi = Math.max(card.past.value, value);
    const yOf = (v: number) => (hi === lo ? 28 : 46 - ((v - lo) / (hi - lo)) * 36);
    const [x1, x2, y1, y2] = [PAD + 24, W - PAD - 24, yOf(card.past.value), yOf(value)];
    return svg(72, (
      <>
        <line x1={x1} x2={x1} y1={4} y2={52} strokeWidth={1} className="stroke-linia" />
        <line x1={x2} x2={x2} y1={4} y2={52} strokeWidth={1} className="stroke-linia" />
        <line x1={x1} x2={x2} y1={y1} y2={y2} strokeWidth={3} className="stroke-tusz" />
        <circle cx={x1} cy={y1} r={5} className="fill-arkusz stroke-tusz" strokeWidth={2} />
        <circle cx={x2} cy={y2} r={6} className="fill-tusz" />
        <text x={x1} y={68} textAnchor="middle" className="fill-olowek text-xs">{`${card.past.year}: ${fmtNumber(card.past.value)}`}</text>
        <text x={x2} y={68} textAnchor="middle" className="fill-tusz text-xs">{`${card.year ?? ''}: ${fmtNumber(value)}`}</text>
      </>
    ), false);
  }
  return <YouAreHere dist={dist} value={value} name={name} unitLabel={unitLabel} caption={caption} />;
}
