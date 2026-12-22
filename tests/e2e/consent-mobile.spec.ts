import { test, expect } from '@playwright/test';
import { openMap } from './helpers/open-map';

test.describe('Consent Bar Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('bar height is max 15% of window and buttons are on one line', async ({ page }) => {
    await openMap(page);

    const consentBar = page.getByRole('region', { name: 'Zgoda na analitykę' });
    await expect(consentBar).toBeVisible();

    const box = await consentBar.boundingBox();
    expect(box).not.toBeNull();

    // max 15% of 844 is 126.6
    expect(box!.height).toBeLessThanOrEqual(126.6);

    const denyBtn = consentBar.getByRole('button', { name: 'Nie', exact: true });
    const acceptBtn = consentBar.getByRole('button', { name: 'Zgadzam się', exact: true });

    const denyBox = await denyBtn.boundingBox();
    const acceptBox = await acceptBtn.boundingBox();

    expect(denyBox).not.toBeNull();
    expect(acceptBox).not.toBeNull();

    // Buttons should be on the same horizontal line
    expect(denyBox!.y).toEqual(acceptBox!.y);

    // Accept it to see if it disappears
    await acceptBtn.click();
    await expect(consentBar).toBeHidden();
  });

  test('na małym telefonie (360 × 740) pasek też mieści się w 15% wysokości, a napis nie wychodzi poza pole', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await openMap(page);
    const consentBar = page.getByRole('region', { name: 'Zgoda na analitykę' });
    await expect(consentBar).toBeVisible();
    expect((await consentBar.boundingBox())!.height).toBeLessThanOrEqual(740 * 0.15);
    const more = (await consentBar.getByRole('link', { name: 'Więcej' }).boundingBox())!;
    expect(more.width).toBeGreaterThanOrEqual(44);
    expect(more.height).toBeGreaterThanOrEqual(44);
    expect(more.x + more.width).toBeLessThanOrEqual(360);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
});
