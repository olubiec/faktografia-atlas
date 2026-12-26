import { expect, test } from '@playwright/test';

// Mapy i tabele do pobrania (docs/SEO.md D25): linki prowadzą do prawdziwych plików.
test('strona z mapami: pliki pierwszej karty istnieją, a strona mieści się na telefonie', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/mapy-do-pobrania/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mapy Polski do pobrania');
  const files = await page.locator('main li:has(h3)').first().locator('a[download]').evaluateAll((links) => links.map((l) => l.getAttribute('href')!));
  expect(files.length).toBeGreaterThanOrEqual(6);
  const start: Record<string, number[]> = { png: [0x89, 0x50], csv: [0xef, 0xbb], svg: [0x3c, 0x73] };
  for (const href of files) expect([...(await (await request.get(href)).body()).subarray(0, 2)], href).toEqual(start[href.split('.').pop()!]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
