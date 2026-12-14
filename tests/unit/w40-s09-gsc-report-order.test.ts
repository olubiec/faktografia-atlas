import { describe, expect, it } from 'vitest';
import { buildReport, renderMarkdown, reportWindow } from '../../src/core/seo/gsc-report';

// Tabele „20 zapytań / stron” idą od największej liczby wyświetleń, nie w kolejności z API (alfabet przy 0 kliknięć).
const row = (key: string, clicks: number, impressions: number) => ({ keys: [key], clicks, impressions, ctr: 0, position: 5 });
const analytics = {
  totals: { rows: [row('', 3, 300)] },
  query: { rows: [row('a jaki najmniejszy', 0, 1), row('bezrobocie województwa', 0, 40), row('powierzchnia mieszkania', 2, 243)] },
  page: { rows: [] },
};

describe('W40-S09 kolejność w raporcie', () => {
  it('zapytania od największej liczby wyświetleń', () => {
    const md = renderMarkdown(buildReport({ window: reportWindow(new Date('2026-12-14T06:00:00Z')), current: analytics, previous: analytics, sitemaps: {}, inspections: [], previousState: null }));
    const section = md.split('## 20 zapytań')[1] ?? '';
    const order = ['powierzchnia mieszkania', 'bezrobocie województwa', 'a jaki najmniejszy'].map((q) => section.indexOf(q));
    expect(order.every((i) => i > 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });
});
