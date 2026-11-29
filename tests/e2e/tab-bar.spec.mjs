// The tabBar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tabBar");

// APG Tabs pattern: Left and Right arrows move between tabs and wrap at the ends. Home and End are optional in APG, not tested.
test('apg tabs: arrow keys move between tabs and wrap at the ends', async ({ page }) => {
  await page.goto('/#tabBar');
  const tabs = page.locator('section[id="tabBar"] [data-component="tab-bar"]').first().getByRole('tab');
  await tabs.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(2)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.nth(2)).toBeFocused();
});
