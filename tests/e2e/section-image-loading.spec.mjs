// Section's cover image and Compare's two images on the cases page: width and height from the stored size, and loading.
// The hero (Section's case "a least height", the first large image) loads eagerly with high fetch priority; Compare's
// images load lazily (markup/cases.json, the section and compare cases; issue #245).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

test.setTimeout(180_000);

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`section and compare image loading, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test('the hero loads eagerly with its size; compare images are lazy with their sizes', async ({ page }, testInfo) => {
      mkdirSync(SHOTS, { recursive: true });
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // Google's script for the placeholder key is answered by a test double, as in check-component.mjs.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );
      await page.goto('/#section');
      await page.evaluate(() => document.fonts.ready);

      const heroImage = page.locator('img.cover-img[alt="A field at dawn"]');
      await expect(heroImage).toHaveCount(1);
      await expect(heroImage).toHaveAttribute('loading', 'eager');
      await expect(heroImage).toHaveAttribute('fetchpriority', 'high');
      await expect(heroImage).toHaveAttribute('width', '1600');
      await expect(heroImage).toHaveAttribute('height', '900');
      await heroImage.scrollIntoViewIfNeeded();
      await page.locator('header.section-least').screenshot({ path: join(SHOTS, `section-hero-${scheme}-${width}.png`) });

      const compare = page.locator('[data-component="compare"]');
      await expect(compare).toHaveCount(1);
      for (const side of [ 'compare-after', 'compare-before' ]) {
        const image = compare.locator(`.${side} img`);
        await expect(image).toHaveAttribute('loading', 'lazy');
        await expect(image).toHaveAttribute('width', '1200');
        await expect(image).toHaveAttribute('height', '800');
      }
      await compare.screenshot({ path: join(SHOTS, `section-compare-${scheme}-${width}.png`) });

      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
}
