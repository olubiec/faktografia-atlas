import { expect, test, type Page } from '@playwright/test';
import { openMap } from './helpers/open-map';
import { menuWindow, routeLibrary } from './helpers/data-menu';

// „Dodaj wskaźnik” w profilu otwiera to samo menu danych co mapa (PRODUKT.md §3.3, B13) zamiast dawnego osobnego okna.
async function openAddWindow(page: Page, unit = '12') {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openMap(page, `?e2e&u=${unit}`);
  await page.waitForFunction(() => (window as any).__atlas?.profileOpen === true);
  const side = page.locator('[data-slot="side"]');
  await side.getByRole('button', { name: 'Dodaj wskaźnik' }).click();
  return { side, win: menuWindow(page) };
}

test.describe('FIX4: okno dodawania wskaźników po kategoriach (@FIX4)', () => {
  test('@FIX4 okno jest przewijane, a klik w kategorię pokazuje jej wskaźniki w środku', async ({ page }) => {
    await routeLibrary(page, 60);
    const { win } = await openAddWindow(page);
    await expect(win).toBeVisible();

    const sections = win.getByRole('navigation', { name: 'Działy' }).getByRole('button');
    const list = win.getByRole('region', { name: 'Wskaźniki' });
    expect(await sections.count()).toBeGreaterThan(1);
    await expect(list.getByRole('listitem')).toHaveCount(0);

    // Dział z długą grupą: jej wskaźniki są w tym samym oknie i przewijają się w swojej kolumnie.
    await sections.last().click();
    await list.getByRole('button', { name: /^Lasy/ }).click();
    await expect(list.getByText('Wymiar 101', { exact: true })).toBeVisible();
    expect(await list.evaluate((el) => getComputedStyle(el).overflowY)).toBe('auto');
    expect(await list.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    await list.getByRole('listitem').last().scrollIntoViewIfNeeded();
    await expect(list.getByRole('listitem').last()).toBeInViewport();

    // Rozwinięta jest tylko jedna kategoria naraz.
    await expect(win.locator('nav[aria-label="Działy"] [aria-current="true"]')).toHaveCount(1);
    await sections.first().click();
    await expect(win.locator('nav[aria-label="Działy"] [aria-current="true"]')).toHaveCount(1);
    await expect(list.getByText('Wymiar 101', { exact: true })).toHaveCount(0);
  });

  test('@FIX4 wskaźnik z biblioteki: dział, grupa, potem wybór w środku dodaje jego wiersz z wartością do profilu', async ({ page }) => {
    await routeLibrary(page);
    const units = (await (await page.request.get('/data/units.json')).json()) as { teryt: string; bdlId: string }[];
    const bdlId = units.find((u) => u.teryt === '1261')!.bdlId;
    await page.route('**/values/8001.json', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ v: '8001', l5: { y: [2023, 2024], d: { [bdlId]: [4300, 4321] } } }) }),
    );
    const { side, win } = await openAddWindow(page, '1261');
    await win.getByRole('navigation', { name: 'Działy' }).getByRole('button', { name: /^Rynek pracy/ }).click();
    await win.getByRole('button', { name: /^Zatrudnienie/ }).click();
    await win.getByRole('list', { name: 'Wskaźniki' }).getByRole('button', { name: /Pracujący ogółem/i }).click();
    await expect(win).toBeHidden();
    const row = side.getByTestId('profile-indicator-list').locator('button[aria-expanded]').filter({ hasText: /pracujący ogółem/i });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(/4\s?321/);
    // Dodanie wiersza nie zmienia wskaźnika mapy.
    expect(new URL(page.url()).searchParams.get('i')).toBeNull();
  });

  test('@FIX4 wyniki z biblioteki są ograniczone do 50', async ({ page }) => {
    await routeLibrary(page, 120);
    const { win } = await openAddWindow(page);
    await win.getByRole('searchbox', { name: 'Szukaj wskaźnika' }).fill('wymiar');
    await expect(win.getByText('Wyniki: 120')).toBeVisible();
    const hits = win.getByRole('list', { name: 'Wskaźniki' }).getByRole('button', { name: /^Wymiar \d+/ });
    await expect(hits).toHaveCount(50);
    await win.getByRole('button', { name: 'Pokaż więcej (70)' }).click();
    await expect(hits).toHaveCount(100);
  });
});

test.describe('FIX4: zoom mapy (@FIX4)', () => {
  test('@FIX4 klawisz „+” przybliża mapę, a „-” oddala (po zmianie obsługi klawiatury)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openMap(page, '?e2e');
    await page.waitForFunction(() => (window as any).__atlas?.ready === true);
    const zoom = () => page.evaluate(() => (window as any).__atlas.viewState.zoom as number);
    const before = await zoom();
    await page.getByLabel('Mapa Polski').focus();
    await page.keyboard.press('+');
    await expect.poll(zoom).toBeGreaterThan(before);
    const mid = await zoom();
    await page.keyboard.press('-');
    await expect.poll(zoom).toBeLessThan(mid);
  });
});
