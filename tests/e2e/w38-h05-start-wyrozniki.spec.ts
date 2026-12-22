import { test, expect, type Page } from '@playwright/test';
import shard12 from '../fixtures/highlights/shard-12.json' with { type: 'json' };

// W38-H05: stan B strony startowej z kart wyróżników (te same co profil), dla gmin, powiatów i województw.
const ready = (page: Page) => page.waitForFunction(() => (window as any).__atlas?.ready === true);

async function setup(page: Page, width: number, place?: string) {
  await page.setViewportSize({ width, height: 844 });
  await page.addInitScript((p) => {
    localStorage.setItem('fa-consent-v1', JSON.stringify({ value: 'denied', at: new Date().toISOString() }));
    if (p) localStorage.setItem('faktografia.place', p);
  }, place ?? null);
  const data: string[] = [];
  page.on('request', (r) => {
    const m = new URL(r.url()).pathname.match(/^\/data\/(facts|highlights|profiles|parts)\/.+/);
    if (m) data.push(m[0]);
  });
  await page.goto('/?e2e');
  const section = page.getByRole('region', { name: 'Odkrycia' });
  await section.scrollIntoViewIfNeeded();
  return { section, data };
}

async function choose(page: Page, section: ReturnType<Page['getByRole']>, query: string, option: RegExp) {
  const input = section.getByRole('combobox', { name: 'Wpisz miejscowość' });
  await input.click();
  await input.fill(query);
  const opt = section.getByRole('option', { name: option }).first();
  await expect(opt).toBeVisible({ timeout: 20_000 });
  await opt.click();
}

const cards = (panel: ReturnType<Page['locator']>) => panel.locator('[data-card="highlight"]');

test.describe('@W38-H05 wyróżniki na stronie startowej', () => {
  for (const [query, option, teryt, level, heading] of [
    ['Wieliczka', /^Wieliczka/, '1219053', 'gmi', 'Co wyróżnia gminę Wieliczka'],
    ['tatrzański', /tatrzański/i, '1217', 'pow', 'Co wyróżnia powiat tatrzański'],
  ] as const) {
    test(`@PATH ${query}: ≥ 4 karty → „Zobacz na mapie” otwiera /mapa z ?i=, ?y= i zaznaczonym miejscem w 1 kliknięciu`, async ({ page }) => {
      // Nagrany plik wyróżników: w nowych danych wśród 4 widocznych kart bywają same zmienne biblioteki.
      await page.route('**/data/highlights/12.json', (r) => r.fulfill({ json: shard12 }));
      const { section } = await setup(page, 390);
      await choose(page, section, query, option);
      const panel = section.locator(`[data-slot="place-facts"][data-teryt="${teryt}"]`);
      await expect(panel.getByText(heading, { exact: true })).toBeVisible({ timeout: 20_000 });
      expect(await cards(panel).count()).toBeGreaterThanOrEqual(4);
      await expect(panel.locator('[data-card="highlight"]:visible')).toHaveCount(4);
      await expect(panel.locator('[data-highlight="korekta"]')).toHaveCount(1);
      // Karta wskaźnika głównego (wartości z public/data); zmienne biblioteki b… mapa pobiera z gałęzi danych – nie w teście.
      const card = panel.locator('[data-card="highlight"]:visible:not([data-indicator^="b"])').first();
      const id = (await card.getAttribute('data-indicator'))!;
      const link = card.getByRole('link', { name: 'Zobacz na mapie' });
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/mapa\\?i=${id}&y=\\d{4}&u=${teryt}&l=${level}`));
      await ready(page);
      expect(await page.evaluate(() => (window as any).__atlas.selected)).toBe(teryt);
      await page.waitForFunction((i) => (window as any).__atlas?.choropleth?.indicatorId === i, id, { timeout: 20_000 });
    });
  }

  test('stan B pobiera najwyżej dwa pliki danych (facts/<WW>.json, highlights/<WW>.json)', async ({ page }) => {
    const { section, data } = await setup(page, 390, '1219053');
    const panel = section.locator('[data-slot="place-facts"]');
    await expect(cards(panel).first()).toBeVisible({ timeout: 20_000 });
    await page.waitForTimeout(500);
    expect([...new Set(data)].sort()).toEqual(['/data/facts/12.json', '/data/highlights/12.json']);
    expect(data.filter((d) => d.startsWith('/data/highlights/'))).toHaveLength(1);
  });

  test('województwo z zapamiętanego miejsca: panel z kartami i „Pokaż wszystkie”', async ({ page }) => {
    const { section } = await setup(page, 390, '12');
    const panel = section.locator('[data-slot="place-facts"][data-teryt="12"]');
    await expect(panel.getByText('Co wyróżnia województwo małopolskie', { exact: true })).toBeVisible({ timeout: 20_000 });
    const more = panel.getByRole('button', { name: /^Pokaż wszystkie \(\d+\)$/ });
    await more.click();
    expect(await panel.locator('[data-card="highlight"]:visible').count()).toBeGreaterThan(4);
  });

  test('na 390 px brak poziomego przewijania, napisy w polach, pola dotykowe ≥ 44 px', async ({ page }) => {
    const { section } = await setup(page, 390, '1217');
    const panel = section.locator('[data-slot="place-facts"]');
    await expect(cards(panel).first()).toBeVisible({ timeout: 20_000 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    for (const b of [...(await panel.getByRole('link', { name: /^(Zobacz na mapie|Pełne zestawienie|Pełne porównanie)$/ }).all()), panel.getByRole('button', { name: 'Zmień miejsce' })]) {
      if (!(await b.isVisible())) continue;
      expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    const outside = await panel.evaluate((el) =>
      [...el.querySelectorAll('[data-card="highlight"]')].flatMap((card) => {
        const box = card.getBoundingClientRect();
        return [...card.querySelectorAll('p, span, a')]
          .filter((n) => {
            const r = n.getBoundingClientRect();
            return r.width > 0 && (r.left < box.left - 0.5 || r.right > box.right + 0.5 || n.scrollWidth > n.clientWidth + 1);
          })
          .map((n) => n.textContent);
      }),
    );
    expect(outside).toEqual([]);
  });

  test('przy prefers-reduced-motion brak animacji w panelu', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const { section } = await setup(page, 390, '1219053');
    const panel = section.locator('[data-slot="place-facts"]');
    await expect(cards(panel).first()).toBeVisible({ timeout: 20_000 });
    const animated = await panel.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => getComputedStyle(n).animationName !== 'none').length);
    expect(animated).toBe(0);
  });

  test('bez pliku wyróżników (stary deploy) zostaje dotychczasowy panel z kartami ról', async ({ page }) => {
    await page.route('**/data/highlights/*.json', (route) => route.fulfill({ status: 404, body: '' }));
    const { section } = await setup(page, 390, '1219053');
    const panel = section.locator('[data-slot="place-facts"]');
    await expect(panel.locator('[data-slot="role-card"][data-role]').first()).toBeVisible({ timeout: 20_000 });
    await expect(cards(panel)).toHaveCount(0);
    await expect(panel.locator('[data-highlight="korekta"]')).toHaveCount(1);
  });
});
