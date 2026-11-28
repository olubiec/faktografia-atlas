import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { axisTicks } from '../../src/core/facts/chart-axis';
import { changeCard } from '../../src/core/facts/anomaly-cards';
import { RoleChart } from '../../src/view/start/RoleChart';
import type { DistEntry } from '../../src/core/facts/percentile-types';
import type { RoleCard } from '../../src/core/facts/roles';

const dist: DistEntry = { m: 3.97, lo: 0.5, hi: 12, b: Array.from({ length: 20 }, (_, i) => 20 - i) };
const card = (role: RoleCard['role'], extra: Partial<RoleCard> = {}): RoleCard => ({ role, main: '', reference: '', source: '', ...extra });

describe('Oś wykresów kart ról: realne liczby', () => {
  it('podaje początek skali, medianę i koniec skali z rozkładu', () => {
    expect(axisTicks(dist).map((t) => [t.kind, t.text])).toEqual([['lo', '0,5'], ['median', '3,97'], ['hi', '12']]);
  });
  it('mediana tuż przy końcu skali nie zasłania jego napisu (koniec znika)', () => {
    const kinds = (m: number) => axisTicks({ ...dist, m }).map((t) => t.kind);
    expect(kinds(0.6)).toEqual(['median', 'hi']);
    expect(kinds(11.9)).toEqual(['lo', 'median']);
  });
  it.each(['unusual', 'extreme', 'strong', 'weak'] as const)('karta „%s” ma pod wykresem liczby osi i wartość gminy', (role) => {
    const html = renderToString(<RoleChart card={card(role)} dist={dist} value={8.1} name="Goleniów" unitLabel="na 1000 mieszkańców" caption={false} />);
    expect(html).toContain('data-slot="chart-axis"');
    expect(html).toContain('mediana 3,97');
    expect(html).toContain('0,5');
    expect(html).toContain('Goleniów: 8,1');
  });
  it('karta zmiany z pliku anomalii rysuje linię z liczbami z obu lat', () => {
    const an = { m: [['x', 'Wskaźnik', '%', 2025, 'u', 0, dist]], c: { '0200001': [0, 99.1, 97.2, 2015, 40] } };
    const c = changeCard(an as never, '0200001', new Set()) as RoleCard;
    expect(c.past).toEqual({ year: 2015, value: 99.1 });
    const html = renderToString(<RoleChart card={c} dist={dist} value={97.2} name="Goleniów" unitLabel="%" caption={false} />);
    expect(html).toContain('data-chart="change"');
    expect(html).toContain('2015: 99,1');
    expect(html).toContain('2025: 97,2');
  });
});
