import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { readComparePair, readCompareIndicators, writeCompareSearch, type ComparePair } from '../../core/compare/compare-url';
import { useMyIndicators } from '../hooks/useMyIndicators';

/**
 * Lista wskaźników porównania. Gdy adres niesie `w=…` (link „Pełne porównanie” z panelu odkryć), pokazujemy
 * dokładnie te wskaźniki, a zmiany zapisujemy w adresie – bez nadpisywania „Moich wskaźników”.
 * „Przywróć podstawowe” usuwa listę z adresu i wraca do „Moich wskaźników”.
 */
export function useCompareList() {
  const location = useLocation();
  const navigate = useNavigate();
  const pair = useMemo(() => readComparePair(location.search), [location.search]);
  const shared = useMemo(() => readCompareIndicators(location.search), [location.search]);
  const mine = useMyIndicators();

  // Każda zmiana trafia do adresu (domyślnie replace: historia nie puchnie; gotowa para to osobny krok w historii).
  const go = (next: ComparePair, ids: readonly string[] | null, replace = true) =>
    navigate({ pathname: location.pathname, search: writeCompareSearch(next, ids) }, { replace });
  const update = (next: ComparePair, replace = true) => go(next, shared, replace);

  if (!shared) return { pair, update, fromPanel: false, ...mine };
  return {
    pair,
    update,
    fromPanel: true,
    list: shared,
    add: (id: string) => go(pair, shared.includes(id) ? shared : [...shared, id]),
    remove: (id: string) => go(pair, shared.filter((x) => x !== id)),
    reset: () => go(pair, null),
  };
}
