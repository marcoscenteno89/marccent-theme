// The popover component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("popover");

// No APG pattern is a popover itself; the nearest is the Disclosure pattern. Enter opens it, Escape closes it.
test('[test] apg disclosure: Enter opens the popover, Escape closes it', async ({ page }) => {
  await page.goto('/#popover');
  const section = page.locator('section[id="popover"]').first();
  const trigger = section.locator('button[popovertarget]').first();
  // The popover of this section. Hub's instruction (#225): find it by its section, not by id, because the cases page repeats
  // ids across sections. Note: popovertarget opens the first element with the id, which can be another section's popover.
  const popover = section.locator('[popover]').first();
  const open = () => popover.evaluate((el) => el.matches(':popover-open'));
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect.poll(open).toBe(true);
  await page.keyboard.press('Escape');
  await expect.poll(open).toBe(false);
});
