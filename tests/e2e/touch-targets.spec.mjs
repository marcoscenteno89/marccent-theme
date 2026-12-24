/*
 * Rule 16 (docs/PRODUCT-LINE.md, issue #1293): every interactive control of every case on the cases page is at least 44 by
 * 44 CSS px at the phone width (375 px). Only the phone project runs this check; the other widths are not in scope.
 *
 * Controls inside the cases page's own "Fields and markup" <details> and the modal/drawer openers (elements with a
 * data-opens attribute) are not part of the component, so they are left out. A flagged control can be listed in
 * tests/e2e/touch-target-exceptions.json by component, case and text; the list is expected to stay empty.
 */
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug } from './support/check-component.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const exceptions = JSON.parse(readFileSync(join(ROOT, 'tests/e2e/touch-target-exceptions.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
const MIN_SIZE = 44;
const CONTROLS = 'a[href], button, input, select, textarea, summary, [role="button"]';

mkdirSync(SHOTS, { recursive: true });

for (const key of Object.keys(cases)) {
  cases[key].forEach((item, index) => {
    test(`${key} > ${item.case}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'phone', 'rule 16 is checked at the phone width only');

      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // Same test double as tests/e2e/support/check-component.mjs: the placeholder maps key is refused on purpose.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );
      await page.goto(`/#${key}`);
      await page.evaluate(() => document.fonts.ready);
      const article = page.locator(`section[id="${key}"] > article`).nth(index);
      await expect(article).toBeVisible();

      // Every visible control in the article that is not inside the cases page's own details or a modal/drawer opener.
      const controls = await article.evaluate((root, selector) => {
        const text = (el) => (el.getAttribute('aria-label') || el.value || el.textContent || '').trim().replace(/\s+/g, ' ');
        return [ ...root.querySelectorAll(selector) ]
          .filter((el) => {
            const details = el.closest('details');
            if (details && root.contains(details)) return false;
            if (el.hasAttribute('data-opens')) return false;
            if (el.getClientRects().length === 0) return false;
            return getComputedStyle(el).visibility !== 'hidden';
          })
          .map((el) => {
            // A radio or checkbox is visually hidden behind its label (#1327): the label is the control a user taps,
            // so the label is measured in its place.
            const label = el.tagName === 'INPUT' ? [ ...(el.labels || []) ].find((item) => item.getClientRects().length > 0) : undefined;
            const target = label ?? el;
            const box = target.getBoundingClientRect();
            return { tag: target.tagName.toLowerCase(), text: text(target), width: box.width, height: box.height };
          });
      }, CONTROLS);

      const flagged = controls
        .filter((control) => control.width < MIN_SIZE || control.height < MIN_SIZE)
        .filter((control) => !exceptions.some((entry) => entry.component === key
          && entry.case === item.case && entry.text === control.text));
      const report = flagged.map((control) => (
        `${control.tag} "${control.text}" is ${control.width.toFixed(1)} x ${control.height.toFixed(1)} px (needs ${MIN_SIZE} x ${MIN_SIZE})`
      ));

      await article.screenshot({ path: join(SHOTS, `touch-${key}-${slug(item.case)}-phone.png`) });

      expect(report, `rule 16 touch targets below ${MIN_SIZE} px:\n${report.join('\n')}`).toEqual([]);
      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
}
