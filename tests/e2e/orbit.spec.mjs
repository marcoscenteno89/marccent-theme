// The orbit component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("orbit");

// Vanilla Orbit (core/orbit.js, task 012): a click on an item marks it picked and shows its title and text in the hub.
test('orbit: a click on an item marks it picked and shows its title and text in the hub', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]').first();
  const items = orbit.locator('[data-component="orbit-item"] button');
  await items.nth(1).click();
  await expect(items.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(items.nth(0)).toHaveAttribute('aria-pressed', 'false');
  await expect(orbit.locator('[aria-live] strong')).toHaveText('Build');
  await expect(orbit.locator('[aria-live] p')).toHaveText('Then we make it.');
});
