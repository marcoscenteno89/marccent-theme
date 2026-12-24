// The menu component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("menu");
checkTouchTargets("menu", [ "links and a dropdown", "a mega dropdown: two columns of icon, name and a line" ]);

// APG Disclosure Navigation pattern: Enter on a dropdown's button opens it, and its links take focus.
test('apg disclosure navigation: Enter opens a dropdown, its links take focus', async ({ page }) => {
  await page.goto('/#menu');
  const dropdown = page.locator('section[id="menu"] [data-component="menu"]').first().locator('details[data-component="menu-dropdown"]').first();
  const summary = dropdown.locator(':scope > summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(dropdown).toHaveJSProperty('open', true);
  const firstLink = dropdown.locator('a').first();
  await firstLink.focus();
  await expect(firstLink).toBeFocused();
});
