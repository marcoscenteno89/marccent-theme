/*
 * The whole cases page at the three widths (the Playwright projects: phone 375, tablet 768, desktop 1280) in light and
 * dark colour schemes: zero axe violations (any impact) and zero console errors or uncaught page errors. Each combination
 * saves a full-page screenshot to test-results/shots/. This is the page-level browser check for PR #617's cases page,
 * run against the page `npm run cases` serves (docs/TESTING.md section 2 widths and themes).
 */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`cases page, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test('[test] no axe violations and no console errors', async ({ page }, testInfo) => {
      // The whole page is one scan and one full-page screenshot, so the test gets more than the default 30 seconds.
      test.setTimeout(300_000);
      mkdirSync(SHOTS, { recursive: true });
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // Google's script for the placeholder key is answered by a test double, as in check-component.mjs (the map cases
      // still check the embed fallback). Only that key's script is stubbed.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );

      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('section[id]').first()).toBeVisible();

      const axe = await new AxeBuilder({ page }).analyze();
      const violations = axe.violations.map((violation) => (
        `${violation.id} (${violation.impact}) x${violation.nodes.length}: ${violation.nodes.slice(0, 5).map((node) => node.target.join(' ')).join(', ')}`
      ));
      await page.screenshot({ path: join(SHOTS, `cases-page-${width}-${scheme}.png`), fullPage: true, timeout: 180_000 });

      expect(violations, `axe violations at ${width} ${scheme}:\n${violations.join('\n')}`).toEqual([]);
      expect(errors, `console or page errors at ${width} ${scheme}:\n${errors.join('\n')}`).toEqual([]);
    });
  });
}
