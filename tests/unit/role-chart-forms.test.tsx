import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { changeCard } from '../../src/core/facts/anomaly-cards';
import type { AnomalyShard } from '../../src/core/facts/anomaly-types';
import { RoleChart } from '../../src/view/start/RoleChart';

const dist = { m: 10, lo: 0, hi: 20, b: [1, 2, 3, 2, 1] };
const an: AnomalyShard = {
  m: [['x', 'Wskaźnik', 'na 1000', 2025, 'u', 0, dist]],
  u: {},
  c: { '1': [0, 4, 9, 2020, 95] },
  n: {},
  s: { '1': [[4, 5, null, 8, 8.5, 9]] },
};

describe('wykresy kart ról', () => {
  it('karta zmiany niesie wartości rok po roku i rysuje je jako linię z podpisanymi latami', () => {
    const card = changeCard(an, '1', new Set())!;
    expect(card.series).toEqual([4, 5, null, 8, 8.5, 9]);
    const html = renderToString(<RoleChart card={card} dist={dist} name="Gmina" unitLabel="na 1000" value={9} caption={false} />);
    expect(html).toContain('data-chart="change"');
    expect(html).toContain('data-points="5"');
    expect(html).toContain('>2020<');
    expect(html).toContain('>2025<');
    // Brak odczytu przerywa linię (dwa odcinki), nie jest zgadywany.
    expect((html.match(/<path /g) ?? []).length).toBe(2);
  });
  it('bez serii (stary plik) zostają dwa punkty z początku i końca okna', () => {
    const card = changeCard({ ...an, s: undefined }, '1', new Set())!;
    const html = renderToString(<RoleChart card={card} dist={dist} name="Gmina" unitLabel="na 1000" value={9} caption={false} />);
    expect(html).toContain('data-points="2"');
    expect(html).toContain('>4<');
  });
  it('mocna strona: pasek ma próg z konfiguracji, słabsza: liczby przy kropkach', () => {
    const strong = renderToString(<RoleChart card={{ role: 'strong', main: '', reference: '', source: '', percentile: 90 }} dist={dist} name="G" unitLabel="%" value={18} caption={false} />);
    expect(strong).toContain('próg');
    const weak = renderToString(<RoleChart card={{ role: 'weak', main: '', reference: '', source: '', percentile: 10 }} dist={dist} name="G" unitLabel="%" value={2} caption={false} />);
    expect(weak).toContain('mediana 10');
  });
});
