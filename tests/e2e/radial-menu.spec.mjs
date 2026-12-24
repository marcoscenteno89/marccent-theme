// The radialMenu component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("radialMenu");

// APG Menu Button pattern: Enter or Space on the button opens the menu; Escape closes it and returns focus to the button.
test('apg menu-button: Enter and Space open the menu, Escape closes it and returns focus to the button', async ({ page }) => {
  await page.goto('/#radialMenu');
  const ring = page.locator('section[id="radialMenu"] [data-component="radial-menu"]').first();
  const toggle = ring.locator(':scope > [data-name="toggle"]');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});
