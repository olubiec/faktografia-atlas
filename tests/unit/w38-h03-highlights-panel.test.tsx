import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { highlightCards } from '../../src/core/highlights/cards';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import { highlightNumber } from '../../src/core/highlights/sentences';
import { findViolations } from '../../src/core/facts/tone-guard';
import indicatorNames from '../../config/indicator-names.json';
import { highlightsUrl, loadHighlightsShard, resetHighlightsCache, withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import { HighlightCard } from '../../src/view/highlights/HighlightCard';
import { HighlightsList, HighlightsPanel } from '../../src/view/highlights/HighlightsPanel';

// H03: panel „Co wyróżnia {miejsce}” w profilu. Dane: nagrany plik małopolski (tests/fixtures/highlights/shard-12.json).
const shard = JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard;
const names = new Map([['12', 'małopolskie']]);

const render = (teryt: string, name: string, s: HighlightsShard = shard) =>
  renderToString(<HighlightsPanel teryt={teryt} name={name} names={names} shard={s} onShowOnMap={() => {}} />);
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const cardsOf = (html: string) => [...html.matchAll(/<article[^>]*data-slot="highlight-card"[^>]*>/g)].map((m) => m[0]);

/** Elementy drzewa Reacta (bez renderowania komponentów-dzieci) spełniające warunek. */
function findAll(node: ReactNode, pred: (el: ReactElement<Record<string, unknown>>) => boolean): ReactElement<Record<string, unknown>>[] {
  if (Array.isArray(node)) return node.flatMap((n) => findAll(n, pred));
  if (!isValidElement(node)) return [];
  const el = node as ReactElement<Record<string, unknown>>;
  return [...(pred(el) ? [el] : []), ...findAll(el.props.children as ReactNode, pred)];
}
const textOf = (node: ReactNode): string =>
  Array.isArray(node) ? node.map(textOf).join('') : typeof node === 'string' ? node : isValidElement(node) ? textOf((node.props as { children?: ReactNode }).children) : '';

describe('W38-H03 panel wyróżników w profilu', () => {
  it('powiat tatrzański: karty w kolejności z pliku, pierwsza to karta główna z liczbą z highlightNumber', () => {
    const html = render('1217', 'powiat tatrzański');
    const order = cardsOf(html).map((a) => a.match(/data-indicator="([^"]*)"/)![1]);
    expect(order).toEqual(shard.u['1217'].map((r) => shard.ind[Number(r[1])][0]));
    expect(cardsOf(html)[0]).toContain('data-main="true"');
    expect(cardsOf(html).slice(1).some((a) => a.includes('data-main'))).toBe(false);
    const first = highlightCards(shard, '1217', names)[0];
    expect(first.number).toBe(highlightNumber(first.highlight, 'na 1000 mieszkańców'));
    expect(first.number).toBe('59 razy więcej');
    expect(html).toMatch(/data-slot="highlight-number"[^>]*><span[^>]*>59 razy więcej</);
    expect(text(html)).toContain('Co wyróżnia powiat tatrzański');
    expect(text(html)).toContain('Najciekawsze fakty z danych GUS za 2025 rok.');
  });

  it('Wieliczka: karta „Wobec typowej gminy” ze zdaniem o nowych mieszkaniach', () => {
    const t = text(render('1219053', 'Wieliczka'));
    expect(t).toContain('Co wyróżnia gminę Wieliczka');
    expect(t).toContain('Wobec typowej gminy');
    expect(t).toMatch(/Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców \(2025\) – 4,8 raza więcej niż w typowej gminie/);
  });

  it('żaden widoczny tekst nie narusza słownika tonu i nie ma zakreślenia korekta', () => {
    for (const [t, n] of [['1217', 'powiat tatrzański'], ['1219053', 'Wieliczka'], ['12', 'małopolskie'], ['1261011', 'Kraków']]) {
      const html = render(t, n, withShortNames(shard));
      expect(findViolations(text(html))).toEqual([]);
      expect(html).not.toMatch(/korekta/);
    }
  });

  it('„Pokaż na mapie” woła onShowOnMap z id wskaźnika karty (także b1243) i jej rokiem; karta P nie ma przycisku', () => {
    const cards = highlightCards(shard, '1219053', names);
    expect(cards[0].highlight.indicatorId).toBe('b1243');
    const spy = vi.fn<(id: string, year: number) => void>();
    for (const c of cards) {
      const tree = HighlightCard({ card: c, name: 'Wieliczka', unit: '', onShowOnMap: spy });
      const buttons = findAll(tree, (el) => typeof el.props.onClick === 'function');
      expect(buttons).toHaveLength(1);
      expect(textOf(buttons[0].props.children as ReactNode)).toBe('Pokaż na mapie');
      (buttons[0].props.onClick as () => void)();
      expect(spy).toHaveBeenLastCalledWith(c.highlight.indicatorId, c.highlight.year);
    }
    expect(spy).toHaveBeenCalledWith('b1243', 2025);

    const p: HighlightsShard = { ...shard, u: { '1219053': [['P', -1, 2025, 0, 30, 31, 40]] } };
    const [pCard] = highlightCards(p, '1219053', new Map([['1219053', 'Wieliczka']]));
    expect(pCard.highlight.type).toBe('P');
    const tree = HighlightCard({ card: pCard, name: 'Wieliczka', unit: '', onShowOnMap: spy });
    expect(findAll(tree, (el) => typeof el.props.onClick === 'function')).toHaveLength(0);
    expect(renderToString(tree)).not.toContain('Pokaż na mapie');
  });

  it('na wąskim polu widać 4 karty i „Pokaż wszystkie (8)”; po kliknięciu 8', () => {
    const cards = highlightCards(shard, '1219053', names);
    expect(cards).toHaveLength(8);
    const onExpand = vi.fn<() => void>();
    const props = { teryt: '1219053', name: 'Wieliczka', shard, cards, onExpand, onShowOnMap: () => {} };
    const folded = renderToString(<HighlightsList {...props} expanded={false} />);
    const visible = (html: string) => cardsOf(html).filter((a) => !/class="hidden /.test(a));
    expect(visible(folded)).toHaveLength(4);
    expect(cardsOf(folded)).toHaveLength(8);
    expect(text(folded)).toContain('Pokaż wszystkie (8)');
    // Kliknięcie przycisku woła onExpand (stan panelu), a rozwinięta lista pokazuje 8 kart bez przycisku.
    const more = findAll(HighlightsList({ ...props, expanded: false }), (el) => el.props['data-slot'] === 'highlights-more');
    expect(more).toHaveLength(1);
    (more[0].props.onClick as () => void)();
    expect(onExpand).toHaveBeenCalledTimes(1);
    const open = renderToString(<HighlightsList {...props} expanded />);
    expect(visible(open)).toHaveLength(8);
    expect(text(open)).not.toContain('Pokaż wszystkie');
  });

  it('karty i przyciski mają pola ≥ 44 px, bez zaokrągleń, cieni i rozmyć', () => {
    const html = render('1217', 'powiat tatrzański');
    expect(html).toMatch(/min-h-\[44px\]/);
    for (const f of ['HighlightsPanel', 'HighlightCard', 'HighlightContext']) {
      const src = readFileSync(`src/view/highlights/${f}.tsx`, 'utf8');
      expect(src).not.toMatch(/rounded-(?!none)|shadow-|backdrop-blur|dangerouslySetInnerHTML|#[0-9a-fA-F]{3,8}\b/);
    }
  });

  it('mini-kontekst: pasek rozkładu (K/M), dwa punkty (Z), aria-label po polsku', () => {
    const html = render('1219053', 'Wieliczka');
    expect(html).toMatch(/data-kind="dist"/);
    expect(html).toMatch(/data-kind="change"/);
    expect(html).toMatch(/aria-label="Wieliczka: [^"]+mediana gmin w Polsce/);
    expect(html).toMatch(/aria-label="Wieliczka: [^"]+ w 2015, [^"]+ w 2025"/);
  });

  it('nagłówek w bierniku dla każdego poziomu', () => {
    expect(text(render('12', 'małopolskie'))).toContain('Co wyróżnia województwo małopolskie');
    expect(text(render('1217', 'powiat tatrzański'))).toContain('Co wyróżnia powiat tatrzański');
    expect(text(render('1261', 'powiat Kraków'))).toContain('Co wyróżnia miasto Kraków');
    expect(text(render('1261011', 'Kraków'))).toContain('Co wyróżnia miasto Kraków');
  });
});

describe('W38-H03 pobieranie pliku wyróżników', () => {
  it('jeden plik na województwo z pamięcią podręczną; błąd jako null, nie wyjątek', async () => {
    resetHighlightsCache();
    const fetchImpl = vi.fn<() => Promise<Response>>(async () => new Response(JSON.stringify(shard), { status: 200 }));
    const a = await loadHighlightsShard('1219053', fetchImpl as unknown as typeof fetch);
    const b = await loadHighlightsShard('1217', fetchImpl as unknown as typeof fetch);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl).toHaveBeenCalledWith('/data/highlights/12.json');
    expect(highlightsUrl('1219053')).toBe('/data/highlights/12.json');
    expect(a).toBe(b);
    resetHighlightsCache();
    const missing = vi.fn<() => Promise<Response>>(async () => new Response('nie ma', { status: 404 }));
    await expect(loadHighlightsShard('02', missing as unknown as typeof fetch)).resolves.toBeNull();
    const broken = vi.fn<() => Promise<Response>>(async () => {
      throw new Error('offline');
    });
    await expect(loadHighlightsShard('04', broken as unknown as typeof fetch)).resolves.toBeNull();
  });

  it('nazwy z config/indicator-names.json zastępują techniczne nazwy GUS', () => {
    const short = withCardNames(shard, indicatorNames);
    const t = text(render('1217', 'powiat tatrzański', short));
    expect(t).toContain('Pracujący w przemyśle (% pracujących)');
    expect(t).not.toContain('Odsetek pracujących w sekcjach B-E');
    // Kopia: plik wejściowy bez zmian.
    expect(shard.ind.some((x) => x[1] === 'Odsetek pracujących w sekcjach B-E')).toBe(true);
  });

  it('kod strony nie importuje plików danych wyróżników', () => {
    for (const f of ['src/core/data/load-highlights.ts', 'src/view/highlights/HighlightsPanel.tsx', 'src/view/profile/ProfileSheet.tsx']) {
      expect(readFileSync(f, 'utf8')).not.toMatch(/from ['"][^'"]*public\/data/);
    }
  });
});
