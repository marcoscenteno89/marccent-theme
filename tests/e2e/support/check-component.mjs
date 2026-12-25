/*
 * The generic checks for every case of one component on the cases page (docs/TESTING.md, section 3a, source 1 and 2).
 * Each case runs at the three widths (the Playwright projects: phone, tablet, desktop) and in light and dark colour
 * schemes. A case fails on a console error, an uncaught page error, horizontal scroll, or a serious or critical axe
 * violation, a WCAG 2.2 target-size (2.5.8) violation (cross-origin embeds left out, PRODUCT-LINE.md section 9) or a focused
 * control hidden under a sticky or fixed element (2.4.11, support/wcag22.mjs), and saves a screenshot to test-results/shots/.
 */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { focusObscuredProblems, targetSizeViolations } from './wcag22.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const SCHEMES = [ 'light', 'dark' ];
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

// "a link with an icon" → "a-link-with-an-icon"
export const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Each case of `key` (a key of markup/cases.json), at every width and in both colour schemes.
export function checkComponent(key) {
  const list = cases[key];
  if (!list) throw new Error(`markup/cases.json has no component "${key}"`);
  mkdirSync(SHOTS, { recursive: true });

  for (const scheme of SCHEMES) {
    test.describe(`${key}, ${scheme}`, () => {
      test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

      list.forEach((item, index) => {
        test(`${item.case}`, async ({ page }, testInfo) => {
          const width = testInfo.project.name;
          const errors = [];
          page.on('console', (message) => {
            if (message.type() === 'error') errors.push(`console: ${message.text()}`);
          });
          page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
          // The cases page is one page, so every test loads the placeholder-key map cases (markup/cases.json, "AIza-example"),
          // and Google refuses that key on purpose. Google's script is answered for every test by a test double that
          // reports the refusal the way Google does (window.gm_authFailure), so the embed fallback runs and the map cases
          // still check it. Google's own console error is never emitted, so no exception is added to the console rule
          // (docs/TESTING.md section 3a). Only that key's script is stubbed.
          await page.route(
            (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
            (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
          );
          await page.goto(`/#${key}`);
          await page.evaluate(() => document.fonts.ready);
          const article = page.locator(`section[id="${key}"] > article`).nth(index);
          await expect(article).toBeVisible();

          // No horizontal scroll on the page (the width rule, docs/TESTING.md section 2).
          const widths = await page.evaluate(() => ({
            scroll: document.documentElement.scrollWidth,
            client: document.documentElement.clientWidth,
          }));
          expect(widths.scroll, `horizontal scroll: scrollWidth ${widths.scroll} > clientWidth ${widths.client}`)
            .toBeLessThanOrEqual(widths.client);

          // A component that clips its own overflow is still a width-rule failure (docs/TESTING.md section 2).
          const clipped = await article.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
          expect(clipped.scroll, `clipped overflow: article scrollWidth ${clipped.scroll} > clientWidth ${clipped.client}`)
            .toBeLessThanOrEqual(clipped.client);

          // Accessibility: serious and critical violations fail (source 2). Scoped to this case.
          // Target Size (2.5.8) is its own scan, so content from another site (a cross-origin iframe) can be left out of
          // it alone (docs/PRODUCT-LINE.md section 9, 2026-12-25). Our own controls around an embed are still checked.
          const scope = `section[id="${key}"] > article:nth-of-type(${index + 1})`;
          const scan = await new AxeBuilder({ page })
            .include(scope)
            .disableRules([ 'target-size' ])
            .analyze();
          const sizeViolations = await targetSizeViolations(page, scope);
          const blocking = [ ...scan.violations, ...sizeViolations ]
            .filter((v) => v.impact === 'serious' || v.impact === 'critical');
          const rules = blocking.map((v) => `${v.id} (${v.impact})`);
          expect(rules, `axe: ${rules.join(', ')}`).toEqual([]);

          // Focus Not Obscured (2.4.11): no focused control is entirely hidden by a sticky or fixed element.
          const obscured = await focusObscuredProblems(page, scope);
          expect(obscured, `focus not obscured (2.4.11):\n${obscured.join('\n')}`).toEqual([]);

          expect(errors, errors.join('\n')).toEqual([]);

          // Animations are frozen so a case that spins or pulses forever (a loader) still gets a stable screenshot.
          await article.screenshot({ path: join(SHOTS, `${key}-${slug(item.case)}-${width}-${scheme}.png`), animations: 'disabled' });
        });
      });
    });
  }
}
