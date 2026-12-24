import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import indicators from '../../config/indicators.json';
import profileData from '../fixtures/seo/profile-12.json';
import unitsData from '../fixtures/seo/units.json';
import indicatorNames from '../../config/indicator-names.json';
import { withShortNames } from '../../src/core/data/load-highlights';
import { withCardNames } from '../../src/core/highlights/names';
import type { HighlightsShard } from '../../src/core/highlights/codec';
import { highlightsSection } from '../../src/core/seo/highlight-page';
import { basicsTitle, residents, roundedPopulation } from '../../src/core/seo/place-basics';
import { plNumber } from '../../src/core/seo/sentences';
import { buildUnitPaths, type SlugUnit } from '../../src/core/seo/slug';
import { buildUnitPage, type PageProfile } from '../../src/core/seo/unit-page';

// W40-S03 po zmianie kierunku (#778): tytuł i opis strony miejsca zaczynają się od ludności, rodzaju i województwa (GUS, rok).
const shard = withCardNames(withShortNames(JSON.parse(readFileSync('tests/fixtures/highlights/shard-12.json', 'utf8')) as HighlightsShard), indicatorNames);
const units = unitsData as SlugUnit[];
const profile = profileData as unknown as PageProfile;
const unit = (t: string) => units.find((u) => u.teryt === t)!;
const popOf = (t: string) => profile.units[t].find((i) => i.indicatorId === 'population')!;
const base = { units, paths: buildUnitPaths(units), indicators };
const build = (t: string, usedTitles = new Set<string>()) => buildUnitPage(unit(t), profile, { ...base, highlights: { shard, usedTitles } });

describe('W40-S03 tytuł: ludność, województwo, GUS i rok', () => {
  it('miasto i powiat: „<Nazwa> – <N> tys. mieszkańców, woj. <x> (GUS <rok>)”, skracany, gdy się nie mieści', () => {
    expect(build('1261').title).toBe('Kraków – 817 tys. mieszkańców, woj. małopolskie (GUS 2025)');
    // Pełny wariant ma 66 znaków → „mieszk.”, województwo zostaje.
    expect(build('1206').title).toBe('Powiat krakowski – 305 tys. mieszk., woj. małopolskie (GUS 2025)');
    expect(build('1219').title).toBe('Powiat wielicki – 147 tys. mieszk., woj. małopolskie (GUS 2025)');
  });

  it('województwo: liczba mieszkańców i stolica, ≤ 65 znaków', () => {
    const t = build('12').title;
    expect(t).toBe('Woj. małopolskie – 3,4 mln mieszk., stolica Kraków (GUS 2025)');
    expect(t.length).toBeLessThanOrEqual(65);
  });

  it('liczby z profilu: zaokrąglenie do tysięcy i milionów, odmiana „mieszkańców”', () => {
    expect(roundedPopulation(popOf('1261').value!)).toBe(`${plNumber(817)} tys.`);
    expect(roundedPopulation(1_861_975)).toBe(`${plNumber(1.9, 1)} mln`);
    expect([1, 22, 342, 12, 113, 25].map(residents)).toEqual(['mieszkaniec', 'mieszkańcy', 'mieszkańcy', 'mieszkańców', 'mieszkańców', 'mieszkańców']);
  });

  it('tytuły różne: użyty tytuł daje kolejny wariant, a bez wariantów – tytuł z faktu', () => {
    const used = new Set<string>();
    const first = build('1261', used).title;
    const second = build('1261', used).title;
    expect(second).not.toBe(first);
    expect(second.startsWith('Kraków – 817 tys.')).toBe(true);
    const all = new Set<string>();
    const seen = Array.from({ length: 6 }, () => build('1219', all).title);
    expect(new Set(seen).size).toBe(seen.length);
    expect(seen.at(-1)!.startsWith('Powiat wielicki: ')).toBe(true);
    expect(basicsTitle(unit('1219'), 'Powiat wielicki', { value: 146697, year: 2025 }, 'małopolskie', new Set(seen))).toBeNull();
  });

  it('gmina zostaje przy tytule z faktu (H04); bez ludności w profilu – też tytuł z faktu', () => {
    expect(build('1219053').title).toBe('Gmina Wieliczka: zwiedzający muzea – 11. miejsce w Polsce');
    expect((profile.units['1217'] ?? []).some((i) => i.indicatorId === 'population')).toBe(false);
    expect(build('1217').title.startsWith('Powiat tatrzański: ')).toBe(true);
  });
});

describe('W40-S03 opis: najpierw podstawy, potem najmocniejszy wyróżnik', () => {
  const desc = (t: string) => build(t).description;

  it('„<Nazwa>: <N> mieszkańców (GUS <rok>). <rodzaj i położenie>.” na początku, 70–160 znaków', () => {
    expect(desc('1261').startsWith(`Kraków: ${plNumber(816614)} mieszkańców (GUS 2025). Miasto na prawach powiatu w woj. małopolskim. `)).toBe(true);
    expect(desc('1219').startsWith(`Powiat wielicki: ${plNumber(146697)} mieszkańców (GUS 2025). Powiat w woj. małopolskim. `)).toBe(true);
    expect(desc('12').startsWith(`Województwo małopolskie: ${plNumber(3429342)} mieszkańcy (GUS 2025). Stolica: Kraków. `)).toBe(true);
    expect(desc('1219053').startsWith(`Gmina Wieliczka: ${plNumber(70471)} mieszkańców (GUS 2025). Gmina miejsko-wiejska w powiecie wielickim, woj. małopolskie. `)).toBe(true);
    for (const t of ['12', '1206', '1219', '1261', '1219053', '1201011', '1206162']) {
      expect(desc(t).length).toBeGreaterThanOrEqual(70);
      expect(desc(t).length).toBeLessThanOrEqual(160);
    }
  });

  it('drugie zdanie to zrozumiały wyróżnik albo płaca, bezrobocie i zmiana ludności (D20); inny wyróżnik tylko w braku danych – opisy różne', () => {
    const ts = ['12', '1206', '1219', '1261', '1219053', '1201011', '1206162'];
    for (const t of ts) {
      const cards = highlightsSection(t, 'X', { shard })!.cards.filter((c) => c.type !== 'T' && c.type !== 'P' && c.indicatorId && c.indicatorId !== 'population');
      const rest = desc(t).split(' (GUS 2025). ')[1];
      const isPlain = /średnia pensja|bezrobocie|(przybyło|ubyło) [\d,]+% mieszkańców/i.test(rest);
      expect(isPlain || cards.some((c) => rest.includes(c.sentence.replace(/\.$/, '').split(' (')[0]))).toBe(true);
      expect(rest).not.toMatch(/^Ludność/);
    }
    expect(new Set(ts.map(desc)).size).toBe(ts.length);
  });

  it('bez wyróżników opis i tytuł jak dawniej (szablon S06)', () => {
    const plain = buildUnitPage(unit('1261'), profile, base);
    const none = buildUnitPage(unit('1261'), profile, { ...base, highlights: { shard: { ...shard, u: {} } } });
    expect(none.description).toBe(plain.description);
  });
});
