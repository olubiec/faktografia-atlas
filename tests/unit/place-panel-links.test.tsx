import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { existsSync, readFileSync } from 'node:fs';
import { pickRoles } from '../../src/core/facts/roles';
import { comparePageHref, panelIndicatorIds, rankingHref } from '../../src/core/start/panel-links';
import { readComparePair, readCompareIndicators, writeCompareSearch } from '../../src/core/compare/compare-url';
import { readRankingsState } from '../../src/core/ranking/rankings-url';
import { PlacePanel } from '../../src/view/start/PlaceFacts';
import type { FactsFile } from '../../src/core/start/discoveries';

// Uwagi właściciela do panelu „{Gmina} na tle Polski”: ranking zamiast mapy, większa wartość gminy,
// pełne porównanie z wskaźnikami z panelu, „Zmień miejsce” jako przycisk.
const base = JSON.parse(readFileSync('tests/fixtures/facts-roles/maszewo.json', 'utf8')) as FactsFile;
const file: FactsFile = { ...base, near: { '3204033': ['3201011'] } };
const names = new Map([['3204033', 'Maszewo'], ['3201011', 'Białogard'], ['1434011', 'Ząbki']]);
const cards = pickRoles(file, '3204033');
const twin = { twin: '1434011', year: 2025, dims: 11, href: '/mapa?c=3204033,1434011' };
const html = renderToString(
  <StaticRouter location="/">
    <PlacePanel file={file} cards={cards} teryt="3204033" name="Maszewo" names={names} twin={twin} to={(h) => h} onChange={() => {}} />
  </StaticRouter>,
).replace(/&amp;/g, '&');
// Atrybut data-slot linku nadpisuje przycisk (data-slot="button"), więc rodzaj linku niesie data-link.
const hrefsOf = (kind: string) =>
  [...html.matchAll(/<a [^>]*>/g)].map((m) => m[0]).filter((a) => a.includes(`data-link="${kind}"`)).map((a) => /href="([^"]+)"/.exec(a)![1]);

describe('panel na tle Polski – linki', () => {
  it('„Ranking gmin” prowadzi do zestawienia tego wskaźnika (gminy, rok), a „Na mapie” do mapy', () => {
    const ranking = hrefsOf('ranking');
    expect(ranking).toContain('/zestawienia?i=library-readers-per-1000&l=gmi&y=2025');
    for (const h of ranking) expect(h).toMatch(/^\/zestawienia\?i=/);
    const state = readRankingsState(ranking[0].split('?')[1], () => true);
    expect(state).toMatchObject({ i: 'library-readers-per-1000', l: 'gmi', y: 2025, w: null });
    expect(hrefsOf('map')).toContain('/mapa?i=library-readers-per-1000&y=2025&u=3204033&l=gmi');
  });

  it('wartość gminy jest dużą liczbą pod mniejszym zdaniem o typowej gminie', () => {
    const card = html.split('data-role="unusual"')[1].split('</article>')[0];
    const ref = card.indexOf('data-slot="role-reference"');
    const val = card.indexOf('data-slot="role-value"');
    expect(ref).toBeGreaterThan(-1);
    expect(val).toBeGreaterThan(ref);
    expect(card).toMatch(/class="[^"]*text-sm[^"]*" data-slot="role-reference"/);
    expect(card.slice(val)).toContain('text-2xl');
    expect(card.slice(val)).toContain('Maszewo:');
  });

  it('„Pełne porównanie” (sąsiad i bliźniak) otwiera stronę Porównaj z wskaźnikami z panelu', () => {
    const compare = [...html.matchAll(/href="(\/porownaj\?[^"]+)"/g)].map((m) => m[1]);
    expect(compare.length).toBe(2);
    const shown = cards.filter((c) => !c.none).map((c) => c.indicatorId as string);
    for (const h of compare) {
      const search = h.slice('/porownaj'.length);
      expect(readComparePair(search).a).toBe('3204033');
      expect(readCompareIndicators(search)).toEqual(shown);
    }
    expect(compare[1]).toContain('c=3204033,1434011');
  });

  it('„Zmień miejsce” jest przyciskiem w obramowaniu, nie podkreślonym napisem', () => {
    const btn = html.match(/<button[^>]*>Zmień miejsce<\/button>/)?.[0] ?? '';
    expect(btn).not.toBe('');
    expect(btn).not.toContain('underline');
    expect(btn).toContain('border');
  });
});

describe('panel na tle Polski – bez powtórzeń i bez starego widoku', () => {
  it('karta z dużą liczbą nie powtarza wartości w legendzie paska ani w źródle', () => {
    const card = html.split('data-role="unusual"')[1].split('</article>')[0];
    expect(card).not.toContain('<figcaption');
    expect(card).not.toContain('▲');
    const source = /data-slot="role-source">([^<]+)</.exec(card)?.[1];
    expect(source).toBe('GUS BDL, 2025');
    // Wartość gminy pada w widocznym tekście karty tylko raz (duża liczba).
    const value = /data-slot="role-value".*?tabular-nums">([^<]+)</.exec(card)?.[1] as string;
    expect(card.replace(/aria-label="[^"]*"/g, '').split(value).length - 1).toBe(1);
  });
  it('stary widok „3 rzeczy” z „Twoją okolicą” i bliźniakiem zniknął', () => {
    const src = readFileSync('src/view/start/PlaceFacts.tsx', 'utf8');
    expect(src).not.toMatch(/3 rzeczy|PlaceExtras|FactCard/);
    expect(existsSync('src/view/start/PlaceExtras.tsx')).toBe(false);
    expect(html).not.toMatch(/Twoja okolica|Twój bliźniak/);
  });
});

describe('adresy porównania i zestawień', () => {
  it('lista wskaźników w adresie porównania: zapis, odczyt, bez śmieci', () => {
    expect(comparePageHref('1', '2', ['a-b', 'c'])).toBe('/porownaj?c=1,2&w=a-b,c');
    expect(comparePageHref('1', '2')).toBe('/porownaj?c=1,2');
    expect(writeCompareSearch({ a: null, b: null }, ['x'])).toBe('?w=x');
    expect(readCompareIndicators('?c=1,2&w=a,a,<b>,c')).toEqual(['a', 'c']);
    expect(readCompareIndicators('?c=1,2')).toBeNull();
  });
  it('zestawienie bez roku zostawia najnowszy; wskaźniki panelu bez powtórzeń', () => {
    expect(rankingHref({ indicatorId: 'x', level: 'pow' })).toBe('/zestawienia?i=x&l=pow');
    expect(panelIndicatorIds(['a', undefined, 'b'], ['b', 'c'])).toEqual(['a', 'b', 'c']);
  });
});
