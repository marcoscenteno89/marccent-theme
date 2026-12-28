// The toggleButton component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("toggleButton");

// APG Disclosure pattern: Enter toggles aria-expanded; Escape collapses an open one.
test('[test] apg disclosure: Enter toggles aria-expanded, Escape collapses', async ({ page }) => {
  await page.goto('/#toggleButton');
  const button = page.locator('section[id="toggleButton"] [data-component="toggle-button"]').first();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});
