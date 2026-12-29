// The expandButton component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("expandButton");

// The cases on the page, by their aria-label (markup/cases.json):
//   "Search"         the original case: fits beside its icon, so it is wide when there is room;
//   "About"          a short text: fits beside its icon, so it is wide when there is room;
//   "About this site" a long text: too long for any wide row, so it is the toggle with its panel at 768 px and up.
const WIDE_CASES = [ 'Search', 'About' ];
const LONG_CASE = 'About this site';

// The wide row of one case (role="group"), and the toggle of one case (data-component="toggle-button").
const wideOf = (section, label) => section.locator(`[data-component="expand-button"][role="group"][aria-label="${label}"]`);
const toggleOf = (section, label) => section.locator(`[data-component="toggle-button"][aria-label="${label}"]`);

// Narrow screen (below 40rem, 640 px): every case is the toggle with its panel; no wide row shows.
test('[test] expand button: at 375 px every case is the toggle with its panel, and no wide row shows', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  for (const label of [ ...WIDE_CASES, LONG_CASE ]) {
    const toggle = toggleOf(section, label);
    await expect(toggle, `${label}: toggle`).toBeVisible();
    await expect(toggle, `${label}: toggle opens its panel`).toHaveAttribute('popovertarget', /.+/);
    await expect(section.locator(`[data-component="toggle-panel"][aria-label="${label}"]`), `${label}: panel`).toHaveCount(1);
  }
  await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(0);
});

// Wide screen, 768 px and 1280 px: the short cases stay wide rows; the long case is the toggle with its panel.
for (const width of [ 768, 1280 ]) {
  test(`[test] expand button: at ${width} px the short cases are wide rows and the long case is the toggle with its panel`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/#expandButton');
    const section = page.locator('section[id="expandButton"]').first();
    for (const label of WIDE_CASES) {
      await expect(wideOf(section, label), `${label}: wide row`).toHaveCount(1);
      await expect(toggleOf(section, label), `${label}: no toggle`).toHaveCount(0);
    }
    const toggle = toggleOf(section, LONG_CASE);
    await expect(toggle, 'long case: toggle').toHaveCount(1);
    await expect(toggle, 'long case: toggle opens its panel').toHaveAttribute('popovertarget', /.+/);
    await expect(section.locator(`[data-component="toggle-panel"][aria-label="${LONG_CASE}"]`), 'long case: panel').toHaveCount(1);
    await expect(wideOf(section, LONG_CASE), 'long case: no wide row').toHaveCount(0);
  });
}

// Narrow then widen: the short cases' wide rows come back, timed in the page, within 500 ms, when the screen widens.
test('[test] expand button: widening the screen from 375 to 1280 px brings the wide rows back within 500 ms', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  await expect(toggleOf(section, 'About')).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  const ms = await page.evaluate((labels) => new Promise((done) => {
    const section = document.querySelector('section[id="expandButton"]');
    const inPlace = () => labels.every((label) => section.querySelector(`[data-component="expand-button"][role="group"][aria-label="${label}"]`));
    const t0 = performance.now();
    const tick = () => {
      if (inPlace()) return done(performance.now() - t0);
      if (performance.now() - t0 > 2000) return done(-1);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), WIDE_CASES);
  expect(ms, 'the wide rows came back in the page').toBeGreaterThanOrEqual(0);
  expect(ms, 'within 500 ms').toBeLessThan(500);
  for (const label of WIDE_CASES) await expect(toggleOf(section, label), `${label}: no toggle`).toHaveCount(0);
  await expect(toggleOf(section, LONG_CASE), 'long case stays the toggle').toHaveCount(1);
});

// Shrunk then restored: the short case's toggle shows when its row has no room; restored, its wide row comes back, timed
// in the page, within 500 ms. The timing starts at the restore and ends at the first animation frame where the wide group is in the DOM.
test('[test] expand button: a row shrunk to 120 px shows the toggle, and restored it brings the wide row back within 500 ms', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  const label = 'About';
  // The row is the parent of this case's Expand button (the wide group, or the toggle after a swap).
  await expect(wideOf(section, label)).toHaveCount(1);
  await wideOf(section, label).evaluate((wide) => { wide.parentElement.style.width = '120px'; });
  await expect(toggleOf(section, label)).toBeVisible();
  await expect(toggleOf(section, label)).toHaveCount(1);
  const ms = await page.evaluate((text) => new Promise((done) => {
    const section = document.querySelector('section[id="expandButton"]');
    const row = section.querySelector(`[data-component="toggle-button"][aria-label="${text}"]`).parentElement;
    row.style.width = '';
    const t0 = performance.now();
    const tick = () => {
      if (section.querySelector(`[data-component="expand-button"][role="group"][aria-label="${text}"]`)) return done(performance.now() - t0);
      if (performance.now() - t0 > 2000) return done(-1);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), label);
  expect(ms, 'the wide row came back in the page').toBeGreaterThanOrEqual(0);
  expect(ms, 'within 500 ms').toBeLessThan(500);
  await expect(toggleOf(section, label)).toHaveCount(0);
  await expect(toggleOf(section, LONG_CASE), 'long case stays the toggle').toHaveCount(1);
});

// Focus ring (base.css's shared ring): the Search input is a class "input" field, not input-plain, so a keyboard finds
// it with the shared ring. Desktop only: the wide row (where the input sits) shows at 1280 px. Passing: the input is
// focused by the keyboard, it is focus-visible, its box-shadow is not none, and the page logs no console error or
// uncaught page error. Saves test-results/shots/expand-button-search-focus.png.
test('[test] focus: the Search input shows the shared focus ring', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'the wide row of the Search case shows at desktop width only');
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#expandButton');
  const section = page.locator('section[id="expandButton"]').first();
  const row = wideOf(section, 'Search');
  const input = row.locator('input');
  await expect(input).toHaveClass(/(^|\s)input(\s|$)/);
  await expect(input).not.toHaveClass(/input-plain/);
  await input.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  const ring = await input.evaluate((el) => ({ focusVisible: el.matches(':focus-visible'), shadow: getComputedStyle(el).boxShadow }));
  expect(ring.focusVisible, 'Search input is focus-visible').toBe(true);
  expect(ring.shadow, 'Search input box-shadow (the shared ring)').not.toBe('none');
  await row.screenshot({ path: 'test-results/shots/expand-button-search-focus.png' });
  expect(problems, problems.join('\n')).toEqual([]);
});
