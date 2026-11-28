import { describe, expect, it } from 'vitest';
import { classifyProbe } from '../../scripts/data/probe-new-year.mjs';
import { describeNightly, planNightly } from '../../scripts/data/library-plan.mjs';

const order = ['a', 'b', 'c', 'd', 'e', 'f'];

describe('Nocne pobieranie: nowe lata przed zaległymi', () => {
  it('nowe lata idą pierwsze, zaległe dopełniają do limitu porcji w kolejności z configu', () => {
    const probe = { a: 'missing', b: 'new', c: 'missing', d: 'current', e: 'missing', f: 'new' };
    const plan = planNightly({ order, probe, budget: 135, perIndicator: 45 }); // porcja = 3
    expect(plan.fresh).toEqual(['b', 'f']);
    expect(plan.backlog).toEqual(['a']);
    expect(plan.left).toEqual(['c', 'e']);
    expect(plan.ids).toEqual(['b', 'f', 'a']);
  });
  it('nowe lata nigdy nie wypadają przez limit porcji', () => {
    const probe = { a: 'new', b: 'new', c: 'new', d: 'missing' };
    const plan = planNightly({ order, probe, budget: 45, perIndicator: 45 });
    expect(plan.fresh).toEqual(['a', 'b', 'c']);
    expect(plan.backlog).toEqual([]);
    expect(plan.left).toEqual(['d']);
  });
  it('bez nowych lat bierze zaległe (porcja domyślna ok. 13)', () => {
    const many = Array.from({ length: 20 }, (_, i) => `i${i}`);
    const probe = Object.fromEntries(many.map((id) => [id, 'missing']));
    const plan = planNightly({ order: many, probe });
    expect(plan.backlog).toHaveLength(13);
    expect(plan.left).toHaveLength(7);
    expect(plan.backlog[0]).toBe('i0');
  });
  it('wszystko aktualne = pusta lista', () => {
    const plan = planNightly({ order, probe: Object.fromEntries(order.map((id) => [id, 'current'])) });
    expect(plan.ids).toEqual([]);
  });
});

describe('Nocne pobieranie: komunikat podsumowania', () => {
  it('podaje ile nowych, ile zaległych pobrano i ile zostało', () => {
    const plan = planNightly({ order, probe: { a: 'new', b: 'missing', c: 'missing' }, budget: 90, perIndicator: 45 });
    const text = describeNightly(plan, 6);
    expect(text).toContain('Nowe lata w już pobranych wskaźnikach: 1 (a)');
    expect(text).toContain('pobieram 1 (b), zostaje 1 (c)');
    expect(text).toContain('Razem do pobrania tej nocy: 2 z 6');
  });
  it('gdy nic do zrobienia, mówi to wprost zamiast mylącego „GUS nie dopisał lat”', () => {
    const text = describeNightly(planNightly({ order, probe: {} }), 6);
    expect(text).toContain('Nic nowego i nic zaległego');
    expect(text).not.toContain('GUS nie dopisał');
  });
});

describe('Sonda: klasyfikacja wskaźników', () => {
  const inds = [
    { id: 'x', bdlVarId: 1 },
    { id: 'y', bdlVarId: 2 },
    { id: 'z', bdlVarId: 3 },
  ];
  const years: Record<string, string[] | null> = { x: ['2023'], y: ['2023'], z: null };
  it('brak pliku = zaległy (bez zapytania), nowy rok = new, reszta = current', async () => {
    const calls: string[] = [];
    const fetchJson = async (url: string) => {
      calls.push(url);
      return url.includes('/1?') || url.includes('/1/') ? { results: [{ values: [{ val: 5 }] }] } : { results: [] };
    };
    const probe = await classifyProbe(inds, async (id: string) => years[id], fetchJson);
    expect(probe.z).toBe('missing');
    expect(calls).toHaveLength(2);
    expect(Object.values(probe).sort()).toEqual(['current', 'missing', 'new']);
  });
});
