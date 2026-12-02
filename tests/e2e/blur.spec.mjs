// The blur component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("blur");

// stdDeviation is 5 + the parent's width / 75 (components/ui/blur.js), measured after layout, so it matches on load
// (the three widths are the three Playwright projects) and again after the window is resized (#294).
test('blur: stdDeviation matches the parent width after load and after a resize', async ({ page }) => {
  await page.goto('/#blur');
  const svg = page.locator('svg[data-component="blur"]').first();
  const matches = () => svg.evaluate((el) => {
    const want = String(parseInt(5 + el.parentNode.offsetWidth / 75));
    return el.querySelector('feGaussianBlur').getAttribute('stdDeviation') === want;
  });
  await expect.poll(matches).toBe(true);

  const { width } = page.viewportSize();
  await page.setViewportSize({ width: width > 500 ? 400 : 1000, height: 900 });
  await expect.poll(matches).toBe(true);
});
