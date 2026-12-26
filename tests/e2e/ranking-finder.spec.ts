import { expect, test } from '@playwright/test';

// D24 (docs/SEO.md): „Znajdź swoją gminę” na statycznych rankingach i zestawieniach.
test('link ze strony gminy otwiera ranking z wynikiem tej gminy', async ({ page }) => {
  await page.goto('/gmina/goleniow');
  await page.locator('section[aria-labelledby="dane"]').getByRole('link', { name: 'Dochody budżetu gminy na mieszkańca' }).click();
  await expect(page).toHaveURL(/\/gminy#m-\d{7}$/);
  const result = page.locator('#znajdz [role="status"]');
  await expect(result).toContainText('Gmina Goleniów');
  await expect(result).toContainText('w Polsce');
});

test('wpisanie nazwy bez polskich znaków podpowiada gminę, a strona nie wychodzi poza ekran telefonu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zestawienie/najbogatsze-gminy');
  await page.getByLabel('Znajdź swoją gminę').fill('zakopane');
  await page.locator('#znajdz').getByRole('button', { name: /Zakopane/ }).first().click();
  await expect(page.locator('#znajdz [role="status"]')).toContainText('zł');
  for (const path of ['/zestawienie/najbogatsze-gminy', '/ranking/dochody-budzetu-gminy-na-mieszkanca/gminy', '/ranking/stopa-bezrobocia-rejestrowanego/powiaty', '/powiat/goleniowski']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(390);
  }
});
