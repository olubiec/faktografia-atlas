import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderMonthMarkdown } from '../../scripts/data/calendar-month-md.mjs';

const dni = JSON.parse(readFileSync('tests/fixtures/kalendarium/kalendarium-dni.json', 'utf8'));
const md = renderMonthMarkdown(dni);

describe('S19: klikany miesiąc w Markdown (GitHub)', () => {
  it('ma siatkę Pn–Nd z linkiem do każdego dnia z danymi', () => {
    expect(md).toContain('| Pn | Wt | Śr | Cz | Pt | So | Nd |');
    for (const d of Object.keys(dni.days)) expect(md).toContain(`(#${d})`);
  });
  it('każdy link z siatki ma swój nagłówek dnia (kliknięcie przeskakuje)', () => {
    for (const d of Object.keys(dni.days)) expect(md).toContain(`\n### ${d}\n`);
  });
  it('opisuje publikacje GUS, rozwijane listy i legendę', () => {
    expect(md).toContain('<details>');
    expect(md).toContain('GUS publikuje');
    expect(md).toContain('✅ pobrane');
  });
  it('bez dni z danymi nadal daje czytelny plik', () => {
    expect(renderMonthMarkdown({ updated: '2026-12-01', days: {} })).toContain('Brak dni z danymi');
  });
  it('pokazuje nasze działania tygodniowe w przyszłych poniedziałkach i codzienne na górze', () => {
    const out = renderMonthMarkdown({ updated: '2026-12-01', days: {} });
    expect(out).toContain('[**7**](#2026-12-07)<br>🤖'); // poniedziałek
    expect(out).toContain('\n### 2026-12-07\n');
    expect(out).toContain('Raport tygodniowy SEO');
    expect(out).toContain('## Codziennie robot robi');
    expect(out).not.toContain('(#2026-12-08)'); // wtorek bez działań tygodniowych
  });
  it('oznacza co przeszło, co nie, i przenosi niezrobione na następny dzień', () => {
    const runs = [{ wf: 'Fetch data', date: '2026-12-01', ok: true }, { wf: 'Fetch data', date: '2026-12-02', ok: false }];
    const out = renderMonthMarkdown({ updated: '2026-12-03', days: {} }, runs);
    expect(out).toContain('[**2**](#2026-12-02)<br>⚠️');
    expect(out).toContain('❌ nie wykonano');
    expect(out).toContain('przeniesione z 2026-12-02');
    expect(out).toContain('🕐 jeszcze nie było przebiegu'); // dziś bez przebiegów
  });
});
