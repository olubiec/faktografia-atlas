import { test, expect } from '@playwright/test';
import { openMap } from './helpers/open-map';
import { BOTTOM_GAP_PX } from '../../src/view/map/sheetInset';

test.describe('Dolny pasek na telefonie (@fix-pasek)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem('fa-consent-v1', JSON.stringify({ value: 'denied', at: new Date().toISOString() }));
    });
    await openMap(page, '?e2e');
    await page.waitForFunction(() => (window as any).__atlas?.ready === true);
  });

  test('pasek jest widoczny, przy dole ekranu (stały odstęp 12 px) i rozwija się do góry (@fix-pasek)', async ({ page }) => {
    const bar = page.locator('[data-slot="mobile-indicator-bar"]');
    await expect(bar).toBeVisible();

    // Pasek leży w całości na ekranie, dokładnie o celowy odstęp dolny (C01/C08, `mb-3`) od krawędzi, bez przewijania strony.
    const box = await bar.boundingBox();
    expect(box).not.toBeNull();
    const viewportHeight = page.viewportSize()!.height;
    expect(BOTTOM_GAP_PX).toBe(12);
    expect(Math.abs(viewportHeight - BOTTOM_GAP_PX - (box!.y + box!.height))).toBeLessThanOrEqual(1);
    expect(box!.height).toBeGreaterThanOrEqual(48);
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight)).toBe(true);

    const button = bar.getByRole('button').first();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.click();

    const sheet = page.getByRole('dialog', { name: 'Panel wskaźnika' });
    await expect(sheet).toBeVisible();
    const sheetBox = await sheet.boundingBox();
    expect(sheetBox).not.toBeNull();
    // Arkusz wyrasta od dołu: jego dolna krawędź jest przy dole ekranu, a góra wysoko nad paskiem.
    expect(sheetBox!.y).toBeLessThan(box!.y);
    expect(sheetBox!.y + sheetBox!.height).toBeGreaterThanOrEqual(viewportHeight - 1);
  });
});
