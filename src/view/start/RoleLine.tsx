// Wykres liniowy karty „zmiana”: wartości rok po roku (gdy plik je ma) albo dwa punkty – początek i koniec okna.
// Skala pionowa od najmniejszej do największej wartości w oknie; podpisane lata i wartości na końcach linii.
import { fmtNumber } from '../../core/facts/anomaly-cards';
import type { RoleCard } from '../../core/facts/roles';

const W = 320;
const H = 96;
const L = 30;
const R = W - 30;
const TOP = 22;
const BOTTOM = 68;

export function RoleLine({ card, label }: { card: RoleCard; label: string }) {
  const past = card.past as NonNullable<RoleCard['past']>;
  const end = card.year ?? past.year;
  const values = card.series && card.series.length > 1 ? card.series : [past.value, card.value ?? past.value];
  const first = past.year;
  const last = card.series && card.series.length > 1 ? first + card.series.length - 1 : end;
  const known = values.filter((v): v is number => v !== null);
  const lo = Math.min(...known);
  const hi = Math.max(...known);
  const n = values.length;
  const xAt = (i: number) => (n === 1 ? (L + R) / 2 : L + (i / (n - 1)) * (R - L));
  const yAt = (v: number) => (hi === lo ? (TOP + BOTTOM) / 2 : BOTTOM - ((v - lo) / (hi - lo)) * (BOTTOM - TOP));
  // Linia przerywa się tam, gdzie brakuje odczytu (zamiast zgadywać wartość).
  const runs: string[] = [];
  let cur = '';
  values.forEach((v, i) => {
    if (v === null) {
      if (cur) runs.push(cur);
      cur = '';
    } else cur += `${cur ? ' L' : 'M'} ${xAt(i)} ${yAt(v)}`;
  });
  if (cur) runs.push(cur);
  const a = values.findIndex((v) => v !== null);
  const b = values.length - 1 - [...values].reverse().findIndex((v) => v !== null);
  const [va, vb] = [values[a] as number, values[b] as number];
  return (
    <figure className="m-0 flex w-full min-w-70 flex-col">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full" data-chart="change" data-points={known.length}>
        <line x1={L} x2={R} y1={BOTTOM + 8} y2={BOTTOM + 8} strokeWidth={1} className="stroke-linia" />
        {values.map((v, i) => (v === null ? null : <line key={i} x1={xAt(i)} x2={xAt(i)} y1={BOTTOM + 5} y2={BOTTOM + 11} strokeWidth={1} className="stroke-linia" />))}
        {runs.map((d) => (
          <path key={d} d={d} fill="none" strokeWidth={2.5} strokeLinejoin="round" className="stroke-tusz" />
        ))}
        {values.map((v, i) => (v === null || (i !== a && i !== b && n > 2) ? null : <circle key={i} cx={xAt(i)} cy={yAt(v)} r={i === b ? 5 : 4} strokeWidth={2} className={i === b ? 'fill-tusz stroke-tusz' : 'fill-arkusz stroke-tusz'} />))}
        <text x={xAt(a)} y={yAt(va) - 9} textAnchor="start" className="fill-olowek text-xs">{fmtNumber(va)}</text>
        <text x={xAt(b)} y={yAt(vb) - 9} textAnchor="end" className="fill-tusz text-xs font-bold">{fmtNumber(vb)}</text>
        <text x={L} y={H - 4} textAnchor="start" className="fill-olowek text-xs">{first}</text>
        <text x={R} y={H - 4} textAnchor="end" className="fill-tusz text-xs">{last}</text>
      </svg>
    </figure>
  );
}
