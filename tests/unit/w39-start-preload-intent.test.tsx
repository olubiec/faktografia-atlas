import React from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// W39-P02: kod i dane mapy pobierane z wyprzedzeniem dopiero po pierwszym ruchu na `/`.
const preloadMap = vi.fn<() => void>();
const preloadMapData = vi.fn<() => void>();
const handlers: Record<string, Record<string, () => void>> = {};

vi.mock('react-router', () => ({
  useNavigate: () => vi.fn<() => void>(),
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
// Prawdziwe `preloadOnFirstInput` i `isFrugalNetwork`; samo pobieranie (kod, dane) podmienione na szpiegi.
vi.mock('../../src/view/start/preloadMap', async (orig) => ({
  ...(await orig<typeof import('../../src/view/start/preloadMap')>()),
  preloadMap: () => preloadMap(),
  preloadMapData: () => preloadMapData(),
}));

import { preloadOnFirstInput } from '../../src/view/start/preloadMap';
import { StartPage } from '../../src/view/start/StartPage';

let target: EventTarget;
let stop: () => void;
const fire = (type: string) => target.dispatchEvent(new Event(type));

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('navigator', { connection: { saveData: false, effectiveType: '4g' } });
  target = new EventTarget();
  stop = preloadOnFirstInput(target, preloadMap, preloadMapData);
});
afterEach(() => {
  stop();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  preloadMap.mockClear();
  preloadMapData.mockClear();
});

describe('W39-P02 start: mapa rozgrzewana na zamiar, nie na czas', () => {
  it('bez zdarzeń przez 20 s nic nie jest pobierane (robot pomiarowy)', () => {
    vi.advanceTimersByTime(20_000);
    expect(preloadMap).not.toHaveBeenCalled();
    expect(preloadMapData).not.toHaveBeenCalled();
  });

  it.each(['scroll', 'pointerdown', 'keydown', 'touchstart'])('po „%s”: kod od razu (raz), dane po kolejnych 2 s; drugie zdarzenie nic nie woła', (type) => {
    fire(type);
    expect(preloadMap).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1999);
    expect(preloadMapData).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(preloadMapData).toHaveBeenCalledTimes(1);

    fire(type);
    fire('pointerdown');
    vi.advanceTimersByTime(20_000);
    expect(preloadMap).toHaveBeenCalledTimes(1);
    expect(preloadMapData).toHaveBeenCalledTimes(1);
  });

  it('kod mapy idzie przez requestIdleCallback, gdy przeglądarka go ma', () => {
    const idle = vi.fn<(cb: () => void, opts?: unknown) => number>(() => 7);
    vi.stubGlobal('requestIdleCallback', idle);
    vi.stubGlobal('cancelIdleCallback', vi.fn<(id: number) => void>());
    stop();
    stop = preloadOnFirstInput(target, preloadMap, preloadMapData);
    fire('scroll');
    expect(idle).toHaveBeenCalledTimes(1);
    expect(preloadMap).not.toHaveBeenCalled();
    idle.mock.calls[0][0]();
    expect(preloadMap).toHaveBeenCalledTimes(1);
  });

  it('odmontowanie przed ruchem: nasłuchy zdjęte, późniejszy ruch nic nie pobiera', () => {
    stop();
    fire('scroll');
    vi.advanceTimersByTime(20_000);
    expect(preloadMap).not.toHaveBeenCalled();
    expect(preloadMapData).not.toHaveBeenCalled();
  });

  it('odmontowanie po ruchu, przed upływem 2 s: dane nie są już pobierane', () => {
    fire('scroll');
    stop();
    vi.advanceTimersByTime(20_000);
    expect(preloadMap).toHaveBeenCalledTimes(1);
    expect(preloadMapData).not.toHaveBeenCalled();
  });

  it('oszczędzanie danych: ruch niczego nie pobiera, a najechanie na „Otwórz mapę” (warm) nadal tak', () => {
    vi.stubGlobal('navigator', { connection: { saveData: true } });
    fire('scroll');
    fire('pointerdown');
    vi.advanceTimersByTime(20_000);
    expect(preloadMap).not.toHaveBeenCalled();
    expect(preloadMapData).not.toHaveBeenCalled();

    renderToString(<StartPage />);
    handlers['Otwórz mapę'].onPointerEnter();
    expect(preloadMap).toHaveBeenCalledTimes(1);
    expect(preloadMapData).toHaveBeenCalledTimes(1);
  });
});
