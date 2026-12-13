// W39-P01: karuzela „Zestawienia” na starcie nie pobiera spisu biblioteki ani danych poziomów, dopóki nikt jej nie ruszy.
// W projekcie nie ma biblioteki DOM, więc hooki Reacta podmieniamy prostą atrapą (stan w tablicy, efekty po renderze
// z porównaniem zależności), a komponent wołamy jak funkcję. Komponenty dzieci nie są rysowane (tylko elementy drzewa).
// Uwaga: przycisk „Wybierz dane” (LibraryPick → useCatalog) sam pobiera spis dla liczby wskaźników w podpisie; ten test
// sprawdza żądania samej karuzeli (pasek, poziomy, rozgrzewka wartości). Zmiana LibraryPick jest poza zakresem W39-P01.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import type { ReactElement, ReactNode } from 'react';

const hooks = vi.hoisted(() => ({
  slots: [] as unknown[],
  idx: 0,
  dirty: false,
  pending: [] as Array<() => void>,
}));

vi.mock('react', async () => {
  const actual = await vi.importActual<typeof import('react')>('react');
  const same = (a: unknown[] | undefined, b: unknown[] | undefined) => !!a && !!b && a.length === b.length && a.every((v, k) => Object.is(v, b[k]));
  const useState = <T,>(init: T | (() => T)) => {
    const i = hooks.idx++;
    if (!(i in hooks.slots)) hooks.slots[i] = typeof init === 'function' ? (init as () => T)() : init;
    const set = (v: T | ((p: T) => T)) => {
      const next = typeof v === 'function' ? (v as (p: T) => T)(hooks.slots[i] as T) : v;
      if (!Object.is(next, hooks.slots[i])) hooks.dirty = true;
      hooks.slots[i] = next;
    };
    return [hooks.slots[i] as T, set] as const;
  };
  const useRef = <T,>(init: T) => {
    const i = hooks.idx++;
    if (!(i in hooks.slots)) hooks.slots[i] = { current: init };
    return hooks.slots[i] as { current: T };
  };
  const useMemo = <T,>(fn: () => T, deps?: unknown[]) => {
    const i = hooks.idx++;
    const prev = hooks.slots[i] as { deps?: unknown[]; value: T } | undefined;
    if (prev && same(prev.deps, deps)) return prev.value;
    const value = fn();
    hooks.slots[i] = { deps, value };
    return value;
  };
  // useCallback w karuzeli nie występuje bezpośrednio; atrapa zwraca funkcję bez pamięci.
  const useCallback = <T,>(fn: T) => {
    hooks.idx++;
    return fn;
  };
  const useId = () => {
    const i = hooks.idx++;
    if (!(i in hooks.slots)) hooks.slots[i] = `id${i}`;
    return hooks.slots[i] as string;
  };
  // Efekt uruchamiamy po renderze, gdy zmieniły się zależności (sprzątanie poprzedniego przed nowym).
  const useEffect = (fn: () => void | (() => void), deps?: unknown[]) => {
    const i = hooks.idx++;
    const prev = hooks.slots[i] as { deps?: unknown[]; cleanup?: void | (() => void) } | undefined;
    if (prev && same(prev.deps, deps)) return;
    const slot = { deps, cleanup: undefined as void | (() => void) };
    hooks.slots[i] = slot;
    hooks.pending.push(() => {
      if (typeof prev?.cleanup === 'function') prev.cleanup();
      slot.cleanup = fn();
    });
  };
  const mocked = { ...actual, useState, useRef, useMemo, useCallback, useId, useEffect };
  return { ...mocked, default: mocked };
});

import { listView, type ListView } from '../../src/core/start/discoveries';
import type { FactsStart } from '../../src/core/facts/start';
import { resetAvailableCache } from '../../src/core/indicators/load-available';
import { resetAtlasDataCache } from '../../src/core/data/load-atlas-data';
import { resetDiscoveriesCache } from '../../src/core/start/load-discoveries';
import { StartCarousel } from '../../src/view/start/StartCarousel';
import { IndicatorStrip, type IndicatorStripProps } from '../../src/view/start/IndicatorStrip';

type El = ReactElement<{ children?: ReactNode; [k: string]: unknown }>;

const start = JSON.parse(readFileSync('tests/fixtures/start/facts-start-library.json', 'utf8')) as FactsStart;
const available = readFileSync('tests/fixtures/library/available.json', 'utf8');
const lists: ListView[] = start.lists.map(listView).filter((l): l is ListView => l !== null);

/** Pliki, których strona startowa nie może pobrać bez ruchu użytkownika. */
const HEAVY = /available\.json|units\.json|gmina-small\.json|\/values\//;

let urls: string[] = [];
let tree: El | null = null;

function render() {
  hooks.idx = 0;
  hooks.dirty = false;
  tree = StartCarousel({ lists, ready: true, to: (h) => h }) as El | null;
  const run = hooks.pending.splice(0);
  run.forEach((f) => f());
}

/** Renderuje do ustalenia stanu: efekty, obietnice (fetch) i ponowne rysowanie po setState. */
async function settle() {
  for (let k = 0; k < 30; k++) {
    await vi.advanceTimersByTimeAsync(0);
    if (!hooks.dirty && hooks.pending.length === 0) return;
    render();
  }
}

function walk(node: ReactNode, out: El[] = []): El[] {
  if (Array.isArray(node)) node.forEach((n) => walk(n, out));
  else if (node && typeof node === 'object' && 'props' in node) {
    out.push(node as El);
    walk((node as El).props.children, out);
  }
  return out;
}

const strip = () => walk(tree).find((e) => e.type === IndicatorStrip)!.props as unknown as IndicatorStripProps;
const heavy = () => urls.filter((u) => HEAVY.test(u));

function respond(url: string): Response {
  if (url.includes('available.json')) return new Response(available, { status: 200 });
  if (url.endsWith('/data/facts-lists.json')) return new Response(JSON.stringify({ lists: [] }), { status: 200 });
  return new Response('brak', { status: 404 });
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('window', globalThis);
  urls = [];
  vi.stubGlobal('fetch', vi.fn(async (input: string | URL) => {
    const url = String(input);
    urls.push(url);
    return respond(url);
  }));
  hooks.slots = [];
  hooks.pending = [];
  resetAvailableCache();
  resetAtlasDataCache();
  resetDiscoveriesCache();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('W39-P01 karuzela zestawień bez pobierania do pierwszego ruchu', () => {
  it('po 10 s bez interakcji: zero żądań available.json, units.json, gmina-small.json i values/', async () => {
    render();
    await settle();
    for (let s = 0; s < 10; s++) {
      await vi.advanceTimersByTimeAsync(1000);
      await settle();
    }
    expect(heavy()).toEqual([]);
    // Zestawienia redakcyjne działają jak dotąd (facts-lists.json wolno pobrać).
    expect(urls.some((u) => u.endsWith('/data/facts-lists.json'))).toBe(true);
    expect(strip().size).toBe(lists.length);
  });

  it('pierwszy ruch („następna” pozycja paska) pobiera available.json, a pasek dostaje pozycje z biblioteki', async () => {
    render();
    await settle();
    await vi.advanceTimersByTimeAsync(5000);
    await settle();
    expect(urls.filter((u) => u.includes('available.json'))).toEqual([]);
    const before = strip().size;

    strip().onSelect((strip().active + 1) % before);
    render();
    await settle();

    expect(urls.filter((u) => u.includes('available.json'))).toHaveLength(1);
    const after = strip();
    expect(after.size).toBeGreaterThan(before);
    const added = Array.from({ length: after.size - before }, (_, k) => after.itemAt(before + k));
    for (const it of added) expect(it.note).toBe('z biblioteki');
    expect(added.map((it) => it.title)).toContain('Liczba ludności ogółem');
  });

  it('przy prefers-reduced-motion bez interakcji też zero tych żądań', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }));
    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    render();
    await settle();
    await vi.advanceTimersByTimeAsync(10_000);
    await settle();
    expect(heavy()).toEqual([]);
  });

  it('po pierwszym ruchu sprawdzanie poziomów pobiera units.json i gmina-small.json (przed nim nie)', async () => {
    render();
    await settle();
    expect(heavy()).toEqual([]);
    strip().onSelect(0);
    render();
    await settle();
    expect(urls.some((u) => u.endsWith('/data/units.json'))).toBe(true);
    expect(urls.some((u) => u.endsWith('/data/gmina-small.json'))).toBe(true);
  });
});
