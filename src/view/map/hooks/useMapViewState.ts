import { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import { fitViewState, TOP_OVERLAY_PX } from '@/core/map/fit';
import { mapLimits, type ViewState } from '@/core/map/view';
import { widenToViewport } from '@/core/map/widen-limits';
import { keyZoomDelta, type ZoomStep } from '@/core/map/zoom-by';
import { loadLocalities } from '@/core/search/load-localities';
import type { Locality } from '@/core/search/types';
import { useSheetInset } from '@/view/map/sheetInset';
import type { CameraKind } from '@/core/map/camera';
import { isSameView, planCamera } from '@/core/map/camera-plan';
import { stackStep } from '@/core/map/camera-retarget';
import type { DriverMap } from '@/core/map/camera-driver';
import { crossesLayerThreshold, localitiesVisibleWithHysteresis } from '@/core/map/localities-layer';
import { useEntryFrame } from '@/view/map/hooks/useEntryFrame';
import { useZoomBy } from '@/view/map/hooks/useZoomBy';
import { useCameraDriver } from '@/view/map/hooks/useCameraDriver';
import type { MapRef } from 'react-map-gl/maplibre';

// Tolerancja (stopnie / poziomy zoomu), poniżej której widoki uznajemy za równe.
const SAME_EPS = 1e-9;

function sameView(a: ViewState, b: ViewState): boolean {
  return (
    Math.abs(a.longitude - b.longitude) < SAME_EPS &&
    Math.abs(a.latitude - b.latitude) < SAME_EPS &&
    Math.abs(a.zoom - b.zoom) < SAME_EPS
  );
}

type ViewMap = Pick<MapRef, 'getCenter' | 'getZoom' | 'jumpTo'>;

function readMapView(map: ViewMap): ViewState {
  const c = map.getCenter();
  return { longitude: c.lng, latitude: c.lat, zoom: map.getZoom() };
}

type Bbox = [number, number, number, number];
// Przybliżony obrys Polski; używany tylko, gdy lista jednostek nie jest jeszcze wczytana.
const POLAND_BBOX: Bbox = [14.12, 49.0, 24.15, 54.84];

/** Dopasowanie obszaru do kontenera z miejscem na pasek okruszków u góry i dolny arkusz. */
function viewStateWithInset(bounds: Bbox, width: number, height: number, insetPx: number): ViewState {
  return fitViewState(bounds, width, height, { top: TOP_OVERLAY_PX, bottom: Math.max(0, insetPx) });
}

/** Szerokość (px) kolumny profilu obok mapy, jeśli jest teraz widoczna. */
function currentSideWidth(): number {
  if (typeof document === 'undefined') return 0;
  return document.querySelector<HTMLElement>('[data-slot="side"]')?.offsetWidth ?? 0;
}

/**
 * Gdy kolumna profilu ma się pojawić (lub zniknąć) razem ze zmianą kamery, kontener mapy
 * zmieni szerokość o `pendingPx`, a środek ekranu przesunie się o połowę tej wartości.
 * Przesuwamy środek kamery o tyle samo, więc mapa nie skacze w chwili zmiany układu.
 */
export function shiftForLayout(view: ViewState, pendingPx: number): ViewState {
  if (pendingPx === 0) return view;
  const degPerPx = 360 / (512 * Math.pow(2, view.zoom));
  return { ...view, longitude: view.longitude - (pendingPx / 2) * degPerPx };
}
export type CameraSeamState = {
  animating: boolean;
  trace: ViewState[];
};

let currentCameraSeamState: CameraSeamState = {
  animating: false,
  trace: [],
};

function isTestMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('e2e');
}

export function getCameraState(): CameraSeamState {
  if (!isTestMode()) {
    return { animating: false, trace: [] };
  }
  return currentCameraSeamState;
}

function syncCameraSeam(
  animating: boolean,
  action?: { type: 'reset'; view: ViewState } | { type: 'push'; view: ViewState }
) {
  if (!isTestMode()) {
    currentCameraSeamState = { animating: false, trace: [] };
    return;
  }
  let trace = currentCameraSeamState.trace;
  if (action?.type === 'reset') trace = [{ ...action.view }];
  else if (action?.type === 'push') trace = [...trace, { ...action.view }];
  currentCameraSeamState = { animating, trace };
}

/**
 * `sidePanelPx` = szerokość kolumny profilu, która ma być zajęta przy tym widoku (0, gdy jej nie będzie).
 * Miejsce na panel jest rezerwowane już w pierwszym dopasowaniu kamery, dzięki czemu
 * otwarcie profilu to jeden ciągły ruch, bez drugiego przesunięcia po wczytaniu panelu.
 */
export function useMapViewState(drillBbox?: Bbox | null, countryBbox: Bbox = POLAND_BBOX, sidePanelPx = 0) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetInset = useSheetInset();
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [localities, setLocalities] = useState<Locality[]>([]);
  const localityTargetRef = useRef<ViewState | null>(null);
  const sideExpectedRef = useRef(sidePanelPx);
  const lastSideRef = useRef(sidePanelPx);

  const fittedKeyRef = useRef<string | null>(null);
  const fittedBboxRef = useRef<string | null>(null);
  const userMovedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const viewStackRef = useRef<ViewState[]>([]);
  const zoomStepRef = useRef<ZoomStep | null>(null);
  // Mapa niekontrolowana: kamerą steruje sterownik (jump na klatkę), bez setState.
  const mapRef = useRef<MapRef>(null);
  const bounds = countryBbox;
  const limits = useMemo(
    () => widenToViewport(mapLimits(bounds, dimensions.width, dimensions.height), bounds, dimensions),
    [bounds, dimensions]
  );

  // „Widok spoczynkowy”: stan Reacta zmienia się na koniec ruchu i przy zmianie koszyka warstw, nie na klatkę.
  const [currentViewState, _setCurrentViewState] = useState<ViewState>({
    longitude: 19.145,
    latitude: 51.919,
    zoom: 5.5,
  });

  // Źródło prawdy o bieżącym widoku (także w trakcie animacji i gestu).
  const currentViewStateRef = useRef<ViewState>(currentViewState);
  const restRef = useRef<ViewState>(currentViewState);

  // Czy warstwa miejscowości jest zbudowana (ta sama histereza co w AtlasMap).
  const localitiesBuiltRef = useRef(false);
  const commitRest = useCallback((view: ViewState) => {
    if (sameView(restRef.current, view)) return;
    restRef.current = view;
    localitiesBuiltRef.current = localitiesVisibleWithHysteresis(localitiesBuiltRef.current, view.zoom);
    _setCurrentViewState(view);
  }, []);

  /** Ustawia widok od razu (bez animacji): stan, ref i kamera mapy. */
  const setCurrentViewState = useCallback(
    (action: React.SetStateAction<ViewState>) => {
      const next = typeof action === 'function' ? action(currentViewStateRef.current) : action;
      currentViewStateRef.current = next;
      commitRest(next);
      mapRef.current?.jumpTo({ center: [next.longitude, next.latitude], zoom: next.zoom });
    },
    [commitRest]
  );
  /** Po załadowaniu mapy: ustawia kamerę, jeśli widok wyznaczono przed jej powstaniem. */
  const syncMap = useCallback((loaded?: ViewMap) => {
    // W onLoad ref mapy bywa jeszcze pusty, więc wolno przekazać instancję z zdarzenia.
    const map = loaded ?? mapRef.current;
    const want = currentViewStateRef.current;
    if (map && !sameView(readMapView(map), want)) {
      map.jumpTo({ center: [want.longitude, want.latitude], zoom: want.zoom });
    }
  }, []);

  /** Zapisuje widok z mapy do refa; setState tylko przy przekroczeniu progu warstw (także w trakcie ruchu). */
  const trackView = useCallback(
    (view: ViewState) => {
      currentViewStateRef.current = view;
      if (crossesLayerThreshold(localitiesBuiltRef.current, restRef.current.zoom, view.zoom)) commitRest(view);
    },
    [commitRest]
  );

  // Adapter mapy dla sterownika; mapa może jeszcze nie istnieć, wtedy klatki nic nie robią.
  const driverMap = useMemo<DriverMap>(
    () => ({
      jumpTo: (v) => mapRef.current?.jumpTo({ center: [v.longitude, v.latitude], zoom: v.zoom }),
      getView: () => currentViewStateRef.current,
      getViewportWidthPx: () => containerRef.current?.clientWidth ?? 0,
    }),
    []
  );

  const driverRef = useCameraDriver({
    map: driverMap,
    onFrame: (view) => {
      trackView(view);
      syncCameraSeam(true, { type: 'push', view });
    },
    onEnd: () => {
      isAnimatingRef.current = false;
      const last = currentViewStateRef.current;
      syncCameraSeam(false, { type: 'push', view: last });
      commitRest(last);
    },
  });

  const markUserMoved = useCallback(() => {
    driverRef.current?.cancel();
    isAnimatingRef.current = false;
    userMovedRef.current = true;
    syncCameraSeam(false);
  }, [driverRef]);

  /** Ruch zgłaszany przez mapę (gest użytkownika albo nasz jump); koniec ruchu zapisuje widok spoczynkowy. */
  const handleMapMove = useCallback(
    (view: ViewState, byUser: boolean) => {
      if (byUser) markUserMoved();
      trackView(view);
    },
    [markUserMoved, trackView]
  );
  const handleMapMoveEnd = useCallback(
    (view: ViewState) => {
      if (isAnimatingRef.current) return;
      currentViewStateRef.current = view;
      commitRest(view);
    },
    [commitRest]
  );

  const animateToView = useCallback(
    (targetView: ViewState, kind: CameraKind = 'in', fromOverride?: ViewState) => {
      const driver = driverRef.current;
      driver?.cancel();
      zoomStepRef.current = null;

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const fromView = fromOverride ? { ...fromOverride } : { ...currentViewStateRef.current };
      if (fromOverride) {
        // Punkt startu skorygowany o zmianę układu: ustawiamy go od razu, w tym samym renderze co układ.
        setCurrentViewState(fromView);
      }
      const plan = planCamera(fromView, targetView, {
        viewportWidthPx: containerRef.current?.clientWidth ?? 0,
        reducedMotion: reducedMotion || kind === 'instant',
      });

      userMovedRef.current = false;
      if (plan.durationMs <= 0 || !driver) {
        isAnimatingRef.current = false;
        setCurrentViewState(targetView);
        syncCameraSeam(false, { type: 'push', view: targetView });
        return;
      }

      isAnimatingRef.current = true;
      syncCameraSeam(true, { type: 'reset', view: fromView });
      driver.start(plan);
    },
    [driverRef, setCurrentViewState]
  );

  // Miejscowość: znacznik „nie dopasowuj do bbox” (efekt measure tylko zapisuje dopasowanie) + płynny przelot.
  const flyToLocality = useCallback((view: ViewState) => {
    localityTargetRef.current = view; animateToView(view, 'in');
    userMovedRef.current = true; // po starcie: resize (panel profilu) nie cofa lotu do bbox
  }, [animateToView]);

  const updateViewStateForBbox = useCallback(
    (targetBbox: Bbox | null, explicitKind?: CameraKind, sideOverride?: number) => {
      const width = containerRef.current?.clientWidth ?? dimensions.width;
      const height = containerRef.current?.clientHeight ?? dimensions.height;
      if (width > 0 && height > 0) {
        const side = sideOverride ?? sideExpectedRef.current;
        sideExpectedRef.current = side;
        // Dopasowujemy do szerokości, jaką mapa będzie miała po ustawieniu się układu (z panelem lub bez).
        const sideNow = currentSideWidth();
        const fitWidth = Math.max(1, width + sideNow - side);
        const activeBbox = targetBbox ?? bounds;
        const newView = viewStateWithInset(activeBbox, fitWidth, height, sheetInset);

        const bboxKey = JSON.stringify(targetBbox ?? null);
        const key = JSON.stringify({ bbox: targetBbox ?? null, inset: Math.round(sheetInset), side });

        let kind: CameraKind = explicitKind ?? 'in';
        if (!explicitKind) {
          if (newView.zoom < currentViewStateRef.current.zoom - 0.05) {
            kind = 'out';
          } else if (isSameView(currentViewStateRef.current, newView)) {
            kind = 'instant';
          }
        }

        if (fittedBboxRef.current === bboxKey && isAnimatingRef.current) {
          fittedKeyRef.current = key;
          return;
        }

        fittedBboxRef.current = bboxKey;
        fittedKeyRef.current = key;
        // Wejście zapamiętuje widok, „Wróć” wraca do zapamiętanego (stos w core).
        const step = stackStep(viewStackRef.current, kind, newView, currentViewStateRef.current);
        viewStackRef.current = step.stack;
        const pending = side - sideNow;
        animateToView(step.target, kind, pending !== 0 ? shiftForLayout(currentViewStateRef.current, pending) : undefined);
      }
    },
    [animateToView, bounds, dimensions, sheetInset]
  );

  // Wejście ze strony `/`: mapa startuje w kadrze plakatu i dojeżdża do zwykłego widoku (finishEntry).
  const { entryView, liveTargetRef, finishEntry } = useEntryFrame(containerRef, userMovedRef, animateToView);

  useEffect(() => {
    if (!containerRef.current) return;
    sideExpectedRef.current = sidePanelPx;

    const measure = (isResizeEvent = false) => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      if (clientWidth > 0 && clientHeight > 0) {
        setDimensions({ width: clientWidth, height: clientHeight });
        const side = sideExpectedRef.current;
        const fitWidth = Math.max(1, clientWidth + currentSideWidth() - side);
        const bboxKey = JSON.stringify(drillBbox ?? null);
        const key = JSON.stringify({ bbox: drillBbox ?? null, inset: Math.round(sheetInset), side });

        if (localityTargetRef.current) {
          localityTargetRef.current = null;
          fittedBboxRef.current = bboxKey;
          fittedKeyRef.current = key;
        } else if (fittedKeyRef.current === null) {
          const activeBbox = drillBbox ?? bounds;
          const init = viewStateWithInset(activeBbox, fitWidth, clientHeight, sheetInset);
          driverRef.current?.cancel();
          isAnimatingRef.current = false;
          userMovedRef.current = false;
          syncCameraSeam(false);
          liveTargetRef.current = init;
          const entryStart = entryView();
          setCurrentViewState(entryStart ?? init);
          if (entryStart) syncCameraSeam(false, { type: 'reset', view: entryStart });
          fittedBboxRef.current = bboxKey;
          fittedKeyRef.current = key;
        } else if (fittedKeyRef.current !== key) {
          const activeBbox = drillBbox ?? bounds;
          const targetView = viewStateWithInset(activeBbox, fitWidth, clientHeight, sheetInset);
          let kind: CameraKind = 'in';
          if (targetView.zoom < currentViewStateRef.current.zoom - 0.05) {
            kind = 'out';
          }
          // Sama zmiana układu (panel profilu pojawia się lub znika, np. zmiana szerokości okna) – bez animacji.
          if (fittedBboxRef.current === bboxKey && lastSideRef.current !== side) kind = 'instant';
          fittedBboxRef.current = bboxKey;
          fittedKeyRef.current = key;
          animateToView(targetView, kind);
        } else if (isResizeEvent && !userMovedRef.current) {
          const activeBbox = drillBbox ?? bounds;
          const targetView = viewStateWithInset(activeBbox, fitWidth, clientHeight, sheetInset);
          const entryStart = entryView();
          if (entryStart) {
            // Układ jeszcze się ustala: kadr plakatu liczymy od nowa, a ruch do widoku mapy zostaje na koniec.
            liveTargetRef.current = targetView;
            fittedKeyRef.current = key;
            setCurrentViewState(entryStart);
            return;
          }
          fittedBboxRef.current = bboxKey;
          fittedKeyRef.current = key;
          if (isAnimatingRef.current) {
            // Zmiana rozmiaru w trakcie animacji (np. otwarcie lub zamknięcie panelu profilu)
            // nie może jej ucinać skokiem: zmieniamy tylko cel, a ruch płynnie go dogania.
            driverRef.current?.retarget(targetView);
          } else {
            animateToView(targetView, 'instant');
          }
        }
      }
    };

    measure(false);
    lastSideRef.current = sidePanelPx;
    const resizeObserver = new ResizeObserver(() => measure(true));
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [animateToView, bounds, drillBbox, driverRef, entryView, liveTargetRef, setCurrentViewState, sheetInset, sidePanelPx]);

  // Efekt zależy od progu, nie od zoomu: nie uruchamia się na każdej klatce płynnego zoomu.
  const needsLocalities = currentViewState.zoom >= 8.5;
  useEffect(() => {
    if (needsLocalities) {
      loadLocalities().then((data) => setLocalities(data));
    }
  }, [needsLocalities]);

  const zoomBy = useZoomBy({ viewRef: currentViewStateRef, limits, isAnimatingRef, stepRef: zoomStepRef, markUserMoved, animateToView });

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const zoomDelta = keyZoomDelta(e.key);
      if (zoomDelta !== null) return e.preventDefault(), zoomBy(zoomDelta);
      if (e.key.startsWith('Arrow')) markUserMoved();
      const panStep = 0.5 / Math.pow(2, currentViewStateRef.current.zoom - 5);

      const move = (patch: (prev: ViewState) => Partial<ViewState>) => {
        e.preventDefault();
        setCurrentViewState((prev) => ({ ...prev, ...patch(prev) }));
      };
      if (e.key === 'ArrowRight') move((p) => ({ longitude: p.longitude + panStep }));
      else if (e.key === 'ArrowLeft') move((p) => ({ longitude: p.longitude - panStep }));
      else if (e.key === 'ArrowUp') move((p) => ({ latitude: p.latitude + panStep }));
      else if (e.key === 'ArrowDown') move((p) => ({ latitude: p.latitude - panStep }));
    },
    [markUserMoved, setCurrentViewState, zoomBy]
  );

  return {
    containerRef,
    currentViewState,
    currentViewStateRef,
    setCurrentViewState,
    limits,
    bounds,
    localities,
    setLocalities,
    localityTargetRef,
    flyToLocality,
    updateViewStateForBbox,
    markUserMoved,
    handleKeyDown,
    zoomBy,
    isAnimatingRef,
    mapRef,
    syncMap,
    handleMapMove,
    handleMapMoveEnd,
    finishEntry,
  };
}
