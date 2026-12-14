import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import availableFixture from '../fixtures/library/available.json';
import type { ListView } from '../../src/core/start/discoveries';

// W39-P01: wejście na `/` bez ruchu w karuzeli nie dokłada biblioteki do paska ani nie pobiera danych do sprawdzania poziomów.
// Test renderuje komponent w drzewie DOM (react-dom/client). Domyślne środowisko Vitest to `node` bez DOM,
// a pakietu DOM (happy-dom / jsdom) w repo nie ma – bez niego test jest pomijany (powód środowiskowy, opis w PR).
const HAS_DOM = typeof document !== 'undefined';

const LISTS: ListView[] = ['population', 'density', 'natural-increase'].map((id) => ({
  key: id,
  indicatorId: id,
  level: 'gmi',
  title: id,
  subtitle: '5 gmin z najwyższą wartością, 2025',
  rows: [],
  href: `/mapa?i=${id}&l=gmi`,
}));

/**
 * Żądania, których karuzela nie robi bez ruchu: jednostki, małe gminy, wartości.
 * `available.json` celowo poza listą (decyzja (b) w PR): pobiera go przycisk „Wybierz dane · N” (useCatalog), co przypina test F02c.
 */
const HEAVY = /units\.json|gmina-small\.json|\/values\//;

function fakeFetch(calls: string[]) {
  return vi.fn<(input: RequestInfo | URL) => Promise<Response>>(async (input) => {
    const url = String(input);
    calls.push(url);
    if (url.includes('available.json')) return new Response(JSON.stringify(availableFixture), { status: 200 });
    if (url.includes('facts-lists.json')) return new Response(JSON.stringify({ lists: [] }), { status: 200 });
    return new Response('brak', { status: 404 });
  });
}

function stubMotion(reduced: boolean) {
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: reduced && q.includes('prefers-reduced-motion'),
    media: q,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
  }));
}

async function mount() {
  // Świeże moduły: loadery zapamiętują spis i jednostki na czas sesji strony.
  vi.resetModules();
  const { StartCarousel } = await import('../../src/view/start/StartCarousel');
  const { createRoot } = await import('react-dom/client');
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(StartCarousel, { lists: LISTS, ready: true, to: (h: string) => h })));
  return { host, root };
}

const setSize = (host: HTMLElement) => Number(host.querySelector('[role="tab"][aria-selected="true"]')?.getAttribute('aria-setsize'));

describe.skipIf(!HAS_DOM)('W39-P01: karuzela „Zestawienia” bez ruchu użytkownika nic nie pobiera', () => {
  let calls: string[];
  let unmount: (() => void) | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    calls = [];
    vi.useFakeTimers();
    vi.stubGlobal('fetch', fakeFetch(calls));
  });
  afterEach(() => {
    unmount?.();
    unmount = null;
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  for (const reduced of [false, true]) {
    it(`po 10 s bez interakcji: zero żądań jednostek, małych gmin i wartości; pasek bez biblioteki (reduced-motion: ${reduced})`, async () => {
      stubMotion(reduced);
      const { host, root } = await mount();
      unmount = () => act(() => root.unmount());
      await act(async () => {
        await vi.advanceTimersByTimeAsync(10_000);
      });
      expect(calls.filter((u) => HEAVY.test(u))).toEqual([]);
      // Pasek ma tylko zestawienia redakcyjne (bez biblioteki).
      expect(setSize(host)).toBe(LISTS.length);
    });
  }

  it('pierwszy ruch (następna pozycja paska) pobiera spis, a pasek dostaje pozycje z biblioteki', async () => {
    stubMotion(false);
    const { host, root } = await mount();
    unmount = () => act(() => root.unmount());
    const before = setSize(host);
    const tabs = [...host.querySelectorAll<HTMLElement>('[role="tab"]')];
    const at = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const next = tabs[(at + 1) % tabs.length]!;
    await act(async () => {
      next.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      next.click();
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(calls.filter((u) => u.includes('available.json')).length).toBeGreaterThanOrEqual(1);
    expect(setSize(host)).toBeGreaterThan(before);
    expect(host.textContent).toContain('z biblioteki');
  });
});
