// Focus ring on the class "input" fields that a keyboard reaches: the Search input of expandButton (its wide row) and the
// Filter accounts input of dataTable. Each shows the shared ring (base.css :where(...):focus-visible) as an outer box-shadow.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');

const FIELDS = [
  // The wide row opens on hover (class hover-expand), so its group is hovered first: the input is shown only then. The
  // row is swapped for its toggle at narrow widths (core/expand.js), so this case runs at desktop width only. The page
  // must settle before the hover: the lazy setup can replace the row a hover landed on early.
  { name: 'expand-button Search input', desktopOnly: true, url: '/#expandButton', reveal: async (page) => {
    const group = page.locator('section[id="expandButton"] [data-component="expand-button"][role="group"][aria-label="Search"]');
    const input = group.locator('input.input').first();
    await page.waitForLoadState('networkidle'); // the lazy setup has swapped the row by now (core/components.js)
    await group.hover();
    await expect(input).toBeVisible();
  }, locate: (page) => page.locator('section[id="expandButton"] [data-component="expand-button"][role="group"][aria-label="Search"] input.input') },
  { name: 'data-table Filter accounts input', url: '/#dataTable', locate: (page) => page.getByRole('searchbox', { name: 'Filter accounts' }) },
];

for (const field of FIELDS) {
  test(`${field.name}: focused by keyboard, it shows the outer focus ring`, async ({ page }, testInfo) => {
    test.skip(field.desktopOnly && testInfo.project.name !== 'desktop', 'this row is a toggle below desktop width');
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(field.url);
    if (field.reveal) await field.reveal(page);
    const input = field.locate(page).first();
    await expect(input).toBeVisible();
    await input.focus();
    await expect(input).toBeFocused();
    expect(await input.evaluate((element) => element.matches(':focus-visible')), `${field.name}: :focus-visible`).toBe(true);
    const shadow = await input.evaluate((element) => getComputedStyle(element).boxShadow);
    expect(shadow, `${field.name}: box-shadow`).not.toBe('none');
    expect(shadow, `${field.name}: ring is an outer 0 0 0 spread`).toMatch(/0px 0px 0px/);
    expect(shadow, `${field.name}: ring is outer, not inset`).not.toMatch(/inset/);
    expect(shadow, `${field.name}: 2 px gap, then a 4 px ring (focus-shadow)`).toMatch(/0px 0px 0px 2px[^,]*, .*0px 0px 0px 4px/);
    mkdirSync(SHOTS, { recursive: true });
    await input.screenshot({ path: join(SHOTS, `input-focus-${field.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`) });
    expect(errors, errors.join('\n')).toEqual([]);
  });
}
