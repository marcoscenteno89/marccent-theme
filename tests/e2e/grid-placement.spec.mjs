// Grid placement classes (task 236, marccent-theme#1376): grid-left, grid-right, grid-top, grid-bottom and grid-center
// set where a grid's tracks sit in the grid's box. Each class is checked on a grid that is bigger than its tracks (an
// .auto-cols grid of 800 x 200 px with two spans), at three widths (the Playwright projects) and in light and dark.
// It fails on a console error or an uncaught page error, and saves a screenshot of each state to test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(fileURLToPath(new URL('../..', import.meta.url)), 'test-results/shots');
mkdirSync(SHOTS, { recursive: true });

// The class, and the computed values it must give: justify-content and align-content.
const EXPECTED = [
  { cls: 'grid-left', justify: 'start', align: 'normal' },
  { cls: 'grid-right', justify: 'end', align: 'normal' },
  { cls: 'grid-top', justify: 'normal', align: 'start' },
  { cls: 'grid-bottom', justify: 'normal', align: 'end' },
  { cls: 'grid-center', justify: 'center', align: 'center' },
];

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`grid placement, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    for (const { cls, justify, align } of EXPECTED) {
      test(`[test] ${cls} sets justify-content ${justify} and align-content ${align}`, async ({ page }, testInfo) => {
        const width = testInfo.project.name;
        const errors = [];
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(`console: ${message.text()}`);
        });
        page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);

        const box = page.locator('body > [data-grid-placement-test]');
        await page.evaluate(({ cls }) => {
          const el = document.createElement('div');
          el.setAttribute('data-grid-placement-test', '');
          el.className = `grid auto-cols ${cls}`;
          el.style.cssText = 'width: 800px; height: 200px; background: rgb(128 128 128 / 0.2);';
          el.innerHTML = '<span>First</span><span>Second</span>';
          document.body.appendChild(el);
        }, { cls });
        await expect(box).toBeVisible();

        const styles = await box.evaluate((el) => {
          const computed = getComputedStyle(el);
          return { justify: computed.justifyContent, align: computed.alignContent };
        });
        expect(styles.justify, `${cls} justify-content`).toBe(justify);
        expect(styles.align, `${cls} align-content`).toBe(align);

        expect(errors, errors.join('\n')).toEqual([]);

        await box.screenshot({
          path: join(SHOTS, `grid-placement-${cls}-${width}-${scheme}.png`),
          animations: 'disabled',
        });
      });
    }
  });
}
