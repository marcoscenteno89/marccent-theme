// The theme toggles setup (core/theme-toggles.js) on the cases page: a press on the mode and rainbow toggles changes
// their pressed state, and reset puts the site back to its defaults.
import { test, expect } from '@playwright/test';

test.setTimeout(90000);

test('[test] mode and rainbow toggles change their state, and reset puts it back', async ({ page }) => {
  await page.goto('/#toggles');
  const article = page.locator('section[id="toggles"] > article').first();
  const mode = article.locator('[data-component="mode-toggle"] [data-component="toggle-button"]');
  const rainbow = article.locator('[data-component="rainbow-toggle"] [data-component="toggle-button"]');
  const reset = article.locator('[data-component="theme-reset"] [data-name="theme-reset"]');
  await expect(mode).toBeVisible({ timeout: 10000 });
  const before = await mode.getAttribute('aria-pressed');
  const rainbowBefore = await rainbow.getAttribute('aria-pressed');

  await mode.dispatchEvent('click', undefined, { timeout: 10000 });
  await expect(mode).not.toHaveAttribute('aria-pressed', before, { timeout: 10000 });

  await rainbow.dispatchEvent('click', undefined, { timeout: 10000 });
  await expect(rainbow).not.toHaveAttribute('aria-pressed', rainbowBefore, { timeout: 10000 });

  await reset.dispatchEvent('click', undefined, { timeout: 10000 });
  await expect(mode).toHaveAttribute('aria-pressed', before, { timeout: 10000 });
  await expect(rainbow).toHaveAttribute('aria-pressed', rainbowBefore, { timeout: 10000 });
});
