// The icon component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";
import { iconClasses } from '../../core/icon.js';

checkComponent("icon");

// Each family the Icon component supports (components/ui/icon.js, and the plain-JS twin core/icon.js) renders its class.
const FAMILIES = [
  [ 'solid by default', { name: 'star' }, 'fa-solid fa-star' ],
  [ 'brands', { name: 'github', family: 'fa-brands' }, 'fa-brands fa-github' ],
  [ 'regular', { name: 'star', family: 'fa-regular' }, 'fa-regular fa-star' ],
  [ 'extra classes', { name: 'star', className: 'fs-lg' }, 'fa-solid fa-star fs-lg' ],
  [ 'family false, full classes from data', { family: false, className: 'fa-brands fa-linkedin' }, 'fa-brands fa-linkedin' ],
  // As components/ui/icon.js: no special case, so the prefix is added again. Full classes go through className and family false.
  [ 'a name starting with fa- is prefixed again, as React does', { name: 'fa-brands fa-github' }, 'fa-solid fa-fa-brands fa-github' ],
];

for (const [ label, options, expected ] of FAMILIES) {
  test(`icon ${label}: renders "${expected}"`, () => {
    expect(iconClasses(options.name, options)).toBe(expected);
  });
}

// The cases page renders the same classes as the plain-JS twin: the solid star and the brand github with fs-lg.
test('icon cases: the solid and brand cases render their classes', async ({ page }) => {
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
