// The expandButton component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("expandButton");

// The narrow swap (core/expand.js, task 024): below 40rem the Expand button is a toggle with its panel; wide, the row group.
test('expand button: at 375 px the toggle is there and the wide group is not', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(section.locator('[data-component="toggle-button"]').first()).toBeVisible();
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(0);
});

test('expand button: at 1280 px the wide group is there and the toggle is not', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(1);
  await expect(section.locator('[data-component="toggle-button"]')).toHaveCount(0);
});

// Narrow then widen: the wide row comes back, timed in the page, within 500 ms, when the screen widens.
test('expand button: widening the screen from 375 to 1280 px brings the wide row back within 500 ms', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(section.locator('[data-component="toggle-button"]').first()).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  const ms = await page.evaluate(() => new Promise((done) => {
    const section = document.querySelector('section[id="expandButton"]');
    const t0 = performance.now();
    const tick = () => {
      if (section.querySelector('[data-component="expand-button"][role="group"]')) return done(performance.now() - t0);
      if (performance.now() - t0 > 2000) return done(-1);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
  expect(ms, 'the wide row came back in the page').toBeGreaterThanOrEqual(0);
  expect(ms, 'within 500 ms').toBeLessThan(500);
  await expect(section.locator('[data-component="toggle-button"]')).toHaveCount(0);
});

// Shrunk then restored: the toggle shows when the row has no room; restored, the wide row comes back, timed in the page,
// within 500 ms. The timing starts at the restore and ends at the first animation frame where the wide group is in the DOM.
test('expand button: a row shrunk to 120 px shows the toggle, and restored it brings the wide row back within 500 ms', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  // The row is whichever element holds the Expand button now (the wide group, or the toggle after a swap).
  const row = () => section.locator('[data-component="expand-button"], [data-component="toggle-button"]').first().locator('xpath=..');
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(1);
  await row().evaluate((r) => { r.style.width = '120px'; });
  await expect(section.locator('[data-component="toggle-button"]').first()).toBeVisible();
  const ms = await page.evaluate(() => new Promise((done) => {
    const section = document.querySelector('section[id="expandButton"]');
    const row = section.querySelector('[data-component="toggle-button"]').parentElement;
    row.style.width = '';
    const t0 = performance.now();
    const tick = () => {
      if (section.querySelector('[data-component="expand-button"][role="group"]')) return done(performance.now() - t0);
      if (performance.now() - t0 > 2000) return done(-1);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
  expect(ms, 'the wide row came back in the page').toBeGreaterThanOrEqual(0);
  expect(ms, 'within 500 ms').toBeLessThan(500);
  await expect(section.locator('[data-component="toggle-button"]')).toHaveCount(0);
});
