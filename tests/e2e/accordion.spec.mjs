// The accordion component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("accordion");

// APG Accordion pattern: Enter and Space on a header toggle its panel; with one open at a time, opening one closes the other.
test('[test] apg accordion: Enter and Space toggle a header, and only one panel is open', async ({ page }) => {
  await page.goto('/#accordion');
  const items = page.locator('section[id="accordion"] [data-component="accordion"]').first().locator(':scope > details');
  const headers = items.locator(':scope > summary');
  await expect(items.nth(0)).toHaveJSProperty('open', true);
  await headers.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(items.nth(1)).toHaveJSProperty('open', true);
  await expect(items.nth(0)).toHaveJSProperty('open', false);
  await headers.nth(0).focus();
  await page.keyboard.press('Space');
  await expect(items.nth(0)).toHaveJSProperty('open', true);
  await expect(items.nth(1)).toHaveJSProperty('open', false);
});
