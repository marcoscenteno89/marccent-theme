// The compare component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent } from "./support/check-component.mjs";

// Each check loads the whole cases page (every component, fonts and the map stub) and runs axe on one case, which takes
// about a minute here; the default 30 s test timeout fails it before its assertions run. The timeout only covers this
// file; the assertions themselves are unchanged.
test.setTimeout(180_000);

checkComponent("compare");

// The range input moves the divide: --pos on the component's root follows it (core/compare.js, registered in
// core/components.js). Checked at each width (the Playwright projects) in light and dark.
const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`compare divide moves, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test('[test] the range input sets --pos on the root', async ({ page }, testInfo) => {
      mkdirSync(SHOTS, { recursive: true });
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

      await page.goto('/#compare');
      await page.evaluate(() => document.fonts.ready);
      const root = page.locator('section[id="compare"] [data-component="compare"]').first();
      const range = root.locator('.compare-range');
      await expect(range).toBeVisible();

      const pos = () => root.evaluate((el) => el.style.getPropertyValue('--pos'));

      // The case starts at 50 (markup/cases.json, "start").
      // The component's code loads on demand (defineLazy), so the first value can come a few seconds after the page.
      await expect.poll(pos, { timeout: 30_000 }).toBe('50%');

      await range.fill('80');
      await expect.poll(pos, { timeout: 30_000, message: `--pos after range 80 at ${width}, ${scheme}` }).toBe('80%');

      await range.fill('20');
      await expect.poll(pos, { timeout: 30_000, message: `--pos after range 20 at ${width}, ${scheme}` }).toBe('20%');

      await root.screenshot({ path: join(SHOTS, `compare-divide-${width}-${scheme}.png`) });
      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
}
