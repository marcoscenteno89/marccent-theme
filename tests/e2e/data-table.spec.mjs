// The dataTable component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("dataTable");

// Focus ring (base.css's shared ring): the Filter accounts input is a class "input" field, not input-plain, so a keyboard
// finds it with the shared ring. Desktop only. Passing: the input is focused by the keyboard, it is focus-visible, its
// box-shadow is not none, and the page logs no console error or uncaught page error. Saves
// test-results/shots/data-table-filter-focus.png.
test('focus: the Filter accounts input shows the shared focus ring', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'one width is enough for the focus ring check');
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#dataTable');
  const input = page.locator('section[id="dataTable"] input[aria-label="Filter accounts"]').first();
  await expect(input).toBeVisible();
  await expect(input).toHaveClass(/(^|\s)input(\s|$)/);
  await expect(input).not.toHaveClass(/input-plain/);
  await input.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  const ring = await input.evaluate((el) => ({ focusVisible: el.matches(':focus-visible'), shadow: getComputedStyle(el).boxShadow }));
  expect(ring.focusVisible, 'Filter accounts input is focus-visible').toBe(true);
  expect(ring.shadow, 'Filter accounts input box-shadow (the shared ring)').not.toBe('none');
  await input.locator('xpath=..').screenshot({ path: 'test-results/shots/data-table-filter-focus.png' });
  expect(problems, problems.join('\n')).toEqual([]);
});
