import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { openMap } from './helpers/open-map';

test.describe('Home Page', () => {
  test('loads properly, displays title, panel description and map', async ({ page }) => {
    await openMap(page);
    await expect(page).toHaveTitle('Mapa Polski z danymi GUS – Faktografia');

    const logo = page.locator('img[alt="Faktografia"]');
    await expect(logo).toBeVisible();

    // Tytuł strony jest w DOM dla czytników ekranu; opis i liczby są w panelu wskaźnika.
    await expect(page.locator('main h1')).toHaveText('Mapa Polski z danymi GUS');
    const panel = page.getByRole('complementary', { name: 'Panel wskaźnika' });
    await expect(panel).toContainText('16 województw, 380 powiatów i 2479 gmin. Dane z Banku Danych Lokalnych GUS.');
    await expect(page.locator('[aria-label="Mapa Polski"]')).toBeVisible();
  });

  test('na telefonie panel i mapa nie wychodzą poza ekran', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openMap(page);
    for (const sel of ['aside[aria-label="Panel wskaźnika"]', '[aria-label="Mapa Polski"]']) {
      const box = await page.locator(sel).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(390 + 1);
    }
  });

  test('logo switches in light/dark mode and ?logo=znak replaces logo with mark', async ({ page }) => {
    await page.goto('/?logo=znak');

    const logoZnak = page.locator('header img[alt="Faktografia"]');
    const themeButton = page.locator('header button', { hasText: 'Motyw:' }).first();

    // Force light mode
    await themeButton.click(); // Jasny
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(logoZnak).toHaveAttribute('src', '/brand/faktografia-znak-granat.svg');

    // Switch to dark mode
    await themeButton.click(); // Ciemny
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(logoZnak).toHaveAttribute('src', '/brand/faktografia-znak-jasny.svg');

    // Remove ?logo=znak, verify standard logo
    await page.goto('/');
    const logo = page.locator('header img[alt="Faktografia"]');
    await expect(logo).toHaveAttribute('src', '/brand/faktografia-logo-jasne.svg');
  });

  test('menu ma Start i Mapę, a linki stopki prowadzą do działających stron na komputerze', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const menu = page.locator('header nav').first();
    await expect(menu.getByRole('link')).toHaveText(['Start', 'Mapa']);

    await page.getByRole('contentinfo').getByRole('link', { name: 'O projekcie' }).click();
    await expect(page).toHaveURL(/\/o-projekcie/);
    await expect(page.locator('h1', { hasText: 'O projekcie' })).toBeVisible();

    await page.getByRole('contentinfo').getByRole('link', { name: 'Skąd są dane' }).click();
    await expect(page).toHaveURL(/\/zrodla/);
    await expect(page.locator('h1', { hasText: 'Skąd są dane' })).toBeVisible();
  });

  test('mobile menu in Sheet works with keyboard and closes on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuBtn = page.locator('header button[aria-label="Menu"]');
    await expect(menuBtn).toBeVisible();

    await menuBtn.click();
    const mapLink = page.getByRole('dialog').getByRole('link', { name: 'Mapa' });
    await expect(mapLink).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Start' })).toBeVisible();

    // Close on Escape
    await page.keyboard.press('Escape');
    await expect(mapLink).not.toBeVisible();

    // Open and click link
    await menuBtn.click();
    await expect(mapLink).toBeVisible();
    await mapLink.click();
    await expect(page).toHaveURL(/\/mapa/);
  });

  test('ma najwyżej jedno ręczne zakreślenie na /mapa (STYL.md §7)', async ({ page }) => {
    await openMap(page);
    await page.waitForTimeout(700); // Allow rough-notation animation to initialize
    const annotations = page.locator('svg.rough-annotation');
    expect(await annotations.count()).toBeLessThanOrEqual(1);
  });

  test('no horizontal scroll at 390px viewport width', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const isNotHorizontallyScrollable = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    });
    expect(isNotHorizontallyScrollable).toBe(true);
  });

  test('axe accessibility audits pass in light and dark mode on /, /o-projekcie, and /zrodla', async ({ page }) => {
    const paths = ['/', '/o-projekcie', '/zrodla'];

    for (const path of paths) {
      // Light mode
      await page.goto(path);
      let results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, `Axe violations on ${path} (light)`).toEqual([]);

      // Dark mode
      await page.addInitScript(() => {
        localStorage.setItem('faktografia-theme', 'dark');
      });
      await page.goto(path);
      results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, `Axe violations on ${path} (dark)`).toEqual([]);
    }
  });

  test('prefers dark theme from localStorage set via addInitScript', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('faktografia-theme', 'dark');
    });

    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    const logo = page.locator('header img[alt="Faktografia"]');
    await expect(logo).toHaveAttribute('src', '/brand/faktografia-logo-jasne.svg');
  });

  test('theme switcher button touch target is at least 44x44 px', async ({ page }) => {
    await page.goto('/');

    const themeButton = page.locator('header button', { hasText: 'Motyw:' }).first();
    await expect(themeButton).toBeVisible();

    const box = await themeButton.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });

  test('no requests to Google Fonts', async ({ page }) => {
    const googleFontsRequests: string[] = [];

    page.on('request', request => {
      const url = request.url();
      if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
        googleFontsRequests.push(url);
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(googleFontsRequests).toHaveLength(0);
  });

  test('no CSP errors in console', async ({ page }) => {
    const cspErrors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error' && msg.text().toLowerCase().includes('content security policy')) {
        cspErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(cspErrors).toEqual([]);
  });

  test('theme switcher works', async ({ page }) => {
    await page.goto('/');

    const themeButton = page.locator('header button', { hasText: 'Motyw:' }).first();
    await expect(themeButton).toBeVisible();

    await themeButton.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(themeButton).toContainText('Motyw: Jasny');

    await themeButton.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(themeButton).toContainText('Motyw: Ciemny');

    const logo = page.locator('header img[alt="Faktografia"]');
    await expect(logo).toHaveAttribute('src', '/brand/faktografia-logo-jasne.svg');
  });

  test('404 page works', async ({ page }) => {
    await page.goto('/does-not-exist');

    const heading = page.locator('h1', { hasText: 'Błąd 404' });
    await expect(heading).toBeVisible();

    const backLink = page.locator('a', { hasText: 'Wróć na stronę główną' });
    await expect(backLink).toBeVisible();
  });
});
