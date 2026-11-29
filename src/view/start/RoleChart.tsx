// Wykres karty roli: każda rola ma własną formę (profil rozkładu, lizak, bullet, odchylenie od mediany, linia roczna),
// żeby karty nie wyglądały tak samo. SVG z tokenów, bez animacji i bez czerwonego zakreślenia (należy do karty 1).
import type { RoleCard } from '../../core/facts/roles';
import type { DistEntry } from '../../core/facts/percentile-types';
import type { SeriesPoint } from '../../core/facts/role-charts';
import { legendBands } from '../../core/facts/legend-bands';
import { formatValue } from '../../core/format/number';
import { ChangeLine } from './ChangeLine';
import { ExtremeLollipop, StrongBullet, WeakDiverging } from './RoleForms';
import { UnusualProfile } from './UnusualProfile';
import { YouAreHere } from './YouAreHere';

export interface RoleChartProps {
  card: RoleCard;
  dist: DistEntry;
  name: string;
  unitLabel: string;
  value: number;
  /** Legenda tekstowa pod histogramem (gdy wartość nie stoi w dużej liczbie). */
  caption: boolean;
  /** Seria roczna gminy w oknie zmiany (karta „zmiana”); bez niej linia ma dwa punkty. */
  series?: SeriesPoint[] | null;
  /** Prawdziwe progi legendy mapy (z pliku wartości); bez nich linia zmiany bierze przybliżone z histogramu. */
  edges?: number[] | null;
}

export function RoleChart({ card, dist, name, unitLabel, value, caption, series, edges }: RoleChartProps) {
  const label = `${name}: ${formatValue(value, unitLabel)}; mediana gmin: ${formatValue(dist.m, unitLabel)}`;
  const form = { dist, value, name, label, percentile: card.percentile, unit: unitLabel || null };
  if (card.role === 'extreme') return <ExtremeLollipop {...form} />;
  if (card.role === 'strong') return <StrongBullet {...form} />;
  if (card.role === 'weak') return <WeakDiverging {...form} />;
  if (card.role === 'unusual') return <UnusualProfile {...form} />;
  if (card.role === 'change' && card.past) {
    const points = series ?? [card.past, { year: card.year ?? card.past.year, value }];
    return <ChangeLine series={points} name={name} unitLabel={unitLabel} edges={edges ?? legendBands(dist)?.edges} />;
  }
  return <YouAreHere dist={dist} value={value} name={name} unitLabel={unitLabel} caption={caption} />;
}
