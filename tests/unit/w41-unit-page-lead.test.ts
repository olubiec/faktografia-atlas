import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import indicators from '../../config/indicators.json';
import factsData from '../fixtures/facts/shard-12.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import { highlightCards } from '../../src/core/highlights/cards';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import type { PageFacts } from '../../src/core/seo/fact-lead';
import { buildMainIndex, mainHighlight } from '../../src/core/seo/highlight-page';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// W41-S11: wstęp strony miejsca z wyróżników (nagrane pliki: profil, fakty i wyróżniki województwa małopolskiego).
const profile = profileData as unknown as PageProfile;
const units = unitsData as SlugUnit[];
const facts = factsData as unknown as PageFacts;
const paths = buildUnitPaths(units);
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const names = new Map(units.map((u) => [u.teryt, u.name]));
const index = buildMainIndex([shard]);
const unit = (teryt: string) => units.find((u) => u.teryt === teryt)!;
const base = { units, paths, indicators, facts };
const page = (teryt: string, s: HighlightsShard = shard, p: PageProfile = profile) =>
  buildUnitPage(unit(teryt), p, { ...base, highlights: { shard: s, names, index } });

// Od D21 (powiaty, miasta) i D24 (gminy) wstęp zaczyna się od pensji, budżetu, mieszkań i pracy. Wyróżniki są we wstępie wtedy,
// gdy GUS nie podaje tych danych – ten plik sprawdza ten przypadek na profilu bez nich; wstęp z danymi: w46-page-value.
const EVERYDAY = new Set(['income-per-capita', 'dwellings-per-1000', 'unemployed-share-working-age']);
const withoutEveryday: PageProfile = { ...profile, units: Object.fromEntries(Object.entries(profile.units).map(([t, list]) => [t, t.length === 7 ? list.filter((i) => !EVERYDAY.has(i.indicatorId)) : list])) };
const PAGES = Object.keys(profile.units).filter((t) => shard.u[t] && t.length === 7 && !/^\d{2}[67]/.test(t));

describe('W41-S11 wstęp z wyróżników', () => {
  it('wstęp ma ≤ 3 zdania: ludność, potem zdania z wyróżników jednostki (bez karty głównej)', () => {
    for (const t of PAGES) {
      const p = page(t, shard, withoutEveryday);
      const cards = highlightCards(shard, p.teryt, names);
      const main = mainHighlight(cards)!;
      const sentences = cards.map((c) => c.sentence);
      expect(p.lead.length).toBeLessThanOrEqual(3);
      expect(p.lead.length).toBeGreaterThanOrEqual(2);
      expect(p.lead[0]).toMatch(/mieszka/);
      for (const s of p.lead.slice(1)) expect(sentences).toContain(s);
      expect(p.lead).not.toContain(main.sentence);
      // Te same rekordy co karty sekcji „Co wyróżnia…”.
      for (const s of p.lead.slice(1)) expect(p.highlights!.cards.map((c) => c.sentence)).toContain(s);
    }
  });

  it('bez zdań starego silnika faktów i „Najlepsze/Najsłabsze miejsce w kraju”, gdy wyróżników wystarcza', () => {
    const p = page('1219053', shard, withoutEveryday);
    expect(p.lead).toHaveLength(3);
    expect(p.lead.join(' ')).not.toMatch(/Najlepsze miejsce w kraju|Najsłabsze miejsce w kraju|Pod względem liczby ludności/);
  });

  it('jednostka bez wyróżników w pliku – dotychczasowy wstęp', () => {
    const empty: HighlightsShard = { ...shard, u: Object.fromEntries(Object.entries(shard.u).filter(([t]) => t !== '1219053')) };
    const withEmpty = page('1219053', empty);
    const without = buildUnitPage(unit('1219053'), profile, base);
    expect(withEmpty.lead).toEqual(without.lead);
    expect(withEmpty.lead.length).toBeGreaterThan(3);
  });
});

describe('W41-S11 „Najlepsze/Najsłabsze miejsce w kraju” tylko w skrajnych 10%', () => {
  // Powiat krakowski z samą kartą główną (brak 2 wyróżników do wstępu) i miejscami w kraju ustawionymi w teście.
  const T = '1206';
  const tCards = highlightCards(shard, T);
  const onlyMain: HighlightsShard = { ...shard, u: { ...shard.u, [T]: [shard.u[T][tCards.indexOf(mainHighlight(tCards)!)]] } };
  const withRanks = (best: number, worst: number): PageProfile => ({
    ...profile,
    units: {
      ...profile.units,
      // Bez pensji i bezrobocia (D21) wstęp wraca do wyróżników i miejsc w kraju.
      [T]: profile.units[T].filter((i) => i.indicatorId !== 'avg-wage' && i.indicatorId !== 'unemployment-rate').map((i) => ({
        ...i,
        rankNational: i.indicatorId === 'natural-increase' ? best : i.indicatorId === 'forest-cover' ? worst : 190,
        totalNational: 380,
      })),
    },
  });

  it('41. na 380 – zdania nie ma; 3. na 380 – jest', () => {
    const mid = page(T, onlyMain, withRanks(41, 200)).lead.join(' ');
    expect(mid).not.toContain('Najlepsze miejsce w kraju');
    expect(mid).not.toContain('41. miejsce na 380');
    const top = page(T, onlyMain, withRanks(3, 200)).lead;
    expect(top.some((s) => s.startsWith('Najlepsze miejsce w kraju') && s.includes('3. miejsce na 380'))).toBe(true);
    expect(top.length).toBeLessThanOrEqual(3);
  });

  it('„Najsłabsze” tylko w ostatnich 10%: 300. na 380 – nie, 378. na 380 – tak', () => {
    expect(page(T, onlyMain, withRanks(41, 300)).lead.join(' ')).not.toContain('Najsłabsze miejsce w kraju');
    const low = page(T, onlyMain, withRanks(41, 378)).lead;
    expect(low.some((s) => s.startsWith('Najsłabsze miejsce w kraju') && s.includes('378. miejsce na 380'))).toBe(true);
  });
});
