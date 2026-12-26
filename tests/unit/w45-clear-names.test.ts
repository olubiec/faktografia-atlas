import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import names from '../../config/indicator-names.json';
import { cardName, clearName, hasClearName, nameProblem } from '../../src/core/catalog/clear-name';
import { searchCatalog } from '../../src/core/catalog/search';
import { buildCatalogTree } from '../../src/core/catalog/tree';
import { nameIssues, renderNameIssues } from '../../src/core/catalog/name-report';
import { withClearNames } from '../../src/core/indicators/load-available';
import { buildRegistry, type AvailableVariable } from '../../src/core/indicators/registry';

const POPULATION = 'STAN LUDNOŚCI > LUDNOŚĆ > Ludność wg płci';
const PERMITS = 'PRZEMYSŁ I BUDOWNICTWO > BUDOWNICTWO > Wskaźniki - pozwolenia na budowę';
const v = (id: string, n: string, c = POPULATION): AvailableVariable => ({ id, n, u: '-', c, lv: ['woj', 'pow', 'gmi'], y: [2024, 2025] });

describe('W45 zrozumiałe nazwy wskaźników', () => {
  it('gotowa nazwa ze słownika wygrywa z nazwą GUS', () => {
    expect(clearName(v('1726282', 'budynki biurowe (PKOB 122)', PERMITS), names)).toBe('Pozwolenia na budowę na 1000 mieszkańców: biurowce');
  });

  it('nowy wskaźnik w znanym temacie dostaje nazwę z szablonu, bez kodu PKOB', () => {
    const fresh = v('99999999', 'budynki szpitali (PKOB 1264)', PERMITS);
    expect(clearName(fresh, names)).toBe('Pozwolenia na budowę na 1000 mieszkańców: budynki szpitali');
    expect(hasClearName(fresh, names)).toBe(true);
  });

  it('kody, zapisy tabel i urwane początki są zgłaszane, zwykłe nazwy nie', () => {
    for (const bad of ['Budownictwo (sekcja F)', 'Budynki biurowe (PKOB 122)', 'będących pod zarządem gminy', 'podmioty wg PKD 2007', '15–29', 'x'.repeat(91)]) expect(nameProblem(bad)).not.toBeNull();
    for (const good of ['Mediana wieku', 'Mieszkania z łazienką', 'Pożary']) expect(nameProblem(good)).toBeNull();
  });

  it('niezrozumiały nowy wskaźnik jest oznaczony, a zrozumiały dostaje nazwę w rejestrze', () => {
    const file = withClearNames({ variables: [v('99999998', 'jednostki sekcja Q', 'A > B > C'), v('1612083', 'ogółem – łazienka')] }, names)!;
    expect(file.variables.map((x) => x.x ?? false)).toEqual([true, false]);
    expect(buildRegistry([], file).all.find((i) => i.id === 'b1612083')?.name).toBe('Mieszkania z łazienką');
  });

  it('słownik jest przygotowywany raz na cały spis, nie przy każdym wskaźniku (telefon nie może stanąć)', () => {
    let reads = 0;
    const counted = { ids: {}, replace: [], get topics() { reads++; return [['Zasoby', 'Mieszkania: {n}', 'Mieszkania']]; } };
    const variables = Array.from({ length: 500 }, (_, i) => ({ id: String(i), n: `cecha ${i}`, u: 'szt.', c: 'Zasoby', lv: [], y: [] }));
    const out = withClearNames({ variables } as unknown as Parameters<typeof withClearNames>[0], counted)!;
    expect(out.variables[7]!.t).toBe('Mieszkania: cecha 7');
    expect(reads).toBe(1);
  });

  it('bez słownika (błąd sieci) spis zostaje bez zmian', () => {
    const file = { variables: [v('1', 'ludność')] };
    expect(withClearNames(file, null)).toBe(file);
  });

  it('roczniki dostają pełną nazwę z reguły', () => {
    const c = 'LUDNOŚĆ > STAN LUDNOŚCI > Ludność wg pojedynczych roczników wieku i płci';
    expect(['ogółem – 0', 'mężczyźni – 4', 'kobiety – 18'].map((n) => clearName(v('9', n, c), names))).toEqual(['Mieszkańcy do 1 roku życia', 'Mężczyźni w wieku 4 lat', 'Kobiety w wieku 18 lat']);
  });

  it('wyszukiwarka znajduje wskaźnik po nowej nazwie i po nazwie z GUS', () => {
    const file = withClearNames({ variables: [v('1726282', 'budynki biurowe (PKOB 122)', PERMITS)] }, names);
    const tree = buildCatalogTree([], file);
    for (const q of ['biurowce', 'budynki biurowe']) expect(searchCatalog(tree, q).map((h) => h.entry.id)).toEqual(['b1726282']);
  });

  it('na karcie nie powtarza jednostki, która stoi przy liczbie', () => {
    expect(cardName('Hotele na 10 tys. mieszkańców', 'na 1000 mieszkańców')).toBe('Hotele');
    expect(cardName('Pracujący (%)', '%')).toBe('Pracujący');
    expect(cardName('Pracujący (%)', 'osoba')).toBe('Pracujący (%)');
  });

  it('nazwy w słowniku nie mają kodów ani zapisów z tabel i mieszczą się w limicie', () => {
    expect(Object.entries(names.ids).filter(([, n]) => nameProblem(n) !== null)).toEqual([]);
  });

  it('raport wypisuje niezrozumiałe i powtórzone nazwy, a pusty mówi, że wszystko jest w porządku', () => {
    const list = nameIssues([v('99999998', 'jednostki sekcja Q'), v('99999997', 'mosty'), v('99999996', 'mosty')], names);
    expect(list.map((x) => x.id)).toEqual(['99999998', '99999996']);
    expect(renderNameIssues(list)).toContain('`99999998`');
    expect(renderNameIssues([])).toBe('Nazwy wskaźników: wszystkie zrozumiałe.');
  });

  it('słownik jest dociągany osobno, nie w pierwszym pliku strony', () => {
    expect(readFileSync('src/core/catalog/load-clear-names.ts', 'utf8')).toContain("import('../../../config/indicator-names.json')");
  });
});
