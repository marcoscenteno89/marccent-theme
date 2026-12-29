// The icon component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("icon");

// The cases page renders the classes the Icon sets: the solid star and the brand github with fs-lg.
test('[test] icon cases: the solid and brand cases render their classes', async ({ page }) => {
  const problems = [];
  page.on('console', (msg) => { if (msg.type() === 'error') problems.push(`console: ${msg.text()}`); });
  page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
  await page.goto('/#icon');
  const icons = page.locator('section[id="icon"] [data-component="icon"]');
  await expect(icons.nth(0)).toHaveClass('fa-solid fa-star');
  await expect(icons.nth(0)).toHaveAttribute('aria-hidden', 'true');
  await expect(icons.nth(1)).toHaveClass('fa-brands fa-github fs-lg');
  await expect(icons.nth(1)).toHaveAttribute('aria-hidden', 'true');
  await page.locator('section[id="icon"]').screenshot({ path: 'test-results/shots/icon-cases.png' });
  expect(problems).toEqual([]);
});
