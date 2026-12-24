import { useEffect, useState } from 'react';
import { popularOnly } from '@/core/catalog/curation';
import { loadAvailable, peekAvailable } from '@/core/indicators/load-available';
import type { AvailableFile } from '@/core/indicators/registry';

/** Popularne wskaźniki ze zrozumiałą nazwą (niezrozumiałe czekają w menu na nazwę, §C10). */
function ringOf(file: AvailableFile | null): AvailableFile | null {
  const popular = popularOnly(file);
  return popular?.variables.some((v) => v.x) ? { ...popular, variables: popular.variables.filter((v) => !v.x) } : popular;
}

/**
 * Spis biblioteki dla karuzeli: wczytujemy go dopiero, gdy dane startu są gotowe i użytkownik ruszył karuzelę
 * (`ready`; W39-P01), żeby nie zabierać budżetu pierwszego ładowania (1 MB i długie budowanie rejestru). Zwraca popularne wskaźniki z biblioteki (jak menu „Wybierz dane”) albo null przed wczytaniem.
 */
export function useLibraryRing(ready: boolean): AvailableFile | null {
  const [available, setAvailable] = useState<AvailableFile | null>(() => ringOf(peekAvailable() ?? null));
  useEffect(() => {
    if (!ready || available) return;
    let cancelled = false;
    loadAvailable().then((a) => {
      if (!cancelled) setAvailable(ringOf(a));
    });
    return () => {
      cancelled = true;
    };
  }, [ready, available]);
  return available;
}
