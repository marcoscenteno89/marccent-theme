// The scene component, markup only: each of its cases on the cases page at the three widths (docs/TESTING.md, section 3a).
// What this checks is what the cases render: the root's ratio (--scene-ratio), its label (role group and aria-label),
// and each layer's set edges (--scene-top and so on). Layout and axe checks come with task 101 (docs/tasks/marccent-theme/101-scene-core.md).
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
// settings.json: Scene.ratio, as the --scene-ratio value (scripts/markup-renderers/layout.mjs).
const RATIO = { square: '1 / 1', wide: '16 / 9', tall: '4 / 5' };

// "two layers in opposite corners" → "two-layers-in-opposite-corners"
const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

mkdirSync(SHOTS, { recursive: true });

test.describe('scene markup', () => {
  cases.scene.forEach((item, index) => {
    test(item.case, async ({ page }, testInfo) => {
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // The cases page is one page, so the placeholder-key map cases load Google's script too. It is answered by a
      // test double, as in tests/e2e/support/check-component.mjs, so the page's console stays clean.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );
      await page.goto('/#canvas');
      await page.evaluate(() => document.fonts.ready);

      const article = page.locator('section[id="scene"] > article').nth(index);
      await expect(article).toBeVisible();
      const root = article.locator('.scene');
      await expect(root).toHaveCount(1);

      // The ratio: the default is wide.
      const ratio = item.fields.ratio ?? 'wide';
      await expect(root).toHaveAttribute('data-component', 'scene');
      await expect(root).toHaveAttribute('style', `--scene-ratio:${RATIO[ratio]}`);

      // The label: a named group when set, no role when not.
      if (item.fields.label) {
        await expect(root).toHaveAttribute('role', 'group');
        await expect(root).toHaveAttribute('aria-label', item.fields.label);
      } else {
        await expect(root).not.toHaveAttribute('role');
        await expect(root).not.toHaveAttribute('aria-label');
      }

      // Each layer is a scene-item, in order, with the edges it sets (none set: the CSS centres it).
      const layers = item.fields.layers;
      const itemLocator = root.locator(':scope > .scene-item');
      await expect(itemLocator).toHaveCount(layers.length);
      for (const [ i, layer ] of layers.entries()) {
        const edges = ['top', 'bottom', 'left', 'right'].filter((edge) => layer[edge] !== undefined);
        const expected = edges.map((edge) => `--scene-${edge}:${layer[edge]}`).join(';');
        if (expected) {
          await expect(itemLocator.nth(i)).toHaveAttribute('style', expected);
        } else {
          await expect(itemLocator.nth(i)).not.toHaveAttribute('style');
        }
      }

      expect(errors, errors.join('\n')).toEqual([]);

      await article.screenshot({ path: join(SHOTS, `scene-${slug(item.case)}-${width}.png`) });
    });
  });
});
