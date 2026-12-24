import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { pickRoles } from '../../src/core/facts/roles';
import { findViolations } from '../../src/core/facts/tone-guard';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import indicatorNames from '../../config/indicator-names.json';
import { resetHighlightsCache, withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import { loadPlaceHighlights } from '../../src/core/start/load-discoveries';
import type { FactsFile } from '../../src/core/start/discoveries';
import { PlacePanel } from '../../src/view/start/PlaceFacts';

// H05: stan B strony startowej – te same karty wyróżników co profil (fixture tests/fixtures/highlights/shard-12.json).
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const facts12: FactsFile = { woj: '12', generatedAt: '2026-11-27T00:00:00.000Z', units: {}, near: { '1219053': ['1219011'], '1217': ['1211', '1207'], '12': ['24'] } };
const names = new Map([
  ['12', 'małopolskie'],
  ['1217', 'powiat tatrzański'],
  ['1211', 'powiat nowotarski'],
  ['1207', 'powiat limanowski'],
  ['1219053', 'Wieliczka'],
  ['1219011', 'Niepołomice'],
]);

const render = (teryt: string, name: string, highlights: HighlightsShard | null, file: FactsFile = facts12) =>
  renderToString(
    <StaticRouter location="/">
      <PlacePanel file={file} cards={[]} teryt={teryt} name={name} names={names} twin={null} to={(h) => h} onChange={() => {}} highlights={highlights} />
    </StaticRouter>,
  ).replace(/&amp;/g, '&');
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
const cardIds = (html: string) => [...html.matchAll(/<article[^>]*data-card="highlight"[^>]*>/g)].map((m) => /data-indicator="([^"]*)"/.exec(m[0])![1]);

describe('W38-H05 stan B z wyróżników', () => {
  for (const [teryt, name, heading] of [
    ['1219053', 'Wieliczka', 'Co wyróżnia gminę Wieliczka'],
    ['1217', 'powiat tatrzański', 'Co wyróżnia powiat tatrzański'],
    ['12', 'małopolskie', 'Co wyróżnia województwo małopolskie'],
  ] as const) {
    it(`${name}: panel „${heading}”, karty w kolejności pliku i jedno zakreślenie korekta`, () => {
      const html = render(teryt, name, shard);
      expect(text(html)).toContain(heading);
      expect(cardIds(html)).toEqual(shard.u[teryt].map((r) => shard.ind[Number(r[1])][0]));
      expect(cardIds(html).length).toBeGreaterThanOrEqual(4);
      expect(html.match(/data-highlight="korekta"/g)).toHaveLength(1);
      expect(html).toMatch(/data-main="true"[^>]*data-highlight="korekta"|data-highlight="korekta"[^>]*data-main="true"|data-main="true" data-highlight="korekta"/);
      expect(findViolations(text(html))).toEqual([]);
      // Zostaje „Zmień miejsce” i nagłówek panelu miejsca.
      expect(text(html)).toContain('Zmień miejsce');
      expect(text(html)).toContain('na tle Polski');
    });
  }

  it('„Zobacz na mapie” prowadzi do /mapa z wskaźnikiem, rokiem, miejscem i poziomem; zestawienie tylko dla wskaźników z rankingiem', () => {
    const html = render('1217', 'powiat tatrzański', shard);
    const maps = [...html.matchAll(/<a [^>]*data-link="map"[^>]*>/g)].map((m) => /href="([^"]+)"/.exec(m[0])![1]);
    expect(maps).toHaveLength(shard.u['1217'].length);
    expect(maps[0]).toBe(`/mapa?i=b1539658&y=2025&u=1217&l=pow`);
    const rankings = [...html.matchAll(/<a [^>]*data-link="ranking"[^>]*>/g)].map((m) => /href="([^"]+)"/.exec(m[0])![1]);
    // Wskaźniki przeliczane z liczby mieszkańców nie mają strony zestawienia (jak dotychczas `noRanking`).
    const plain = shard.u['1217'].filter((r) => shard.ind[Number(r[1])][5] === 0).length;
    expect(rankings).toHaveLength(plain);
    for (const r of rankings) expect(r).toMatch(/^\/zestawienia\?i=[\w-]+&l=pow&y=\d{4}/);
    expect(text(html)).toContain('Powiaty sąsiednie');
  });

  it('bez pliku wyróżników zostaje dotychczasowy panel z kartami ról (fallback)', () => {
    const base = JSON.parse(readFileSync('tests/fixtures/facts-roles/maszewo.json', 'utf8')) as FactsFile;
    const file: FactsFile = { ...base, near: { '3204033': ['3201011'] } };
    const html = renderToString(
      <StaticRouter location="/">
        <PlacePanel file={file} cards={pickRoles(file, '3204033')} teryt="3204033" name="Maszewo" names={new Map([['3204033', 'Maszewo']])} twin={null} to={(h) => h} onChange={() => {}} highlights={null} />
      </StaticRouter>,
    );
    expect(html).toContain('Maszewo na tle Polski');
    expect(html).toContain('Co wyróżnia gminę w danych GUS za 2025 rok.');
    expect(html).toMatch(/data-role="unusual" data-highlight="korekta"/);
    expect(html).not.toContain('data-card="highlight"');
    // Plik jest, ale bez tej jednostki – też dotychczasowy panel.
    const other = renderToString(
      <StaticRouter location="/">
        <PlacePanel file={file} cards={pickRoles(file, '3204033')} teryt="3204033" name="Maszewo" names={null} twin={null} to={(h) => h} onChange={() => {}} highlights={shard} />
      </StaticRouter>,
    );
    expect(other).toMatch(/data-role="unusual"/);
    expect(other).not.toContain('data-card="highlight"');
  });

  it('stan B pobiera facts/<WW>.json i jeden highlights/<WW>.json (wspólna pamięć z profilem), brak pliku = null', async () => {
    resetHighlightsCache();
    const fetchImpl = vi.fn<(url: string) => Promise<Response>>(async () => new Response(JSON.stringify(shard), { status: 200 }));
    await loadPlaceHighlights('1219053', fetchImpl as unknown as typeof fetch);
    await loadPlaceHighlights('1217', fetchImpl as unknown as typeof fetch);
    expect(fetchImpl.mock.calls.map((c) => c[0])).toEqual(['/data/highlights/12.json']);
    resetHighlightsCache();
    const missing = vi.fn<() => Promise<Response>>(async () => new Response('', { status: 404 }));
    await expect(loadPlaceHighlights('32', missing as unknown as typeof fetch)).resolves.toBeNull();
    const src = readFileSync('src/view/start/PlaceFacts.tsx', 'utf8');
    expect(src.match(/load(PlaceFacts|PlaceHighlights)\(teryt\)/g)?.sort()).toEqual(['loadPlaceFacts(teryt)', 'loadPlaceHighlights(teryt)']);
    expect(src).not.toMatch(/fetch\(|from ['"][^'"]*public\/data/);
  });

  it('karty mają pola ≥ 44 px i nie używają zaokrągleń ani cieni', () => {
    const html = render('1219053', 'Wieliczka', shard);
    const buttons = [...html.matchAll(/<a [^>]*data-link="(map|ranking)"[^>]*>/g)].map((m) => m[0]);
    expect(buttons.length).toBeGreaterThan(0);
    for (const b of buttons) expect(b).toMatch(/min-h-\[44px\]/);
    expect(readFileSync('src/view/start/PlaceFacts.tsx', 'utf8')).not.toMatch(/rounded-(?!none)|shadow-|backdrop-blur/);
  });
});
