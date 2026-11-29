// The popover component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("popover");

// No APG pattern is a popover itself; the nearest is the Disclosure pattern. Enter opens it, Escape closes it.
test('apg disclosure: Enter opens the popover, Escape closes it', async ({ page }) => {
  await page.goto('/#popover');
  const section = page.locator('section[id="popover"]').first();
  const trigger = section.locator('button[popovertarget]').first();
  // The popover the trigger controls: popovertarget names it by id, and the browser opens the first element with that id.
  // The cases page repeats ids across sections, so that is not always this section's own [popover] (see the PR body).
  const popover = page.locator(`[id="${await trigger.getAttribute('popovertarget')}"]`).first();
  const open = () => popover.evaluate((el) => el.matches(':popover-open'));
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect.poll(open).toBe(true);
  await page.keyboard.press('Escape');
  await expect.poll(open).toBe(false);
});
