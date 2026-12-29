// The palette swatches setup (core/palette-swatches.js) on the cases page: a click on a square uses that palette, and
// the square in use is the pressed one.
import { test, expect } from '@playwright/test';

test.setTimeout(90000);

test('[test] a click on a square uses that palette', async ({ page }) => {
  await page.goto('/#paletteSwatches');
  const plain = page.locator('section[id="paletteSwatches"] > article').first().locator('[data-component="palette-swatches"]');
  const squares = plain.locator('[data-palette]');
  await expect(squares.first()).toBeVisible({ timeout: 10000 });
  const count = await squares.count();
  expect(count).toBeGreaterThan(1);

  // The square that is not in use is the one clicked; it becomes the pressed one.
  const target = squares.nth(1);
  const id = await target.getAttribute('data-palette');
  await target.dispatchEvent('click', undefined, { timeout: 10000 });
  await expect(plain.locator(`[data-palette="${id}"]`)).toHaveAttribute('aria-pressed', 'true', { timeout: 10000 });
  await expect(plain.locator('[data-palette][aria-pressed="true"]')).toHaveCount(1, { timeout: 10000 });
});
