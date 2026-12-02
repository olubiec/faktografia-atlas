// Mini-kontekst karty wyróżnika (KONCEPT-WYROZNIKI §9): pasek rozkładu kraju (K/R/M/T), dwa punkty (Z),
// oś sąsiadów (S), miejsce w województwie tekstem (W). SVG z tokenów (fill-/stroke-), bez animacji i bez korekty.
import { formatValue } from '@/core/format/number';
import { levelWords, num } from '@/core/highlights/sentences';
import type { DistTuple, Highlight } from '@/core/highlights/types';

const W = 320;
const H = 56;
const BASE = 36;

export interface HighlightContextProps {
  highlight: Highlight;
  unit: string;
  name: string;
  /** Rozkład kraju z pliku (`dist`) – tylko K/R/M/T. */
  dist?: DistTuple | null;
}

/** Pozycja 0–1 wartości między `lo` i `hi`, ucięta do krawędzi. */
const pos = (v: number, lo: number, hi: number) => (hi <= lo ? 0.5 : Math.min(1, Math.max(0, (v - lo) / (hi - lo))));
const anchorOf = (x: number) => (x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle');

function DistBar({ dist, value, name, unit, levelGen }: { dist: DistTuple; value: number; name: string; unit: string; levelGen: string }) {
  const [median, lo, hi, bins] = dist;
  if (!bins.length) return null;
  const max = Math.max(...bins, 1);
  const bw = W / bins.length;
  const x = pos(value, lo, hi) * W;
  const mx = pos(median, lo, hi) * W;
  const bin = Math.min(bins.length - 1, Math.floor(pos(value, lo, hi) * bins.length));
  const label = `${name}: ${formatValue(value, unit || null)}; mediana ${levelGen} w Polsce: ${formatValue(median, unit || null)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full" data-slot="highlight-context" data-kind="dist">
      {bins.map((c, i) => {
        const h = Math.max(1, (c / max) * 26);
        return <rect key={i} x={i * bw + 1} y={BASE - h} width={bw - 2} height={h} className={i === bin ? 'fill-tusz' : 'fill-linia'} />;
      })}
      <line x1={mx} x2={mx} y1={BASE - 30} y2={BASE + 2} strokeWidth={1} className="stroke-olowek" />
      <path d={`M ${x} ${BASE + 3} l -4 7 h 8 z`} className="fill-tusz" />
      <text x={x} y={H - 2} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{name}</text>
    </svg>
  );
}

function ChangePoints({ h, unit, name }: { h: Highlight; unit: string; name: string }) {
  if (h.compare.kind !== 'Z') return null;
  const { fromValue, fromYear } = h.compare;
  const lo = Math.min(fromValue, h.value);
  const hi = Math.max(fromValue, h.value);
  // Wyżej = więcej; margines, żeby punkty i podpisy mieściły się w polu.
  const y = (v: number) => (hi === lo ? 24 : 38 - pos(v, lo, hi) * 28);
  const x0 = 40;
  const x1 = W - 40;
  const label = `${name}: ${formatValue(fromValue, unit || null)} w ${fromYear}, ${formatValue(h.value, unit || null)} w ${h.year}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full" data-slot="highlight-context" data-kind="change">
      <line x1={x0} x2={x1} y1={y(fromValue)} y2={y(h.value)} strokeWidth={2} className="stroke-tusz" />
      <circle cx={x0} cy={y(fromValue)} r={4} className="fill-arkusz stroke-tusz" strokeWidth={2} />
      <circle cx={x1} cy={y(h.value)} r={4} className="fill-tusz" />
      <text x={x0} y={H - 2} textAnchor="middle" className="fill-olowek text-xs">{String(fromYear)}</text>
      <text x={x1} y={H - 2} textAnchor="middle" className="fill-tusz text-xs">{String(h.year)}</text>
    </svg>
  );
}

function NeighbourAxis({ h, unit, name }: { h: Highlight; unit: string; name: string }) {
  if (h.compare.kind !== 'S') return null;
  const { min, max, count } = h.compare;
  const lo = Math.min(min, h.value);
  const hi = Math.max(max, h.value);
  const x = (v: number) => 12 + pos(v, lo, hi) * (W - 24);
  const label = `${name}: ${formatValue(h.value, unit || null)}; ${count} sąsiadów od ${num(min)} do ${num(max)}`;
  const me = x(h.value);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full" data-slot="highlight-context" data-kind="neighbours">
      <line x1={12} x2={W - 12} y1={24} y2={24} strokeWidth={1} className="stroke-linia" />
      <line x1={x(min)} x2={x(max)} y1={24} y2={24} strokeWidth={6} className="stroke-linia" />
      <text x={(x(min) + x(max)) / 2} y={12} textAnchor={anchorOf((x(min) + x(max)) / 2)} className="fill-olowek text-xs">sąsiedzi</text>
      <path d={`M ${me} 30 l -4 7 h 8 z`} className="fill-tusz" />
      <text x={me} y={H - 2} textAnchor={anchorOf(me)} className="fill-tusz text-xs">{name}</text>
    </svg>
  );
}

export function HighlightContext({ highlight: h, unit, name, dist }: HighlightContextProps) {
  const genPl = levelWords(h.level).genPl;
  switch (h.type) {
    case 'K':
    case 'R':
    case 'M':
    case 'T':
      return dist ? <DistBar dist={dist} value={h.value} name={name} unit={unit} levelGen={genPl} /> : null;
    case 'Z':
      return <ChangePoints h={h} unit={unit} name={name} />;
    case 'S':
      return <NeighbourAxis h={h} unit={unit} name={name} />;
    case 'W':
      return h.compare.kind === 'W' ? (
        <p className="m-0 text-sm text-olowek" data-slot="highlight-context" data-kind="woj">{`${h.compare.rank}. miejsce z ${h.compare.total} ${genPl} województwa`}</p>
      ) : null;
    default:
      return null;
  }
}
