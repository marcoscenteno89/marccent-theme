// The loading component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
// Plus: each kind renders its own class, and an unknown kind falls back to the spinner (scripts/markup-renderers/layout.mjs).
import { test, expect } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent, slug } from "./support/check-component.mjs";

checkComponent("loading");

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8')).loading;
const SHOTS = join(ROOT, 'test-results/shots');

// The class each case must render: a spinner, or .loader-<kind>.
const expected = (kind) => (['ring', 'dots', 'bars', 'pulse', 'orbit', 'bar', 'flip'].includes(kind)
  ? `loader-${kind}`
  : 'spinner');

test.describe('loading: each kind renders its class', () => {
  test.use({ colorScheme: 'light', deviceScaleFactor: 2 });

  cases.forEach((item, index) => {
    test(`loading kind "${item.fields.kind}" renders ${expected(item.fields.kind)}: ${item.case}`, async ({ page }, testInfo) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      mkdirSync(SHOTS, { recursive: true });

      await page.goto('/#loading');
      await page.evaluate(() => document.fonts.ready);
      const article = page.locator('section[id="loading"] > article').nth(index);
      await expect(article).toBeVisible();

      const loader = article.locator('[data-component="loading"]');
      await expect(loader).toHaveAttribute('role', 'status');
      await expect(loader).toHaveAttribute('aria-label', 'Loading');
      const cls = expected(item.fields.kind);
      if (cls === 'spinner') {
        await expect(loader).toHaveClass(/\bsquare\b/);
        await expect(loader).toHaveClass(/\bcircle\b/);
        await expect(loader).toHaveClass(/\bspinner\b/);
      } else {
        await expect(loader).toHaveClass(new RegExp(`\\b${cls}\\b`));
      }

      expect(errors, errors.join('\n')).toEqual([]);
      await article.screenshot({ path: join(SHOTS, `loading-kind-${slug(item.fields.kind)}-${testInfo.project.name}.png`) });
    });
  });
});
