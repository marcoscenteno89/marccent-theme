// The tooltip component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tooltip");

// APG Tooltip pattern: focusing the trigger shows the tooltip, Escape dismisses it.
test('[test] apg tooltip: focus shows the tooltip, Escape hides it', async ({ page }) => {
  await page.goto('/#tooltip');
  const section = page.locator('section[id="tooltip"]').first();
  const trigger = section.locator('button[aria-describedby]').first();
  const tip = section.locator('[role="tooltip"]').first();
  const shown = () => tip.evaluate((el) => el.matches(':popover-open'));
  await trigger.focus();
  await expect.poll(shown).toBe(true);
  await page.keyboard.press('Escape');
  await expect.poll(shown).toBe(false);
});
