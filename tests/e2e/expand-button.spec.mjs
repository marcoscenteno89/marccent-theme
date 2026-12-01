// The expandButton component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("expandButton");

// The narrow swap (core/expand.js, task 024): below 40rem the Expand button is a toggle with its panel; wide, the row group.
test('expand button: at 375 px the toggle is there and the wide group is not', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(section.locator('[data-component="toggle-button"]').first()).toBeVisible();
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(0);
});

test('expand button: at 1280 px the wide group is there and the toggle is not', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(1);
  await expect(section.locator('[data-component="toggle-button"]')).toHaveCount(0);
});
