// Issue #1328 (rest of #1321, part of #1293, rule 16): every orbit item button in the orbit and solarSystem cases is at
// least 44 by 44 CSS px at 375 px. Runs only in the phone project (375 px). No rounding tolerance: the check is strict.
// Fails on a console error, an uncaught page error, or an item button under 44 px. Saves one screenshot per case to
// test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results', 'shots');
const MIN_PX = 44;
const cases = JSON.parse(readFileSync(join(ROOT, 'markup', 'cases.json'), 'utf8'));
const KEYS = [ 'orbit', 'solarSystem' ];

test.describe('orbit and solar system item buttons at 375 px (#1328)', () => {
  test.setTimeout(120000);
  test.skip(({ viewport }) => viewport.width !== 375, 'checked at 375 px only');
  mkdirSync(SHOTS, { recursive: true });

  // Only cases whose items are buttons are checked. A synced clock (fields.sync) renders its items as plain list items
  // with no button (checked in the DOM: 0 buttons), so rule 16's controls do not apply; the minute case has no items.
  // The solar system case keeps its items in `planets`, not `items`.
  // `index` is the case's place in markup/cases.json, which is also its article's place on the page.
  for (const key of KEYS) {
    cases[key].forEach((item, index) => {
      const hasItems = Boolean(item.fields?.items || item.fields?.planets);
      if (!hasItems || item.fields?.sync) return;
      test(`[test] ${key}: ${item.case}`, async ({ page }) => {
        const errors = [];
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(`console: ${message.text()}`);
        });
        page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

        await page.goto(`/#${key}`);
        await page.evaluate(() => document.fonts.ready);
        const article = page.locator(`section[id="${key}"] > article`).nth(index);
        await expect(article).toBeVisible();

        // The CSS box size (computed width and height), not getBoundingClientRect(): the ring moves each item with a
        // translate, and a fractional translate makes the on-screen rectangle 43.99999 px wide for a 44 px box.
        const buttons = await article.evaluate((el) => [ ...el.querySelectorAll('[data-component="orbit-item"] button') ]
          .map((node) => {
            const style = getComputedStyle(node);
            return { label: (node.getAttribute('aria-label') || node.textContent || node.tagName).trim().slice(0, 40), width: parseFloat(style.width), height: parseFloat(style.height) };
          }));

        expect(buttons.length, `${key} "${item.case}": no orbit item buttons found`).toBeGreaterThan(0);
        const short = buttons.filter((button) => button.width < MIN_PX || button.height < MIN_PX);
        expect(short, `${key} "${item.case}": item buttons under ${MIN_PX} px: ${JSON.stringify(short)}`).toEqual([]);

        await article.screenshot({ path: join(SHOTS, `touch-44-${key}-${index}.png`), animations: 'disabled' });
        expect(errors, errors.join('\n')).toEqual([]);
      });
    });
  }
});
