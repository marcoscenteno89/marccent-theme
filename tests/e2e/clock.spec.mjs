// The clock component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine.
test.setTimeout(120000);
checkComponent("clock");

// The flip face's six digits each blur with their own filter (the url is the custom property --clock-digit-filter, set
// per digit by scripts/markup-renderers/data.mjs). Passing: six digits, each computed filter names its own svg filter.
test('[test] clock flip: each digit uses its own blur filter', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#clock');
  const flip = page.locator('section[id="clock"] [data-face="flip"]').first();
  const digits = flip.locator('.clock-flip-digit');
  await expect(digits).toHaveCount(6);
  const filters = await digits.evaluateAll((els) => els.map((el) => getComputedStyle(el).filter));
  filters.forEach((filter) => expect(filter).toMatch(/#blurid-\d+/));
  expect(new Set(filters).size, filters.join('\n')).toBe(6);
  await flip.screenshot({ path: `test-results/shots/clock-flip-digits-${testInfo.project.name}.png` });

  expect(errors, errors.join('\n')).toEqual([]);
});
