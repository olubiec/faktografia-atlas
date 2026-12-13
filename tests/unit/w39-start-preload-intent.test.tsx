import React from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// W39-P02: kod i dane mapy na stronie startowej dopiero po pierwszym ruchu użytkownika (robot pomiarowy nic nie pobiera).
// Środowisko testów to Node bez DOM: efekty uruchamiamy od razu (podmieniony useEffect), `window` to zwykły EventTarget.
const cleanups: Array<() => void> = [];
vi.mock('react', async (orig) => {
  const actual = await orig<typeof import('react')>();
  const useEffect = (fn: () => void | (() => void)) => {
    const off = fn();
    if (typeof off === 'function') cleanups.push(off);
  };
  return { ...actual, default: { ...actual, useEffect }, useEffect };
});

const handlers: Record<string, Record<string, () => void>> = {};
vi.mock('react-router', () => ({
  useNavigate: () => () => undefined,
  useLocation: () => ({ search: '' }),
  Link: ({ to, children, ...rest }: { to: string; children: React.ReactNode } & Record<string, unknown>) => {
    handlers[String(children)] = rest as Record<string, () => void>;
    return <a href={to}>{children}</a>;
  },
}));
vi.mock('../../src/view/map/hooks/useReducedMotion', () => ({ useReducedMotion: () => ({ current: false }) }));
vi.mock('../../src/view/layout/SiteLayout', () => ({ SiteLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock('../../src/view/start/StartBackground', () => ({ StartBackground: () => null }));
vi.mock('../../src/view/start/Discoveries', () => ({ Discoveries: () => null }));
vi.mock('../../src/view/start/mapCover', () => ({ coverForMap: () => undefined }));
const code = vi.fn<() => void>();
const data = vi.fn<() => void>();
vi.mock('../../src/view/start/preloadMap', async (orig) => ({
  ...(await orig<typeof import('../../src/view/start/preloadMap')>()),
  preloadMap: () => code(),
  preloadMapData: () => data(),
}));

import { StartPage } from '../../src/view/start/StartPage';

/** Udawane okno: zdarzenia jak w przeglądarce, zegary fałszywe, wolna chwila zaraz po bieżącym zadaniu. */
function fakeWindow(withIdle = true) {
  const win = Object.assign(new EventTarget(), {
    setTimeout: (cb: () => void, ms?: number) => setTimeout(cb, ms),
    clearTimeout: (id: number) => clearTimeout(id),
  });
  if (withIdle) {
    Object.assign(win, {
      requestIdleCallback: (cb: () => void) => setTimeout(cb, 0),
      cancelIdleCallback: (id: number) => clearTimeout(id),
    });
  }
  vi.stubGlobal('window', win);
  return win;
}

function mount() {
  renderToString(<StartPage />);
}
const unmount = () => cleanups.splice(0).forEach((off) => off());
const fire = (win: EventTarget, type: string) => win.dispatchEvent(new Event(type));

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('navigator', { connection: { saveData: false, effectiveType: '4g' } });
});
afterEach(() => {
  unmount();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  code.mockClear();
  data.mockClear();
});

describe('W39-P02 mapa „na zamiar” na stronie startowej', () => {
  it('bez żadnego ruchu przez 20 s nie pobieramy ani kodu, ani danych mapy', () => {
    fakeWindow();
    mount();
    vi.advanceTimersByTime(20_000);
    expect(code).not.toHaveBeenCalled();
    expect(data).not.toHaveBeenCalled();
  });

  it('po przewinięciu: kod mapy w wolnej chwili, dane 2 s później; drugie zdarzenie nic nie powtarza', () => {
    const win = fakeWindow();
    mount();
    vi.advanceTimersByTime(5000);
    fire(win, 'scroll');
    vi.advanceTimersByTime(0);
    expect(code).toHaveBeenCalledTimes(1);
    expect(data).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1999);
    expect(data).not.toHaveBeenCalled();
    // 2 s po kodzie dane czekają jeszcze na wolną chwilę (tu: 1 ms – fałszywe zegary odkładają zagnieżdżony setTimeout(0)).
    vi.advanceTimersByTime(2);
    expect(data).toHaveBeenCalledTimes(1);
    fire(win, 'scroll');
    fire(win, 'pointerdown');
    vi.advanceTimersByTime(20_000);
    expect(code).toHaveBeenCalledTimes(1);
    expect(data).toHaveBeenCalledTimes(1);
  });

  it.each(['pointerdown', 'keydown', 'touchstart'])('%s też jest sygnałem (przeglądarka bez requestIdleCallback: kod od razu)', (type) => {
    const win = fakeWindow(false);
    mount();
    fire(win, type);
    expect(code).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(2000);
    expect(data).toHaveBeenCalledTimes(1);
  });

  it('po odmontowaniu nasłuchy i zaplanowane pobrania są zdjęte', () => {
    const win = fakeWindow();
    mount();
    unmount();
    fire(win, 'scroll');
    vi.advanceTimersByTime(20_000);
    expect(code).not.toHaveBeenCalled();

    mount();
    fire(win, 'pointerdown');
    unmount();
    vi.advanceTimersByTime(20_000);
    expect(code).not.toHaveBeenCalled();
    expect(data).not.toHaveBeenCalled();
  });

  it('oszczędzanie danych: ruch niczego nie pobiera, a najechanie na „Otwórz mapę” nadal rozgrzewa mapę', () => {
    vi.stubGlobal('navigator', { connection: { saveData: true } });
    const win = fakeWindow();
    mount();
    fire(win, 'scroll');
    vi.advanceTimersByTime(20_000);
    expect(code).not.toHaveBeenCalled();
    expect(data).not.toHaveBeenCalled();

    handlers['Otwórz mapę'].onPointerEnter();
    expect(code).toHaveBeenCalledTimes(1);
    expect(data).toHaveBeenCalledTimes(1);
  });
});
