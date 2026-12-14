import { loadAdminTopo, loadUnits } from '@/core/data/load-atlas-data';

// Wczesne ładowanie kodu mapy (Home + ciężki AtlasMap z MapLibre i deck.gl), żeby klik „Otwórz mapę” nie czekał.
let loaded = false;
let pending: Promise<unknown> | null = null;

/** Zaczyna ładować kod mapy (raz); błąd sieci pozwala spróbować ponownie przy następnym wywołaniu. */
export function preloadMap(): void {
  if (loaded || pending) return;
  pending = Promise.all([import('../Home'), import('../map/AtlasMap')])
    .then(() => {
      loaded = true;
    })
    .catch(() => undefined)
    .finally(() => {
      pending = null;
    });
}

type Connection = { saveData?: boolean; effectiveType?: string };

/** Oszczędzanie danych albo wolna sieć: dane mapy nie są pobierane „na zapas”. */
export function isFrugalNetwork(conn: Connection | undefined = (navigator as { connection?: Connection }).connection): boolean {
  return Boolean(conn?.saveData) || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g';
}

/** Rozgrzewa dane mapy (lista jednostek i granice): klik „Otwórz mapę” nie czeka na sieć. Błędy ignorujemy. */
export function preloadMapData(): void {
  void Promise.all([loadUnits(), loadAdminTopo()]).catch(() => undefined);
}

/** Pierwszy ruch użytkownika na stronie: przewinięcie, dotyk, klik, klawisz. */
const INPUT_EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
/** Dane mapy pobieramy tyle po kodzie, żeby nie konkurowały z nim o łącze. */
export const DATA_AFTER_CODE_MS = 2000;
/** Ile najwyżej czekamy na wolną chwilę przeglądarki z kodem mapy. */
const IDLE_TIMEOUT_MS = 4000;

/**
 * Kod mapy (w wolnej chwili), a 2 s później jej dane – dopiero po pierwszym ruchu użytkownika.
 * Bez ruchu (robot pomiarowy, samo czytanie) nic nie pobieramy; przy oszczędzaniu danych też nie.
 * Zwraca funkcję sprzątającą (nasłuchy, zegar, wolna chwila) – do wywołania przy odmontowaniu.
 */
export function preloadOnFirstInput(target: EventTarget, code: () => void, data: () => void): () => void {
  let idleId: number | undefined;
  let dataId: ReturnType<typeof setTimeout> | undefined;
  // Bez przechwytywania: przewinięcie paska karuzeli z kodu (scrollTo) to nie ruch użytkownika.
  // Palec lub mysz na pasku i tak dają `touchstart`/`pointerdown`, które dochodzą do okna.
  const detach = () => INPUT_EVENTS.forEach((type) => target.removeEventListener(type, onInput));
  function onInput() {
    detach();
    if (isFrugalNetwork()) return;
    if (typeof requestIdleCallback === 'function') idleId = requestIdleCallback(code, { timeout: IDLE_TIMEOUT_MS });
    else code();
    dataId = setTimeout(data, DATA_AFTER_CODE_MS);
  }
  INPUT_EVENTS.forEach((type) => target.addEventListener(type, onInput, { once: true, passive: true }));
  return () => {
    detach();
    if (dataId !== undefined) clearTimeout(dataId);
    if (idleId !== undefined && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
  };
}
