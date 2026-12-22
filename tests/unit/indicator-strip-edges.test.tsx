import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { IndicatorStrip } from '@/view/start/IndicatorStrip';

// Pasek wskaźników na telefonie: pierwsza i ostatnia zakładka też stają na środku (odstęp pół paska po obu stronach),
// więc sąsiednia zakładka nie jest ucięta do kilku pikseli (pole dotykowe ≥ 44 px, strażnik C09 na 360/390 px).
const html = renderToString(
  <IndicatorStrip size={4} itemAt={(i) => ({ key: String(i), title: `W${i}` })} active={0} onSelect={() => {}} panelId="p" idBase="b" />,
);

describe('Pasek wskaźników: brzegi na telefonie', () => {
  it('ma dwa ukryte odstępy: przed pierwszą i po ostatniej zakładce, tylko poniżej md', () => {
    const spacers = [...html.matchAll(/<div aria-hidden="true" class="([^"]+)"/g)].map((m) => m[1]);
    expect(spacers).toHaveLength(2);
    for (const c of spacers) expect(c).toMatch(/md:hidden/);
    expect(html.indexOf('aria-hidden="true"')).toBeLessThan(html.indexOf('role="tab"'));
    expect(html.lastIndexOf('aria-hidden="true"')).toBeGreaterThan(html.lastIndexOf('role="tab"'));
  });
  it('odstęp = połowa paska minus połowa zakładki (w-40), z tokenu odstępów', () => {
    expect(html).toContain('w-[calc(50%-var(--spacing)*20)]');
    expect(html).toContain('w-40');
  });
  it('zmiana zaznaczenia bez ruchu użytkownika ustawia pasek bez animacji', () => {
    const src = readFileSync('src/view/start/IndicatorStrip.tsx', 'utf8');
    expect(src).toMatch(/behavior: byUser\.current \? scrollBehavior\(\) : 'auto'/);
    expect(src).toMatch(/onClick=\{\(\) => pick\(index\)\}/);
  });
});
