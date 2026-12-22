import { expect, type Locator, type Page } from '@playwright/test';
import catalog from '../../fixtures/catalog/search-queries.json' with { type: 'json' };

// Menu wyboru danych od W24-C01: przycisk „Wybierz dane” (pod nim nazwa wskaźnika) otwiera okno na cały ekran.
// Komputer: przycisk w panelu po lewej. Telefon: dolny pasek → arkusz „Panel wskaźnika” → ten sam przycisk.

/** Przycisk otwierający menu danych (nie przycisk „Co to znaczy”). */
export const menuTrigger = (scope: Page | Locator) => scope.getByRole('button', { name: /^Wybierz dane/ });
/** Okno menu danych. */
export const menuWindow = (page: Page) => page.getByRole('dialog', { name: 'Wybierz dane' });
export const indicatorBar = (page: Page) => page.locator('[data-slot="mobile-indicator-bar"]');
export const indicatorSheet = (page: Page) => page.getByRole('dialog', { name: 'Panel wskaźnika' });

/** Telefon: dolny pasek → arkusz → „Wybierz dane”. Zwraca otwarte okno menu. */
export async function openMobileMenu(page: Page): Promise<Locator> {
  await indicatorBar(page).getByRole('button').first().click();
  await expect(indicatorSheet(page)).toBeVisible();
  await menuTrigger(indicatorSheet(page)).click();
  await expect(menuWindow(page)).toBeVisible();
  return menuWindow(page);
}

/** Nagrana próbka spisu + `extra` sztucznych wskaźników w dziale „Leśnictwo” (ostatnim), grupa „Lasy”: długie listy bez sieci. */
export function libraryFile(extra = 0) {
  const more = Array.from({ length: extra }, (_, k) => ({
    id: String(500000 + k), n: `Wymiar ${k + 101}`, u: 'szt.', c: 'LEŚNICTWO > LASY > Lasy', lv: ['pow', 'gmi'], y: [2023, 2024],
  }));
  return { ...catalog.available, variables: [...catalog.available.variables, ...more] };
}

export async function routeLibrary(page: Page, extra = 0) {
  await page.route('**/available.json', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(libraryFile(extra)) }),
  );
  await page.route('**/index.json', (route) => route.fulfill({ status: 404, body: '' }));
}

/** Liczba przycisków i pól w `root` mniejszych niż 44 px (niewidoczne pomijamy). */
export const tooSmallTargets = (root: Locator) =>
  root.evaluate(
    (el) =>
      [...el.querySelectorAll('button, input')]
        .map((n) => n.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 43.5)).length,
  );
