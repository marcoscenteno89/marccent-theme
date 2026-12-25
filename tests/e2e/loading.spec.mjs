// The loading component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("loading");

// Each case renders its own look: the spinner, or a loader of its kind (layout.mjs `loading`). Every case is a
// status region with the label "Loading", so screen readers announce it the same way whatever it looks like.
const expected = [
  { case: 'a spinner', look: 'square circle spinner' },
  { case: 'a ring loader', look: 'loader-ring' },
  { case: 'a dots loader', look: 'loader-dots' },
  { case: 'a bars loader', look: 'loader-bars' },
  { case: 'a pulse loader', look: 'loader-pulse' },
  { case: 'a orbit loader', look: 'loader-orbit' },
  { case: 'a bar loader', look: 'loader-bar' },
  { case: 'a flip loader', look: 'loader-flip' },
];

test.describe('loading cases render their own class', () => {
  expected.forEach(({ case: name, look }, index) => {
    test(name, async ({ page }) => {
      await page.goto('/#loading');
      const loader = page.locator('section[id="loading"] > article').nth(index).locator('[data-component="loading"]');
      await expect(loader).toHaveClass(look);
      await expect(loader).toHaveAttribute('role', 'status');
      await expect(loader).toHaveAttribute('aria-label', 'Loading');
    });
  });
});
