import { test, expect, type Page } from '@playwright/test';
import { openMap } from './helpers/open-map';

// W38-H03: panel „Co wyróżnia {miejsce}” w profilu na mapie (plik highlights/<WW>.json z public/data).
const ready = (page: Page) => page.waitForFunction(() => (window as any).__atlas?.ready === true);

async function setup(page: Page, width: number, query: string) {
  await page.setViewportSize({ width, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('fa-consent-v1', JSON.stringify({ value: 'denied', at: new Date().toISOString() }));
  });
  const data: string[] = [];
  page.on('request', (r) => {
    const m = r.url().match(/\/data\/(profiles|highlights|facts|parts)\/[^?]+/);
    if (m) data.push(m[0]);
  });
  await openMap(page, query);
  await ready(page);
  const panel = page.locator('[data-slot="highlights-panel"]');
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.locator('[data-slot="highlight-card"]').first()).toBeVisible({ timeout: 20_000 });
  return { panel, data };
}

test.describe('@W38-H03 wyróżniki w profilu', () => {
  test('@PATH wybór powiatu → panel z ≥ 4 kartami → „Pokaż na mapie” zmienia ?i= i ?y= w 1 kliknięciu, profil zostaje', async ({ page }) => {
    const { panel } = await setup(page, 1280, '?e2e&u=1217&l=pow');
    await expect(panel.getByRole('heading', { name: 'Co wyróżnia powiat tatrzański' })).toBeVisible();
    expect(await panel.locator('[data-slot="highlight-card"]:visible').count()).toBeGreaterThanOrEqual(4);
    // Kolumna profilu jest wąska: widać 4 karty, reszta pod „Pokaż wszystkie”. Które karty są na wierzchu, zależy od danych GUS.
    await panel.getByRole('button', { name: /^Pokaż wszystkie \(\d+\)$/ }).click();
    // Karta wskaźnika głównego (plik values/ z public/data); zmienne biblioteki b… mapa pobiera z gałęzi danych – nie w teście.
    const card = panel.locator('[data-slot="highlight-card"]:visible:not([data-indicator^="b"])').filter({ has: page.getByRole('button', { name: 'Pokaż na mapie' }) }).first();
    const id = await card.getAttribute('data-indicator');
    expect(id).toBeTruthy();
    await card.getByRole('button', { name: 'Pokaż na mapie' }).click();
    await page.waitForFunction((i) => new URL(location.href).searchParams.get('i') === i, id);
    const url = new URL(page.url());
    expect(url.searchParams.get('y')).toMatch(/^\d{4}$/);
    expect(url.searchParams.get('u')).toBe('1217');
    await expect(page.locator('[data-slot="highlights-panel"][data-teryt="1217"]')).toBeVisible();
    await page.waitForFunction((i) => (window as any).__atlas?.choropleth?.indicatorId === i, id, { timeout: 20_000 });
    expect(await page.evaluate(() => (window as any).__atlas.selected)).toBe('1217');
  });

  test('otwarcie profilu pobiera jeden profiles/<WW>.json i najwyżej jeden highlights/<WW>.json', async ({ page }) => {
    const { data } = await setup(page, 1280, '?e2e&u=1219053');
    const unique = [...new Set(data)];
    expect(unique.filter((u) => u.startsWith('/data/profiles/'))).toEqual(['/data/profiles/12.json']);
    expect(unique.filter((u) => u.startsWith('/data/highlights/'))).toEqual(['/data/highlights/12.json']);
    expect(unique.filter((u) => u.startsWith('/data/facts/'))).toEqual([]);
    // Części miasto/wieś to osobna sekcja profilu gminy (PRODUKT §7) – dozwolony tylko plik tego samego województwa.
    expect(unique.filter((u) => u.startsWith('/data/parts/') && u !== '/data/parts/12.json')).toEqual([]);
    expect(data.filter((u) => u.startsWith('/data/highlights/'))).toHaveLength(1);
  });

  for (const width of [360, 390]) {
    test(`na ${width} px brak poziomego przewijania, napisy w kartach w polach, 4 karty i „Pokaż wszystkie”`, async ({ page }) => {
      const { panel } = await setup(page, width, '?e2e&u=1219053&sheet=full');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      await expect(panel.locator('[data-slot="highlight-card"]:visible')).toHaveCount(4);
      const more = panel.getByRole('button', { name: /^Pokaż wszystkie \(\d+\)$/ });
      await expect(more).toBeVisible();
      expect((await more.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await more.click();
      const total = await panel.locator('[data-slot="highlight-card"]').count();
      await expect(panel.locator('[data-slot="highlight-card"]:visible')).toHaveCount(total);
      const outside = await panel.evaluate((el) =>
        [...el.querySelectorAll('[data-slot="highlight-card"]')].flatMap((card) => {
          const box = card.getBoundingClientRect();
          return [...card.querySelectorAll('p, span, a, button, h3, h4')]
            .filter((n) => {
              const r = n.getBoundingClientRect();
              return r.width > 0 && (r.left < box.left - 0.5 || r.right > box.right + 0.5 || n.scrollWidth > n.clientWidth + 1);
            })
            .map((n) => n.textContent);
        }),
      );
      expect(outside).toEqual([]);
      for (const b of await panel.getByRole('button', { name: 'Pokaż na mapie' }).all()) {
        expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
    });
  }

  test('przy prefers-reduced-motion brak animacji w panelu', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const { panel } = await setup(page, 390, '?e2e&u=1217&l=pow&sheet=full');
    const animated = await panel.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => getComputedStyle(n).animationName !== 'none').length);
    expect(animated).toBe(0);
  });
});
