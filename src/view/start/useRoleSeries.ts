// Seria roczna gminy dla karty „zmiana”: jeden plik wartości wskaźnika (ten sam loader co mapa), dopiero gdy karta jest blisko ekranu.
import { useEffect, useState } from 'react';
import { loadUnits } from '@/core/data/load-atlas-data';
import { windowSeries, type SeriesPoint } from '@/core/facts/role-charts';
import type { RoleCard } from '@/core/facts/roles';
import { loadAnyValues } from '@/core/indicators/load-any-values';

/** Seria w oknie zmiany albo null (jeszcze się wczytuje, brak danych lub liczby nie zgadzają się z kartą). */
export function useRoleSeries(card: RoleCard, teryt: string, enabled: boolean): SeriesPoint[] | null {
  const [state, setState] = useState<{ key: string; series: SeriesPoint[] | null } | null>(null);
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
      .then((values) => !cancelled && setState({ key, series: windowSeries(values, teryt, past.year, year, value) }))
      .catch(() => !cancelled && setState({ key, series: null }));
    return () => {
      cancelled = true;
    };
  }, [wanted, key, indicatorId, past, year, value, teryt]);
  return state?.key === key ? state.series : null;
}
