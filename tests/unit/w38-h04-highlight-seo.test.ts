import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import { highlightCards } from '../../src/core/highlights/cards';
import { auditPages, readPage } from '../../src/core/seo/audit';
import { buildMainIndex, highlightTitle, mainHighlight, type HighlightsContext } from '../../src/core/seo/highlight-page';
import { renderUnitPage } from '../../src/core/seo/page-template';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// H04: wyróżniki na statycznych stronach miejsc (fixture tests/fixtures/highlights/shard-12.json).
const profile = profileData as unknown as PageProfile;
const units = unitsData as SlugUnit[];
const paths = buildUnitPaths(units);
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const names = new Map(units.map((u) => [u.teryt, u.name]));
const base = { units, paths, indicators };
const unit = (teryt: string) => units.find((u) => u.teryt === teryt)!;
const index = buildMainIndex([shard]);
const hlCtx = (extra: Partial<HighlightsContext> = {}): HighlightsContext => ({ shard, names, index, ...extra });
const page = (teryt: string, extra: Partial<HighlightsContext> = {}) => buildUnitPage(unit(teryt), profile, { ...base, highlights: hlCtx(extra) });
const pageWithoutPopulation = (teryt: string, extra: Partial<HighlightsContext> = {}) => buildUnitPage(unit(teryt), { ...profile, units: { ...profile.units, [teryt]: profile.units[teryt]!.filter((i) => i.indicatorId !== 'population') } }, { ...base, highlights: hlCtx(extra) });
const ASSETS = { css: ['/assets/index.css'] };
const render = (teryt: string, p = page(teryt)) => renderUnitPage({ ...p, level: unit(teryt).level, centroid: null }, ASSETS);

describe('W38-H04 tytuł i opis z faktu głównego', () => {
  it('powiat tatrzański: tytuł „Powiat tatrzański: …” ≤ 65 znaków z liczbą faktu głównego; opis 120–160 znaków z „2025”', () => {
    const p = page('1217');
    expect(p.title.startsWith('Powiat tatrzański:')).toBe(true);
    expect(p.title.length).toBeLessThanOrEqual(65);
    expect(p.title).toContain('59 razy więcej');
    expect(p.description.length).toBeGreaterThanOrEqual(120);
    expect(p.description.length).toBeLessThanOrEqual(160);
    expect(p.description).toContain('2025');
  });

  it('Wieliczka: tytuł z faktu głównego ≤ 65 znaków; bez krótkiej formy i za długi – fallback pageTitle', () => {
    // D26: strona gminy zaczyna tytuł od ludności, więc tytuł z faktu (zapas) sprawdzamy na profilu bez ludności.
    const p = pageWithoutPopulation('1219053');
    expect(p.title).toBe('Gmina Wieliczka: zwiedzający muzea – 11. miejsce w Polsce');
    expect(p.title.length).toBeLessThanOrEqual(65);
    // Fakt M bez krótkiej formy i z długą nazwą tematu → żaden kandydat nie mieści się w 65 znakach.
    const long: HighlightsShard = { ...shard, ind: shard.ind.map((x) => (x[0] === 'b1243' ? ['bx', 'Bardzo długa i techniczna nazwa zmiennej z katalogu GUS bez krótkiej formy', x[2], x[3], x[4], x[5]] : x)) };
    const lp = pageWithoutPopulation('1219053', { shard: long });
    // Od W40-S03: zamiast ogólnego pageTitle bierzemy tytuł z innego faktu miejsca (placeTitle).
    expect(lp.title).not.toContain('Bardzo długa');
    expect(lp.title.startsWith('Gmina Wieliczka')).toBe(true);
    expect(lp.title.length).toBeLessThanOrEqual(65);
    // Powtórzony tytuł → fallback.
    const main = mainHighlight(highlightCards(shard, '1219053'))!;
    expect(highlightTitle('Gmina Wieliczka', shard, main.highlight, new Set([p.title]))).toBeNull();
  });
});

describe('W38-H04 sekcja „Co wyróżnia…” w HTML', () => {
  it('jeden <h2> „Co wyróżnia …” i tyle <article>, ile kart; nazwy i zdania zescapowane', () => {
    const html = render('1219053');
    expect(html.match(/<h2[^>]*>Co wyróżnia [^<]+<\/h2>/g)).toEqual(['<h2 id="wyrozniki" class="text-xl font-bold text-tusz">Co wyróżnia gminę Wieliczka</h2>']);
    expect(html.match(/<article/g)).toHaveLength(shard.u['1219053'].length);
    // Sekcja przed tabelą „Dane GUS”.
    expect(html.indexOf('id="wyrozniki"')).toBeLessThan(html.indexOf('id="dane"'));
    const evil: HighlightsShard = { ...shard, ind: shard.ind.map((x) => (x[0] === 'b1243' ? [x[0], 'Muzea <script>alert(1)</script>', x[2], x[3], x[4], x[5]] : x)) };
    const p = page('1219053', { shard: evil });
    const bad = render('1219053', { ...p, h1: 'Gmina <b>Wieliczka</b>' });
    expect(bad).not.toContain('<script>alert');
    expect(bad).not.toContain('<b>Wieliczka</b>');
    expect(bad).toContain('Muzea &lt;script&gt;alert(1)&lt;/script&gt;');
    expect(bad).toContain('Co wyróżnia gminę &lt;b&gt;Wieliczka&lt;/b&gt;');
  });

  it('link karty do rankingu tylko, gdy adres rankingu istnieje', () => {
    const existing = new Set(['/ranking/ludnosc/gminy']);
    const rankingPath = (id: string) => (id === 'population' && existing.has('/ranking/ludnosc/gminy') ? '/ranking/ludnosc/gminy' : null);
    const p = page('1219053', { rankingPath });
    const withRanking = p.highlights!.cards.filter((c) => c.ranking);
    expect(withRanking.map((c) => c.indicatorId)).toEqual(['population']);
    const html = render('1219053', p);
    expect(html.match(/href="\/ranking\/ludnosc\/gminy"/g)).toHaveLength(1);
    expect(page('1219053').highlights!.cards.every((c) => c.ranking === null)).toBe(true);
  });

  it('„Podobne pod względem…” nie linkuje do siebie i ma ≤ 3 pozycje tego samego poziomu', () => {
    const sample = ['12', '1201', '1206', '1217', '1219', '1261', '1201011', '1206162', '1219022', '1219053'];
    for (const teryt of sample) {
      const p = page(teryt);
      const similar = p.highlights?.similarLinks ?? [];
      expect(similar.length).toBeLessThanOrEqual(3);
      for (const l of similar) {
        expect(l.path).not.toBe(p.path);
        expect(l.teryt.length).toBe(p.teryt.length);
      }
    }
    // Co najmniej jedna strona ma sekcję (fakty główne powtarzają się w pliku małopolskim).
    const any = sample.map((t) => page(t)).find((p) => p.highlights?.similarLinks.length);
    expect(any).toBeTruthy();
    expect(render(any!.teryt, any!)).toMatch(/Podobne pod względem: /);
  });

  it('JSON-LD Place ma additionalProperty z PropertyValue dla każdego wyróżnika z wartością liczbową', () => {
    const html = render('1217');
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const place = ld.find((x) => x['@type'] === 'Place');
    const numeric = shard.u['1217'].filter((r) => Number(r[1]) >= 0);
    expect(place.additionalProperty).toHaveLength(numeric.length);
    for (const pv of place.additionalProperty) {
      expect(pv['@type']).toBe('PropertyValue');
      expect(typeof pv.value).toBe('number');
      expect(pv.name).toMatch(/\(\d{4}\)$/);
    }
  });

  it('bez ctx.highlights model jest identyczny jak przed zmianą (brak pól wyróżników)', () => {
    for (const t of ['12', '1217', '1219053', '1261']) {
      const plain = buildUnitPage(unit(t), profile, base);
      expect(plain.highlights).toBeUndefined();
      expect(plain.title).toBe(buildUnitPage(unit(t), profile, { ...base, highlights: undefined }).title);
      expect(renderUnitPage({ ...plain, level: unit(t).level, centroid: null }, ASSETS)).not.toContain('wyrozniki');
    }
  });

  it('teksty kart nie naruszają słownika tonu', async () => {
    const { findViolations } = await import('../../src/core/facts/tone-guard');
    for (const t of ['12', '1217', '1219053', '1261']) {
      const p = page(t);
      const texts = [p.title, p.description, ...p.highlights!.cards.flatMap((c) => [c.heading, c.sentence, c.number])];
      expect(findViolations(texts.join(' '))).toEqual([]);
    }
  });
});

describe('W38-H04 audyt', () => {
  const pageOf = (path: string, level: string, mainFact: string, count = 6) =>
    readPage(path, `<title>${path}</title><link rel="canonical" href="https://faktografia.eu${path}"><h1>x</h1>`, undefined, { level, mainFact, count });

  it('ostrzeżenie, gdy ten sam fakt główny jest na > 15% stron poziomu', () => {
    const pages = Array.from({ length: 10 }, (_, i) => pageOf(`/gmina/g${i}`, 'gmi', i < 2 ? 'b1243|M' : `x${i}|K`));
    const issues = auditPages(pages, []);
    const share = issues.filter((i) => i.code === 'main-fact-share');
    expect(share).toHaveLength(1);
    expect(share[0].path).toBe('b1243|M');
    expect(share[0].level).toBe('warning');
    const fine = auditPages(Array.from({ length: 10 }, (_, i) => pageOf(`/gmina/g${i}`, 'gmi', i < 1 ? 'b1243|M' : `x${i}|K`)), []);
    expect(fine.filter((i) => i.code === 'main-fact-share')).toEqual([]);
  });

  it('ostrzeżenie dla strony indeksowanej z < 4 wyróżnikami', () => {
    const issues = auditPages([pageOf('/powiat/a', 'pow', 'a|K', 3), pageOf('/powiat/b', 'pow', 'b|K', 6)], []);
    expect(issues.filter((i) => i.code === 'few-highlights').map((i) => i.path)).toEqual(['/powiat/a']);
  });
});
