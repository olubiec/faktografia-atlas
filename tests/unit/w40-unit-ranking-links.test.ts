import { describe, expect, it } from 'vitest';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import { escapeHtml as text } from '../../src/core/seo/html';
import { LINK, renderUnitPage, type RankingOf } from '../../src/core/seo/page-template';
import { rankingPath, type RankingLevel } from '../../src/core/seo/ranking-page';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// W40-S04: nazwa wskaźnika w tabeli „Dane GUS” prowadzi do rankingu na poziomie strony (tylko istniejącego).
const profile = profileData as unknown as PageProfile;
const units = unitsData as SlugUnit[];
const ctx = { units, paths: buildUnitPaths(units), indicators };
const unit = (teryt: string) => units.find((u) => u.teryt === teryt)!;
const page = (teryt: string) => buildUnitPage(unit(teryt), profile, ctx);
const ASSETS = { css: ['/assets/index.css'] };
const render = (teryt: string, rankingOf?: RankingOf) =>
  renderUnitPage({ ...page(teryt), level: unit(teryt).level, centroid: null }, ASSETS, rankingOf);

const byId = new Map(indicators.map((i) => [i.id, i]));
/** Jak w build-pages.mjs: adres tylko, gdy strona rankingu jest w zbiorze istniejących. */
const rankingOfFrom = (existing: (id: string, level: RankingLevel) => boolean): RankingOf => (id, level) => {
  const ind = byId.get(id);
  return ind && existing(id, level) ? rankingPath(ind, level) : null;
};
const tableHtml = (html: string) => html.slice(html.indexOf('<section aria-labelledby="dane"'), html.indexOf('</table>'));
const rowsOf = (html: string) => tableHtml(html).split('<tr>').slice(2);

describe('W40-S04 linki z tabeli „Dane GUS” do rankingów', () => {
  it('powiat krakowski i Kraków (miasto na prawach powiatu): każdy wskaźnik z rankingiem powiatów ma link /ranking/<wskaźnik>/powiaty z nazwą wskaźnika', () => {
    for (const teryt of ['1206', '1261']) {
      const calls: [string, RankingLevel][] = [];
      const rankingOf = rankingOfFrom((id, level) => (calls.push([id, level]), true));
      const p = page(teryt);
      expect(p.rows.length).toBeGreaterThan(0);
      const table = tableHtml(render(teryt, rankingOf));
      for (const r of p.rows) {
        const href = rankingPath(byId.get(r.indicatorId)!, 'pow');
        expect(href).toMatch(/^\/ranking\/[a-z0-9-]+\/powiaty$/);
        expect(table).toContain(`<a href="${href}" class="${LINK}">${text(r.name)}</a>`);
      }
      expect(rowsOf(table).filter((row) => row.includes('<a ')).length).toBe(p.rows.length);
      expect(calls.length).toBeGreaterThan(0);
      expect(calls.every(([, level]) => level === 'pow')).toBe(true);
      expect(table).not.toContain('kliknij');
    }
  });

  it('gmina Wieliczka: link do rankingu gmin, gdy rankingOf zwraca adres', () => {
    const p = page('1219053');
    const first = p.rows[0]!;
    const rankingOf = rankingOfFrom((id, level) => id === first.indicatorId && level === 'gmi');
    const table = tableHtml(render('1219053', rankingOf));
    const href = rankingPath(byId.get(first.indicatorId)!, 'gmi');
    expect(href).toMatch(/\/gminy$/);
    expect(table).toContain(`href="${href}"`);
    expect(table.match(/<a /g)).toHaveLength(1);
  });

  it('bez rankingOf tabela jest taka jak dotąd: brak linków w wierszach', () => {
    const html = render('1206');
    expect(rowsOf(html).length).toBe(page('1206').rows.length);
    for (const row of rowsOf(html)) expect(row).not.toContain('<a ');
    // Funkcja zwracająca zawsze null daje identyczny HTML jak brak funkcji.
    expect(render('1206', () => null)).toBe(html);
  });

  it('wskaźnik bez strony rankingu nie ma linku, jego nazwa zostaje tekstem', () => {
    const p = page('1206');
    const without = p.rows[0]!;
    const rankingOf = rankingOfFrom((id) => id !== without.indicatorId);
    const rows = rowsOf(render('1206', rankingOf));
    const row = rows.find((r) => r.includes(`>${text(without.name)}`))!;
    expect(row).toBeDefined();
    expect(row).not.toContain('<a ');
    expect(rows.filter((r) => r.includes('<a ')).length).toBe(p.rows.length - 1);
  });
});
