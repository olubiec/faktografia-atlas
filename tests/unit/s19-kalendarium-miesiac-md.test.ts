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
});
