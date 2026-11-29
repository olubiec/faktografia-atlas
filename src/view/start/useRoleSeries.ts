// Seria roczna gminy i prawdziwe progi legendy mapy dla karty „zmiana”: jeden plik wartości wskaźnika (ten sam loader co mapa), dopiero gdy karta jest blisko ekranu.
import { useEffect, useState } from 'react';
import { loadUnits } from '@/core/data/load-atlas-data';
import { mapEdges } from '@/core/facts/legend-bands';
import { windowSeries, type SeriesPoint } from '@/core/facts/role-charts';
import type { RoleCard } from '@/core/facts/roles';
import { loadAnyValues } from '@/core/indicators/load-any-values';

export interface RoleSeries {
  /** Seria w oknie zmiany albo null (brak danych lub liczby nie zgadzają się z kartą). */
  series: SeriesPoint[] | null;
  /** Progi legendy mapy z wartości wszystkich gmin w roku karty (z tego samego pliku); null, gdy brak. */
  edges: number[] | null;
}

/** Seria i progi albo null, dopóki plik się wczytuje. */
export function useRoleSeries(card: RoleCard, teryt: string, enabled: boolean): RoleSeries | null {
  const [state, setState] = useState<{ key: string; data: RoleSeries } | null>(null);
  const { indicatorId, past, year, value, noRanking } = card;
  const wanted = enabled && card.role === 'change' && !!indicatorId && !!past && year !== undefined && value !== undefined && !noRanking;
  const key = `${teryt}/${indicatorId}`;
  useEffect(() => {
    if (!wanted || !indicatorId || !past || year === undefined || value === undefined) return;
    let cancelled = false;
    // Lista jednostek potrzebna tylko wskaźnikom z biblioteki (jest już w pamięci podręcznej panelu).
    const units = /^b\d+$/.test(indicatorId) ? loadUnits().catch(() => []) : Promise.resolve([]);
    units
      .then((list) => loadAnyValues(indicatorId, { units: list, levels: ['gmi'] }))
      .then((values) => !cancelled && setState({ key, data: { series: windowSeries(values, teryt, past.year, year, value), edges: mapEdges(values, year) } }))
      .catch(() => !cancelled && setState({ key, data: { series: null, edges: null } }));
    return () => {
      cancelled = true;
    };
  }, [wanted, key, indicatorId, past, year, value, teryt]);
  return state?.key === key ? state.data : null;
}
