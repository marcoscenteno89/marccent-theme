// Issue #1326 (part of #1293, rule 16): every input, select and button in five cases is at least 44 px tall at 375 px.
// Cases: form "name and email", field "a required email", stepForm "two steps", consent "the defaults, a policy link",
// dataTable "three rows, searchable". Runs only in the phone project (375 px). Fails on a console error, an uncaught
// page error, or a control under 44 px. Saves one screenshot per case to test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(fileURLToPath(new URL('../../test-results/shots', import.meta.url)));
const MIN_PX = 44;
const CASES = [
  { key: 'form', index: 0, name: 'name and email' },
  { key: 'field', index: 0, name: 'a required email' },
  { key: 'stepForm', index: 0, name: 'two steps' },
  { key: 'consent', index: 0, name: 'the defaults, a policy link' },
  { key: 'dataTable', index: 0, name: 'three rows, searchable' },
];

test.describe('touch targets at 375 px (#1326)', () => {
  // Each case loads the whole cases page (about 100 modules), so under parallel load a case can pass 30 s. The same
  // limit as the other cases-page specs (clock, counter); assertions are unchanged.
  test.setTimeout(120000);
  test.skip(({ viewport }) => viewport.width !== 375, 'checked at 375 px only');
  mkdirSync(SHOTS, { recursive: true });

  for (const { key, index, name } of CASES) {
    test(`[test] ${key}: ${name}`, async ({ page }) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

      await page.goto(`/#${key}`);
      await page.evaluate(() => document.fonts.ready);
      const article = page.locator(`section[id="${key}"] > article`).nth(index);
      await expect(article).toBeVisible();

      const controls = await article.evaluate((el) => [ ...el.querySelectorAll('input, select, textarea, button') ]
        .filter((node) => node.type !== 'hidden' && !node.closest('[hidden]'))
        .map((node) => {
          const box = node.getBoundingClientRect();
          return { label: (node.getAttribute('aria-label') || node.textContent || node.placeholder || node.tagName).trim().slice(0, 40), height: box.height, width: box.width };
        })
        .filter((control) => control.width > 0 && control.height > 0));

      expect(controls.length, `${key}: no visible controls found`).toBeGreaterThan(0);
      const short = controls.filter((control) => control.height < MIN_PX);
      expect(short, `${key}: controls under ${MIN_PX} px tall: ${JSON.stringify(short)}`).toEqual([]);

      await article.screenshot({ path: join(SHOTS, `touch-44-${key}.png`) });
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }
});
