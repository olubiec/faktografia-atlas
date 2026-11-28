// Wykres karty roli: każda rola ma własną formę (histogram, oś z kropką, pasek percentyla, hantla, linia), a każdy znak coś znaczy:
// oś ma podpisane liczby, pasek to udział gmin z niższą wartością, kreski progów to progi z config/roles.json.
// SVG z tokenów (klasy fill-/stroke-), bez animacji i bez czerwonego zakreślenia (należy do karty 1).
import type { RoleCard } from '../../core/facts/roles';
import type { DistEntry } from '../../core/facts/percentile-types';
import { formatValue } from '../../core/format/number';
import { fmtNumber } from '../../core/facts/anomaly-cards';
import roles from '../../../config/roles.json';
import { RoleLine } from './RoleLine';
import { YouAreHere } from './YouAreHere';

const W = 320;
const PAD = 12;

/** Pozycja (0–1) wartości na osi od 1. do 99. percentyla, ucięta do krawędzi. */
const posOf = (d: DistEntry, v: number) => (d.hi <= d.lo ? 0.5 : Math.min(1, Math.max(0, (v - d.lo) / (d.hi - d.lo))));
const xOf = (d: DistEntry, v: number) => PAD + posOf(d, v) * (W - 2 * PAD);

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
  const svg = (h: number, body: React.ReactNode) => (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} ${h}`} role="img" aria-label={label} className="block h-auto w-full" data-chart={card.role}>
        {body}
      </svg>
    </figure>
  );
  if (card.role === 'extreme') {
    // Oś w liczbach: od 1. do 99. percentyla gmin (podpisane końce), kreska mediany, kropka tej gminy.
    return svg(66, (
      <>
        <line x1={PAD} x2={W - PAD} y1={26} y2={26} strokeWidth={2} className="stroke-linia" />
        <line x1={mx} x2={mx} y1={18} y2={34} strokeWidth={1} className="stroke-olowek" />
        <text x={mx} y={12} textAnchor="middle" className="fill-olowek text-xs">mediana</text>
        <circle cx={x} cy={26} r={7} className="fill-tusz" />
        <text x={x} y={48} textAnchor={anchor} className="fill-tusz text-xs">{name}</text>
        <text x={PAD} y={63} textAnchor="start" className="fill-olowek text-xs">{fmtNumber(dist.lo)}</text>
        <text x={W - PAD} y={63} textAnchor="end" className="fill-olowek text-xs">{fmtNumber(dist.hi)}</text>
      </>
    ));
  }
  if (card.role === 'strong' || card.role === 'weak') {
    return card.role === 'strong' ? <PercentileBar card={card} label={label} /> : <Dumbbell card={card} dist={dist} value={value} label={label} />;
  }
  if (card.role === 'change' && card.past) return <RoleLine card={card} label={label} />;
  return <YouAreHere dist={dist} value={value} name={name} unitLabel={unitLabel} caption={caption} />;
}

/** Mocna strona: pasek 0–100% gmin ułożonych od najniższej do najwyższej wartości; wypełnienie = udział gmin z niższą wartością, kreska = próg karty. */
function PercentileBar({ card, label }: { card: RoleCard; label: string }) {
  const p = Math.min(100, Math.max(0, card.percentile ?? 50));
  const higherBetter = p >= 50;
  const threshold = higherBetter ? roles.roles.strongPercentile : 100 - roles.roles.strongPercentile;
  const at = (q: number) => PAD + (q / 100) * (W - 2 * PAD);
  return (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} 62`} role="img" aria-label={label} className="block h-auto w-full" data-chart="strong">
        <rect x={PAD} y={16} width={W - 2 * PAD} height={16} className="fill-linia" />
        <rect x={PAD} y={16} width={Math.max(2, at(p) - PAD)} height={16} className="fill-tusz" />
        <line x1={at(50)} x2={at(50)} y1={11} y2={37} strokeWidth={1} className="stroke-olowek" />
        <line x1={at(threshold)} x2={at(threshold)} y1={11} y2={37} strokeWidth={2} strokeDasharray="3 2" className="stroke-olowek" />
        <text x={at(threshold)} y={9} textAnchor={threshold > 80 ? 'end' : threshold < 20 ? 'start' : 'middle'} className="fill-olowek text-xs">próg</text>
        <text x={PAD} y={56} textAnchor="start" className="fill-olowek text-xs">najniższe gminy</text>
        <text x={at(50)} y={56} textAnchor="middle" className="fill-olowek text-xs">mediana</text>
        <text x={W - PAD} y={56} textAnchor="end" className="fill-olowek text-xs">najwyższe</text>
      </svg>
    </figure>
  );
}

/** Słabsza strona: hantla na osi w liczbach – mediana gmin (pusta kropka) i ta gmina (pełna), z wartościami przy kropkach. */
function Dumbbell({ card, dist, value, label }: { card: RoleCard; dist: DistEntry; value: number; label: string }) {
  void card;
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const left = x < mx;
  return (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} 60`} role="img" aria-label={label} className="block h-auto w-full" data-chart="weak">
        <line x1={PAD} x2={W - PAD} y1={26} y2={26} strokeWidth={1} className="stroke-linia" />
        <line x1={mx} x2={x} y1={26} y2={26} strokeWidth={3} className="stroke-olowek" />
        <circle cx={mx} cy={26} r={6} strokeWidth={2} className="fill-arkusz stroke-olowek" />
        <circle cx={x} cy={26} r={7} className="fill-tusz" />
        <text x={x} y={12} textAnchor={left ? 'end' : 'start'} className="fill-tusz text-xs font-bold">{fmtNumber(value)}</text>
        <text x={mx} y={50} textAnchor={left ? 'start' : 'end'} className="fill-olowek text-xs">{`mediana ${fmtNumber(dist.m)}`}</text>
      </svg>
    </figure>
  );
}
