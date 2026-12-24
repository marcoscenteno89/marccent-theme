/*
 * The 44 px touch-target check at 375 px wide (PRODUCT-LINE.md rule 16). For the named cases of one component on the
 * cases page: every link, button, form control, summary and role="button" in the case's article has a box at least
 * 44 by 44 CSS px, padding counted. Elements with no box (inside a closed dropdown) are not clickable and are skipped.
 * The cases page's own "Fields and markup" disclosure (a details that is a direct child of the article, scripts/cases.mjs)
 * is not part of the component and is skipped. Exceptions: none, unless listed by name here with a reason.
 * A case fails on a console error or an uncaught page error, as check-component.mjs does, and saves a screenshot to
 * test-results/shots/. Runs in the phone project only (375 px).
 */
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug } from './check-component.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
const MIN = 44;
const TARGETS = 'a[href], button, input, select, textarea, summary, [role="button"]';

// checkTouchTargets('menu', [ 'links and a dropdown', ... ]): one test per named case of `key`.
export function checkTouchTargets(key, names) {
  const list = cases[key];
  if (!list) throw new Error(`markup/cases.json has no component "${key}"`);
  mkdirSync(SHOTS, { recursive: true });

  for (const name of names) {
    const index = list.findIndex((item) => item.case === name);
    if (index < 0) throw new Error(`markup/cases.json: no case "${name}" in "${key}"`);

    test(`touch targets 44 px at 375 px: ${key}, ${name}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'phone', 'the 375 px project only');
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // The same placeholder-key map stub as check-component.mjs (the cases page loads it for every map case).
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );
      await page.goto(`/#${key}`);
      await page.evaluate(() => document.fonts.ready);
      const article = page.locator(`section[id="${key}"] > article`).nth(index);
      await expect(article).toBeVisible();

      const boxes = await article.evaluate((root, selector) => [ ...root.querySelectorAll(selector) ]
        .filter((el) => !(el.closest('details') && el.closest('details').parentElement === root))
        .map((el) => {
          const { width, height } = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim().slice(0, 40), width, height };
        })
        .filter((box) => box.width > 0 && box.height > 0), TARGETS);

      const small = boxes.filter((box) => box.width < MIN || box.height < MIN)
        .map((box) => `${box.tag} "${box.text}" ${box.width.toFixed(1)} x ${box.height.toFixed(1)} px`);
      await article.screenshot({ path: join(SHOTS, `touch-${key}-${slug(name)}-phone.png`) });
      expect(errors, errors.join('\n')).toEqual([]);
      expect(small, `under ${MIN} by ${MIN} px (${boxes.length} targets checked):\n${small.join('\n')}`).toEqual([]);
    });
  }
}
