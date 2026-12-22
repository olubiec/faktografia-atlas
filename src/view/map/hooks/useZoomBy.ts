import { useCallback, type RefObject } from 'react';
import { nextZoomTarget, type ZoomStep } from '@/core/map/zoom-by';
import type { ViewState } from '@/core/map/view';

type Options = {
  viewRef: RefObject<ViewState>;
  limits: { minZoom: number; maxZoom: number };
  isAnimatingRef: RefObject<boolean>;
  /** Trwający krok przybliżania; każdy inny ruch kamery go kasuje (animateToView). */
  stepRef: RefObject<ZoomStep | null>;
  markUserMoved: () => void;
  animateToView: (target: ViewState, kind: 'in' | 'out') => void;
};

/** Animowana zmiana zoomu o `delta` poziomów (przyciski, klawisze); na granicy nic nie robi. */
export function useZoomBy({ viewRef, limits, isAnimatingRef, stepRef, markUserMoved, animateToView }: Options) {
  return useCallback(
    (delta: number) => {
      const running = isAnimatingRef.current ? stepRef.current : null;
      const target = nextZoomTarget(viewRef.current, running, delta, limits);
      if (!target) return;
      markUserMoved();
      animateToView(target, delta > 0 ? 'in' : 'out');
      stepRef.current = { target, delta };
    },
    [animateToView, isAnimatingRef, limits, markUserMoved, stepRef, viewRef]
  );
}
