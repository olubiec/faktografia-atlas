// Formy wykresów kart ról na osi wartości gmin: skrajność (lizak), mocna strona (bullet), słabsza strona (odchylenie od mediany), nietypowość (kropki rozkładu).
// SVG z tokenów (klasy fill-/stroke-), bez animacji i bez czerwonego zakreślenia (należy do karty 1).
import type { DistEntry } from '../../core/facts/percentile-types';
import { binOf, deviationText, dotCounts, percentileLabel, quartiles } from '../../core/facts/role-charts';
import { ChartFrame } from './ChartFrame';
import { PAD, W, anchorOf, xOf } from './chartGeometry';

export interface FormProps {
  dist: DistEntry;
  value: number;
  name: string;
  label: string;
  /** Percentyl gminy w kraju (0–100), gdy karta go zna. */
  percentile?: number;
}

/** Skrajność: oś gmin od najniższych do najwyższych, wypełniona strona = gminy, które ta gmina wyprzedza (albo za którymi stoi). */
export function ExtremeLollipop({ dist, value, label, percentile }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const pos = percentile === undefined ? null : percentileLabel(percentile);
  const [from, to] = !pos || pos.higher ? [PAD, x] : [x, W - PAD];
  return (
    <ChartFrame role="extreme" label={pos ? `${label}; ${pos.text}` : label} height={64} dist={dist}>
      <rect x={PAD} y={31} width={W - 2 * PAD} height={6} className="fill-linia" />
      {pos && <rect x={from} y={31} width={Math.max(2, to - from)} height={6} className="fill-olowek" />}
      <line x1={mx} x2={mx} y1={26} y2={42} strokeWidth={1} className="stroke-tusz" />
      <line x1={x} x2={x} y1={16} y2={34} strokeWidth={2} className="stroke-tusz" />
      <circle cx={x} cy={14} r={7} className="fill-tusz" />
      {pos && <text x={x} y={60} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{pos.text}</text>}
    </ChartFrame>
  );
}

/** Mocna strona (bullet): pasma „poniżej środkowej połowy gmin / środek / powyżej”, słupek wartości gminy i kreska mediany. */
export function StrongBullet({ dist, value, label }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const [q1, q3] = quartiles(dist).map((q) => xOf(dist, q));
  return (
    <ChartFrame role="strong" label={`${label}; środkowa połowa gmin: ${Math.round(((q3 - q1) / (W - 2 * PAD)) * 100)}% skali`} height={56} dist={dist}>
      <rect x={PAD} y={12} width={W - 2 * PAD} height={18} className="fill-linia" />
      <rect x={q1} y={12} width={Math.max(1, q3 - q1)} height={18} className="fill-seq-1" />
      <rect x={PAD} y={17} width={Math.max(2, x - PAD)} height={8} className="fill-tusz" />
      <line x1={mx} x2={mx} y1={8} y2={34} strokeWidth={2} className="stroke-olowek" />
      <text x={x} y={50} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{deviationText(dist.m, value)}</text>
    </ChartFrame>
  );
}

/** Słabsza strona: słupek odchylenia od mediany (kreska pośrodku), w lewo gdy niżej, w prawo gdy wyżej. */
export function WeakDiverging({ dist, value, label }: FormProps) {
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  return (
    <ChartFrame role="weak" label={`${label}; ${deviationText(dist.m, value)}`} height={56} dist={dist}>
      <line x1={PAD} x2={W - PAD} y1={20} y2={20} strokeWidth={1} className="stroke-linia" />
      <rect x={Math.min(mx, x)} y={13} width={Math.max(2, Math.abs(x - mx))} height={14} className="fill-tusz" />
      <line x1={mx} x2={mx} y1={6} y2={34} strokeWidth={2} className="stroke-olowek" />
      <text x={x} y={50} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{deviationText(dist.m, value)}</text>
    </ChartFrame>
  );
}

/** Nietypowość: kropkowy rozkład gmin (kropki rosną w górę), mediana jako kreska i wyróżniona kropka tej gminy. */
export function UnusualDots({ dist, value, name, label }: FormProps) {
  const counts = dotCounts(dist);
  const cw = (W - 2 * PAD) / counts.length;
  const base = 62;
  const bin = binOf(dist, value);
  const x = xOf(dist, value);
  const mx = xOf(dist, dist.m);
  const top = base - 5 - (counts[bin] - 1) * 7;
  const cy = Math.max(22, counts[bin] ? top - 11 : base - 11);
  return (
    <ChartFrame role="unusual" label={label} height={72} dist={dist}>
      <line x1={PAD} x2={W - PAD} y1={base} y2={base} strokeWidth={1} className="stroke-linia" />
      {counts.map((n, i) =>
        Array.from({ length: n }, (_, j) => (
          <circle key={`${i}-${j}`} data-dot={i} cx={PAD + (i + 0.5) * cw} cy={base - 5 - j * 7} r={2.5} className="fill-linia" />
        )),
      )}
      <line x1={mx} x2={mx} y1={14} y2={base + 4} strokeWidth={1} className="stroke-olowek" />
      <line x1={x} x2={x} y1={cy} y2={base} strokeWidth={1} className="stroke-tusz" />
      <circle cx={x} cy={cy} r={6} data-marker={bin} className="fill-tusz" />
      <text x={x} y={Math.max(11, cy - 10)} textAnchor={anchorOf(x)} className="fill-tusz text-xs">{name}</text>
    </ChartFrame>
  );
}
