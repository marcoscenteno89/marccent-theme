// Touch targets (rule 16, issue #1323): the controls of six cases on the cases page are at least 44 by 44 CSS px at 375 px
// wide, padding counted. Runs in the phone project only (375 x 812). A console error or an uncaught page error fails the
// test. Each case's screenshot is saved to test-results/shots/.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';

const SHOTS = join(process.cwd(), 'test-results/shots');
const MIN = 44;

// Each case: the section and article (index from 0) on the cases page, and the controls to measure in it.
const CASES = [
  { key: 'button', index: 3, name: 'no icon: a text link', controls: 'a.btn-link' },
  { key: 'cardButton', index: 0, name: 'filled, a link', controls: 'a.btn-link' },
  { key: 'toast', index: 0, name: 'the stack with a Show toast button', controls: 'button:has-text("Show toast")' },
  { key: 'tooltip', index: 0, name: 'on top', controls: 'button:has-text("Hover me")' },
  { key: 'popover', index: 0, name: 'below', controls: 'button:has-text("Filters")' },
  { key: 'animations', index: 0, name: 'three animations, the first picked', controls: '[data-name="play"]' },
];

test.describe('touch targets at 375 px', () => {
  test.beforeAll(() => mkdirSync(SHOTS, { recursive: true }));

  for (const item of CASES) {
    test(`[test] ${item.key}: ${item.name}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'phone', 'the 375 px check runs in the phone project only');
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

      await page.goto(`/#${item.key}`);
      await page.evaluate(() => document.fonts.ready);
      const article = page.locator(`section[id="${item.key}"] > article`).nth(item.index);
      await expect(article).toBeVisible();

      const controls = article.locator(item.controls);
      const count = await controls.count();
      expect(count, `no control matched ${item.controls}`).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const box = await controls.nth(i).boundingBox();
        expect(box, `control ${i} has no box`).not.toBeNull();
        expect(box.width, `control ${i} is ${box.width} px wide`).toBeGreaterThanOrEqual(MIN);
        expect(box.height, `control ${i} is ${box.height} px high`).toBeGreaterThanOrEqual(MIN);
      }

      expect(errors, errors.join('\n')).toEqual([]);
      await article.screenshot({ path: join(SHOTS, `touch-target-${item.key}-${item.index}.png`) });
    });
  }
});
