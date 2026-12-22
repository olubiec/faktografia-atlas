import { test, expect, type Locator, type Page } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { openMap } from './helpers/open-map';
import { canvasPoint, VOIVODESHIP_CENTROIDS } from './helpers/map-tap';
import { menuTrigger, menuWindow, routeLibrary } from './helpers/data-menu';

test.describe('Mobile Indicator Bar & Sheet (@S15)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem(
        'fa-consent-v1',
        JSON.stringify({ value: 'denied', at: new Date().toISOString() })
      );
    });
    await routeLibrary(page);
    await openMap(page, '?e2e');
    await page.waitForFunction(() => (window as any).__atlas?.ready === true);
    await page.waitForFunction(() => (window as any).__atlas?.choropleth != null);
  });

  test('tapping bottom bar opens indicator sheet and selecting an indicator updates ?i= (@S15)', async ({
    page,
  }) => {
    const barButton = page.locator('[data-slot="mobile-indicator-bar"] button').first();
    await expect(barButton).toBeVisible();

    const barBox = await barButton.boundingBox();
    expect(barBox).not.toBeNull();
    if (barBox) {
      expect(barBox.height).toBeGreaterThanOrEqual(48);
    }

    await barButton.click();

    const sheet = page.getByRole('dialog', { name: 'Panel wskaźnika' });
    await expect(sheet).toBeVisible();

    // Wybór wskaźnika wewnątrz arkusza zmienia ?i= i stan mapy
    const pickerButton = menuTrigger(sheet);
    await expect(pickerButton).toBeVisible();
    await pickerButton.click();

    // Menu danych (okno na cały ekran, układ stack): szukamy i wybieramy wynik
    const menu = menuWindow(page);
    await menu.getByRole('searchbox', { name: 'Szukaj wskaźnika' }).fill('bezrobocie');
    const option = menu.getByRole('button', { name: /Stopa bezrobocia rejestrowanego/ }).first();
    await expect(option).toBeVisible();
    await option.click();

    await page.waitForFunction(
      () => (window as any).__atlas?.choropleth?.indicatorId === 'unemployment-rate'
    );
    expect(new URL(page.url()).searchParams.get('i')).toBe('unemployment-rate');

    // Dolny pasek odzwierciedla nowy wskaźnik
    const bottomBar = page.locator('[data-slot="mobile-indicator-bar"]');
    await expect(bottomBar).toContainText('Stopa bezrobocia rejestrowanego');
  });

  test('opening a unit profile automatically closes the indicator sheet (@S15)', async ({
    page,
  }) => {
    const barButton = page.locator('[data-slot="mobile-indicator-bar"] button').first();
    await barButton.click();

    const indicatorSheet = page.getByRole('dialog', { name: 'Panel wskaźnika' });
    await expect(indicatorSheet).toBeVisible();

    // Kliknięcie jednostki w rankingu „Najwyżej” w arkuszu otwiera profil jednostki i zamyka arkusz wskaźnika
    const firstRankButton = indicatorSheet
      .getByRole('list', { name: 'Najwyżej' })
      .getByRole('button')
      .first();
    await firstRankButton.scrollIntoViewIfNeeded();
    await expect(firstRankButton).toBeVisible();
    await firstRankButton.click();

    await page.waitForFunction(() => (window as any).__atlas?.profileOpen === true);
    await expect(indicatorSheet).toBeHidden();
  });

  test('indicator sheet closes via close button (×) and passes axe audit (@S15)', async ({
    page,
  }) => {
    const barButton = page.locator('[data-slot="mobile-indicator-bar"] button').first();
    await barButton.click();

    const indicatorSheet = page.getByRole('dialog', { name: 'Panel wskaźnika' });
    await expect(indicatorSheet).toBeVisible();

    const results = await new AxeBuilder({ page }).include('[role="dialog"]').analyze();
    expect(results.violations).toEqual([]);

    const closeBtn = indicatorSheet.getByRole('button', { name: 'Zamknij' });
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();

    await expect(indicatorSheet).toBeHidden();
  });
});

// Pierwsza wizyta: pasek zgody nie zasłania paska wskaźnika (PRODUKT.md §5), więc dane można wybrać przed odpowiedzią.
for (const size of [{ width: 360, height: 740 }, { width: 390, height: 844 }]) {
  test.describe(`Pierwsza wizyta: pasek wskaźnika nad paskiem zgody (${size.width}x${size.height}) (@S15)`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(size);
      await routeLibrary(page);
    });
    const consentOf = (page: Page) => page.getByRole('region', { name: 'Zgoda na analitykę' });
    const barOf = (page: Page) => page.locator('[data-slot="mobile-indicator-bar"]');
    const tooltipOf = (page: Page) => page.locator('[role="status"]', { hasText: 'Otwórz profil' });
    /** Odstęp od dolnej krawędzi `upper` do górnej krawędzi `lower` (ujemny = nachodzą na siebie). */
    const gap = async (upper: Locator, lower: Locator) => {
      const [a, b] = [(await upper.boundingBox())!, (await lower.boundingBox())!];
      return b.y - (a.y + a.height);
    };
    const expectGap = async (upper: Locator, lower: Locator, min: number, max: number) => {
      await expect.poll(() => gap(upper, lower)).toBeGreaterThanOrEqual(min);
      await expect.poll(() => gap(upper, lower)).toBeLessThanOrEqual(max);
    };
    const tapPomorskie = async (page: Page) => {
      await page.waitForFunction(() => (window as any).__atlas?.choropleth != null);
      await page.waitForFunction(() => (window as any).__atlas?.camera?.animating !== true);
      const canvas = page.locator('.maplibregl-canvas');
      const { lon, lat } = VOIVODESHIP_CENTROIDS.pomorskie;
      await canvas.click({ position: await canvasPoint(page, canvas, lon, lat) });
      await expect(tooltipOf(page)).toBeVisible();
    };

    test('pasek jest widoczny i działa, nie zasłania „Wróć”, a po odpowiedzi wraca na dół', async ({ page }) => {
      await openMap(page, '?e2e&u=12');
      await page.waitForFunction(() => (window as any).__atlas?.profileOpen === true);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => (window as any).__atlas?.profileOpen === false);
      const [consent, bar] = [consentOf(page), barOf(page)];
      await expect(consent).toBeVisible();
      await expectGap(bar, consent, -1, 1);
      // Okruszki z powrotem („‹”) są u góry mapy, w całości nad paskiem.
      await expectGap(page.getByRole('navigation', { name: 'Ścieżka' }), bar, 0, size.height);

      // Dotknięcie paska otwiera arkusz mimo widocznego paska zgody.
      await bar.getByRole('button').first().click();
      const sheet = page.getByRole('dialog', { name: 'Panel wskaźnika' });
      await expect(sheet).toBeVisible();
      await sheet.getByRole('button', { name: 'Zamknij' }).click();
      await expect(sheet).toBeHidden();

      await consent.getByRole('button', { name: 'Nie' }).click();
      await expect(consent).toBeHidden();
      await expect
        .poll(async () => {
          const b = (await bar.boundingBox())!;
          return Math.round(size.height - (b.y + b.height));
        })
        .toBe(12);
    });

    test('dymek miejsca stoi nad paskiem także po odpowiedzi na zgodę', async ({ page }) => {
      await openMap(page, '?e2e');
      await expect(consentOf(page)).toBeVisible();
      await expectGap(barOf(page), consentOf(page), -1, 1);
      await tapPomorskie(page);
      await expectGap(tooltipOf(page), barOf(page), 11, 13);

      await consentOf(page).getByRole('button', { name: 'Nie' }).click();
      await expect(consentOf(page)).toBeHidden();
      await expect(tooltipOf(page)).toBeVisible();
      await expectGap(tooltipOf(page), barOf(page), 11, 13);
    });

    test('dymek otwarty, zanim pojawi się pasek zgody, podnosi się razem z paskiem wskaźnika', async ({ page }) => {
      // Pasek zgody dochodzi, gdy przeglądarka jest bezczynna: wstrzymujemy jego plik, aż dymek będzie na ekranie.
      let release = () => {};
      const held = new Promise<void>((resolve) => (release = resolve));
      await page.route('**/assets/ConsentBar-*.js', async (route) => {
        await held;
        await route.continue();
      });
      await openMap(page, '?e2e');
      await tapPomorskie(page);
      await expect(consentOf(page)).toHaveCount(0);
      release();
      await expect(consentOf(page)).toBeVisible();
      await expectGap(barOf(page), consentOf(page), -1, 1);
      await expectGap(tooltipOf(page), barOf(page), 11, 13);
    });
  });
}
