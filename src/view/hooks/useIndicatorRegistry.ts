import { popularOnly } from '@/core/catalog/curation';
import { useEffect, useMemo, useState } from 'react';
import type { Indicator } from '@/core/profile/profile';
import { loadAvailable, peekAvailable } from '@/core/indicators/load-available';
import { buildRegistry, type AvailableFile, type Registry } from '@/core/indicators/registry';
import indicatorsData from '../../../config/indicators.json';

const MAIN_INDICATORS = indicatorsData as Indicator[];

export type IndicatorRegistryState = {
  registry: Registry;
  /** true, gdy spis (available.json) jest już wczytany albo pewnie go nie będzie (404/błąd). */
  ready: boolean;
};

/**
 * Ładuje spis pobranych wskaźników raz (cache w loaderze) i buduje wspólny rejestr.
 * Przed wczytaniem rejestr = tylko wskaźniki główne; brak spisu = też tylko główne, ale `ready`.
 * `enabled` = false: bez żądania (PRODUKT.md §7), chyba że spis jest już w pamięci (np. po otwarciu menu danych).
 */
export function useIndicatorRegistry(enabled = true): IndicatorRegistryState {
  const [state, setState] = useState<{ done: boolean; available: AvailableFile | null }>(() => {
    const peeked = peekAvailable();
    return { done: peeked !== undefined, available: popularOnly(peeked ?? null) };
  });

  useEffect(() => {
    if (state.done || !enabled) return;
    let cancelled = false;
    loadAvailable().then((available) => {
      if (!cancelled) setState({ done: true, available: popularOnly(available) });
    });
    return () => {
      cancelled = true;
    };
  }, [state.done, enabled]);

  // Spis mógł wczytać ktoś inny (menu danych): bierzemy go od razu, bez klatki „ładuję”.
  const peeked = state.done ? undefined : peekAvailable();
  const ready = state.done || peeked !== undefined;
  const available = state.done ? state.available : popularOnly(peeked ?? null);

  const registry = useMemo(() => buildRegistry(MAIN_INDICATORS, available), [available]);
  return { registry, ready };
}
