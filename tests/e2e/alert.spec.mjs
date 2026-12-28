// The alert component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("alert");

// Static markup: a success tone is a status box with its tone's fill; a danger one is an alert box (screen readers
// interrupt for it). The ticket variant adds its class. (Task 142: no plain-JS twin; the tag is "static markup" in docs/BEHAVIOR-TAG.md.)
test('[test] alert: tone sets the fill and the role; the ticket variant adds its class', async ({ page }) => {
  await page.goto('/#alert');
  const boxes = page.locator('section[id="alert"] [data-component="alert"]');
  await expect(boxes.nth(0)).toHaveAttribute('role', 'status');
  await expect(boxes.nth(0)).toHaveClass(/bg-success/);
  await expect(boxes.nth(1)).toHaveAttribute('role', 'alert');
  await expect(boxes.nth(1)).toHaveClass(/bg-danger/);
  await expect(boxes.nth(1)).toHaveClass(/variant-ticket/);
});
