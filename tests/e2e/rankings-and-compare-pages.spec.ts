import { test, expect } from '@playwright/test';
import { openMap } from './helpers/open-map';

test.describe('Rankings and Compare pages (@W16-M02)', () => {
  const viewports = [
    { width: 1440, height: 900, name: 'desktop' },
    { width: 360, height: 740, name: 'mobile' }
  ];

  for (const vp of viewports) {
    test(`nawigacja miedzy stronami dziala poprawnie (${vp.name})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      await openMap(page);

      // Menu główne: na telefonie w oknie, na komputerze w nagłówku (PRODUKT §2 i §5: Start · Mapa).
      const menuLink = async (name: string) => {
        if (vp.name === 'mobile') {
          const menuBtn = page.getByRole('banner').getByRole('button', { name: 'Menu', exact: true });
          await expect(menuBtn).toBeVisible();
          await menuBtn.click();
          return page.getByRole('dialog').getByRole('link', { name, exact: true });
        }
        return page.getByRole('banner').getByRole('link', { name, exact: true });
      };

      await page.goto('/zestawienia?i=population');
      await expect(page).toHaveURL(/\/zestawienia/);
      await (await menuLink('Mapa')).click();
      await expect(page).toHaveURL(/\/mapa(\?.*)?$/);

      await page.goto('/porownaj');
      await expect(page).toHaveURL(/\/porownaj/);
      await expect(page.getByRole('heading', { name: 'Porównaj miejsca' })).toBeVisible();

      // Strony Biblioteki nie ma (B14, #628): bez linku na stronie, stary adres to 404, a jej rolę pełni wybór danych na mapie.
      await expect(page.getByRole('link', { name: 'Biblioteka', exact: true })).toHaveCount(0);
      await page.goto('/biblioteka');
      await expect(page.getByRole('heading', { name: 'Błąd 404' })).toBeVisible();
      await page.goto('/mapa?menu=dane');
      await expect(page.getByRole('dialog').getByPlaceholder('np. bezrobocie, zarobki, mieszkania')).toBeVisible();

      await page.goto('/porownaj');
      await (await menuLink('Mapa')).click();
      await expect(page).toHaveURL(/\/mapa(\?.*)?$/); // z parametrami lub bez
    });
  }

  test('na /zestawienia z rankingiem widac podsumowanie mediany, najwyzej/najnizej i liste jednostek', async ({ page }) => {
    await page.goto('/zestawienia?i=population');
    await expect(page.getByText(/mediana/i)).toBeVisible();
    await expect(page.getByText(/najwyżej/i)).toBeVisible();
    await expect(page.getByText(/najniżej/i)).toBeVisible();
    await expect(page.getByText(/lista jednostek/i)).toBeVisible();
  });

  test('na /porownaj klikniecie gotowego pojedynku laduje mapki i tabele porownania', async ({ page }) => {
    await page.goto('/porownaj');

    await expect(page.getByTestId('comparison-result')).not.toBeVisible();

    await page.getByRole('button', { name: /Warszawa vs Kraków/i }).click();

    await expect(page).toHaveURL(/c=1465(%2C|,)1261/);
    await expect(page.getByTestId('comparison-result')).toBeVisible();

    // CompareMaps adds data-slot="compare-maps" or data-slot="compare-map"
    await expect(page.locator('[data-slot="compare-maps"]')).toBeVisible();

    // The table has multiple rows with indicators
    await expect(page.locator('table')).toBeVisible();
  });
});
