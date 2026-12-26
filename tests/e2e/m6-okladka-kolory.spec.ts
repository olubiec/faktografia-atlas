import { test, expect } from '@playwright/test';

// M6: okładka nie przenosi przygaszenia z animacji tła, więc przy odsłonięciu mapy nie ma skoku jasności.
for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  test.describe(`@M6 okładka bez przygaszenia ${size.width}px`, () => {
    test.use({ viewport: size });

    test('wszystkie województwa na okładce dochodzą do pełnej jasności', async ({ page }) => {
      await page.goto('/?e2e');
      await expect(page.getByRole('img', { name: /Mapa Polski/ }).locator('path')).toHaveCount(16);
      // Tło ma w tle przygaszone komórki (animacja); okładka je wygasza, zanim odsłoni mapę.
      // Jasność czytamy w pierwszej klatce odsłaniania, bez limitu czasu: rysowanie mapy bez karty graficznej
      // potrafi zatrzymać stronę na kilka sekund, a liczy się tylko to, co widać przy odsłonięciu.
      const atReveal = await page.evaluateHandle(() => {
        const cells = new Promise<string[]>((resolve) => {
          const observer = new MutationObserver(() => {
            const cover = document.querySelector<HTMLElement>('[data-slot="map-cover"]');
            if (cover?.style.opacity !== '0') return;
            observer.disconnect();
            const paths = Array.from(cover.querySelectorAll('svg path'));
            requestAnimationFrame(() => resolve(paths.map((el) => getComputedStyle(el).opacity)));
          });
          observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        });
        return { cells };
      });
      await page.getByRole('link', { name: 'Otwórz mapę' }).click();
      expect(await atReveal.evaluate((reveal) => reveal.cells)).toEqual(Array<string>(16).fill('1'));
    });
  });
}
