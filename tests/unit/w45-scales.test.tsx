import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import startData from '../../public/data/facts-start.json';
import { decodeHighlights, encodeShards } from '../../src/core/highlights/codec';
import { endsOf, scaleView, shareOf } from '../../src/core/highlights/scale';
import type { Highlight, HighlightsBuild, SourceMeta } from '../../src/core/highlights/types';
import type { FactsStart } from '../../src/core/facts/start';
import { discoveryDeck } from '../../src/core/start/extremes';
import { HighlightContext } from '../../src/view/highlights/HighlightContext';
import { ExtremesCard } from '../../src/view/start/ExtremesCard';

const k = (extra: Partial<Highlight> = {}): Highlight => ({
  type: 'K', indicatorId: 'x', level: 'gmi', year: 2025, value: 9, score: 1, compare: { kind: 'K', dir: 1, rank: 2, total: 2479, beyond: 1 }, ...extra,
});

describe('W45 skala miejsca „wyżej niż X%”', () => {
  it('udziały liczą tylko wartości ściśle niższe i wyższe, w dół do całości', () => {
    expect(shareOf([1, 2, 3, 3, 9], 3)).toEqual([50, 25]);
    expect(shareOf([1, 2, 3, 4], 2)).toEqual([33, 66]);
  });

  it('końce skali: nazwa miejsca, przy remisie liczba miejsc, miasto na prawach powiatu bez słowa „powiat”', () => {
    expect(endsOf(new Map([['0201011', 0], ['0201022', 0], ['0201032', 7]]), [0, 0, 7], (t) => `G${t}`)).toEqual([2, 0, 'G0201032', 7]);
    expect(endsOf(new Map([['2264', 1], ['2205', 7]]), [1, 7], (t) => (t === '2264' ? 'powiat Sopot' : 'powiat kartuski'))).toEqual(['Sopot', 1, 'powiat kartuski', 7]);
  });

  it('nagłówek mówi prawdę dla wysokich, niskich, skrajnych i remisowych wartości', () => {
    const head = (share: [number, number]) => scaleView(k({ share }), '%', 'A', null, null)!.headline;
    expect(head([94, 5])).toBe('Wyżej niż 94% gmin w Polsce');
    expect(head([3, 96])).toBe('Niżej niż 96% gmin w Polsce');
    expect(head([100, 0])).toBe('Najwyższa wartość wśród gmin w Polsce');
    expect(head([0, 100])).toBe('Najniższa wartość wśród gmin w Polsce');
    expect(head([0, 30])).toBe('Tyle samo co 70% gmin w Polsce');
    expect(head([49, 50])).toBe('Blisko środka wśród gmin w Polsce');
  });

  it('gdy GUS nie ma danych dla części gmin, nagłówek mówi o porównanych gminach', () => {
    const h = k({ share: [97, 2], compare: { kind: 'K', dir: 1, rank: 39, total: 1334, beyond: 38 } });
    expect(scaleView(h, '', 'A', null, null)!.headline).toBe('Wyżej niż 97% porównanych gmin w Polsce');
  });

  it('zapis w pliku przenosi udziały i końce skali', () => {
    const h = k({ value: 3 });
    const build: HighlightsBuild = {
      byUnit: new Map([['0201011', [h]]]), combos: new Map(), dist: new Map([['x', { gmi: [3, 1, 9] }]]),
      meta: new Map([['x', { id: 'x', name: 'X', unit: '%', category: 'c', valence: '', derived: false } as SourceMeta]]),
      scale: new Map([['x', { gmi: { sorted: [1, 2, 3, 3, 9], ends: ['Ala', 1, 2, 9] } }]]),
    };
    const shard = encodeShards(build, '2026-01-01')['02']!;
    expect(shard.ends?.gmi?.['0']).toEqual(['Ala', 1, 2, 9]);
    expect(decodeHighlights(shard, '0201011')[0]!.share).toEqual([50, 25]);
  });

  it('karta pokazuje procent, typową gminę oraz miejsca z najniższą i najwyższą wartością', () => {
    const html = renderToString(<HighlightContext highlight={k({ share: [94, 5] })} unit="%" name="Goleniów" dist={[4, 1, 9]} ends={['Rybczewice', 1, 3, 100]} />);
    for (const t of ['Wyżej niż 94% gmin w Polsce', 'typowa gmina', '4%', 'Rybczewice', '1%', '3 gminy', '100%']) expect(html).toContain(t);
    expect(html).toMatch(/data-slot="scale-fill" style="width:95%"/);
  });
});

describe('W45 oś „Odkrycia dnia”', () => {
  const start = startData as unknown as FactsStart;

  it('każda para skrajności w pliku startowym ma medianę kraju między biegunami', () => {
    const pairs = discoveryDeck(start, new Date('2026-12-24T12:00:00Z')).filter((d) => d.extremes);
    expect(pairs.length).toBeGreaterThan(0);
    for (const p of pairs) {
      expect(p.extremes!.typical).not.toBeNull();
      expect(p.extremes!.typical!.at).toBeGreaterThanOrEqual(0);
      expect(p.extremes!.typical!.at).toBeLessThanOrEqual(100);
    }
  });

  it('karta podpisuje typową jednostkę; plik bez mediany pokazuje oś bez niej', () => {
    const d = discoveryDeck(start, new Date('2026-12-24T12:00:00Z')).find((x) => x.extremes)!;
    const render = (typical: typeof d.extremes) => renderToString(<MemoryRouter><ExtremesCard extremes={typical!} fact={d.fact} to={(h) => h} /></MemoryRouter>);
    expect(render(d.extremes)).toContain('data-slot="extremes-typical"');
    expect(render(d.extremes)).toContain(d.extremes!.typical!.text);
    expect(render({ ...d.extremes!, typical: null })).not.toContain('data-slot="extremes-typical"');
  });
});
