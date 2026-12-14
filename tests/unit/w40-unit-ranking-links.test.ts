import { describe, expect, it } from 'vitest';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import { renderUnitPage, type RankingOf, type RenderModel } from '../../src/core/seo/page-template';
import { rankingPath, type RankingLevel } from '../../src/core/seo/ranking-page';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// W40-S04: nazwa wskaźnika w tabeli „Dane GUS” prowadzi do rankingu na poziomie strony (docs/SEO.md §1, wniosek 2).
// Dane: wycinek prawdziwego public/data/profiles/12.json (ten sam co w S06/S07).
const profile = profileData as unknown as PageProfile;
const units = unitsData as SlugUnit[];
const ctx = { units, paths: buildUnitPaths(units), indicators };
const unit = (teryt: string) => units.find((u) => u.teryt === teryt)!;
const ASSETS = { css: ['/assets/index-abc.css'] };
const byId = new Map(indicators.map((i) => [i.id, i]));

function model(teryt: string): RenderModel {
  const u = unit(teryt);
  return { ...buildUnitPage(u, profile, ctx), level: u.level, centroid: [19.94, 50.06] };
}

/** Jak w build-pages.mjs: adres tylko, gdy strona rankingu istnieje (tu: zbiór „zbudowanych” stron). */
function rankingOfFrom(existing: ReadonlySet<string>): RankingOf {
  return (id: string, level: RankingLevel) => {
    const ind = byId.get(id);
    const p = ind ? rankingPath(ind, level) : null;
    return p && existing.has(p) ? p : null;
  };
}
const allAt = (level: RankingLevel, skip: readonly string[] = []) =>
  new Set(indicators.filter((i) => !skip.includes(i.id)).map((i) => rankingPath(i, level)));

/** Wiersze tabeli „Dane GUS”: nagłówek wiersza (th scope=row). */
const tableSection = (html: string) => html.match(/<section aria-labelledby="dane"[\s\S]*?<\/section>/)?.[0] ?? '';
const rowHeads = (html: string) => [...tableSection(html).matchAll(/<th scope="row"[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1]);
const rowLink = (head: string) => head.match(/<a href="([^"]+)"[^>]*>([^<]*)<\/a>/);

describe('W40-S04 linki z tabeli strony miejsca do rankingów', () => {
  it('strona powiatu linkuje każdy wskaźnik z rankingiem powiatów do /ranking/<wskaźnik>/powiaty', () => {
    const page = model('1206');
    expect(page.rows.length).toBeGreaterThan(3);
    const html = renderUnitPage(page, ASSETS, rankingOfFrom(allAt('pow')));
    const heads = rowHeads(html);
    expect(heads).toHaveLength(page.rows.length);
    page.rows.forEach((row, i) => {
      const link = rowLink(heads[i]);
      expect(link).not.toBeNull();
      expect(link![1]).toBe(rankingPath(byId.get(row.indicatorId)!, 'pow'));
      expect(link![1]).toMatch(/^\/ranking\/[^/]+\/powiaty$/);
      // Tekst linku to nazwa wskaźnika.
      expect(link![2]).toBe(row.name);
    });
  });

  it('miasto na prawach powiatu też linkuje do rankingu powiatów, województwo – do rankingu województw', () => {
    const city = renderUnitPage(model('1261'), ASSETS, rankingOfFrom(allAt('pow')));
    const cityLinks = rowHeads(city).map((h) => rowLink(h)?.[1]);
    expect(cityLinks.length).toBeGreaterThan(0);
    for (const href of cityLinks) expect(href).toMatch(/\/powiaty$/);

    const voiv = renderUnitPage(model('12'), ASSETS, rankingOfFrom(allAt('woj')));
    const voivLinks = rowHeads(voiv).map((h) => rowLink(h)?.[1]);
    expect(voivLinks.length).toBeGreaterThan(0);
    for (const href of voivLinks) expect(href).toMatch(/\/wojewodztwa$/);
  });

  it('strona gminy linkuje do rankingu gmin, gdy rankingOf zwraca adres', () => {
    const page = model('1219053');
    const asked: RankingLevel[] = [];
    const base = rankingOfFrom(allAt('gmi'));
    const html = renderUnitPage(page, ASSETS, (id, level) => (asked.push(level), base(id, level)));
    expect(new Set(asked)).toEqual(new Set(['gmi']));
    const links = rowHeads(html).map((h) => rowLink(h)?.[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) expect(href).toMatch(/^\/ranking\/[^/]+\/gminy$/);
  });

  it('bez rankingOf tabela jest taka jak dziś: brak linków w wierszach', () => {
    const page = model('1206');
    const without = renderUnitPage(page, ASSETS);
    expect(rowHeads(without).every((h) => !h.includes('<a '))).toBe(true);
    expect(tableSection(without)).not.toContain('/ranking/');
    // Funkcja, która nie zna żadnego rankingu, daje identyczny HTML.
    expect(renderUnitPage(page, ASSETS, () => null)).toBe(without);
  });

  it('wskaźnik bez strony rankingu nie ma linku (adresów nie zgadujemy)', () => {
    const page = model('1206');
    const missing = page.rows[0].indicatorId;
    const html = renderUnitPage(page, ASSETS, rankingOfFrom(allAt('pow', [missing])));
    const linked = rowHeads(html).map((h) => rowLink(h)?.[1] ?? null);
    const expected = page.rows.map((r) => (r.indicatorId === missing ? null : rankingPath(byId.get(r.indicatorId)!, 'pow')));
    expect(linked).toEqual(expected);
    // Wiersz bez rankingu zostaje samym tekstem z nazwą wskaźnika.
    const plain = rowHeads(html)[page.rows.findIndex((r) => r.indicatorId === missing)];
    expect(plain).not.toContain('<a ');
    expect(plain.startsWith(page.rows.find((r) => r.indicatorId === missing)!.name)).toBe(true);
    expect(tableSection(html)).not.toContain(`href="${rankingPath(byId.get(missing)!, 'pow')}"`);
  });
});
