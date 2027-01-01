// The miniEditor and themeEditor cases' static markup (markup/reference.json, shown on the cases page as "theme (reference)"),
// with JavaScript off, so the page shows only what the snapshot holds: the controls, not loading spinners. Each case at the
// three widths (the Playwright projects: phone 375, tablet 768, desktop 1280). Fails on a console error or page error.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');

test.use({ javaScriptEnabled: false });
test.setTimeout(90000);
test.beforeAll(() => mkdirSync(SHOTS, { recursive: true }));

// The mini editor's case 1 (the site's) and case 2 (a section's); the theme editor's one case.
const CASES = [
  { key: 'miniEditor', index: 0, name: 'mini-site' },
  { key: 'miniEditor', index: 1, name: 'mini-section' },
  { key: 'themeEditor', index: 0, name: 'theme-site' },
];

for (const item of CASES) {
  test(`[test] ${item.key} case ${item.name} shows its controls, not spinners`, async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto(`/#${item.key}`, { waitUntil: 'domcontentloaded' });
    const article = page.locator(`section[id="${item.key}"] > article`).nth(item.index);
    await expect(article).toBeVisible();

    // The snapshot's editor, with no spinner in it.
    const editor = article.locator(item.key === 'miniEditor' ? '[data-component="mini-theme-editor"]' : '[data-component="theme-editor"]').first();
    await expect(editor).toBeAttached();
    await expect(editor.locator('[data-component="loading"]')).toHaveCount(0);
    await expect(editor.locator('.spinner')).toHaveCount(0);

    // The controls the setups build: the design select (mini only), the mode and glass toggles, the reset button.
    await expect(editor.locator('[data-component="toggle-button"][data-name="mode"]')).toHaveCount(1);
    await expect(editor.locator('[data-component="toggle-button"][data-name="glass"]')).toHaveCount(1);
    await expect(editor.locator('[data-component="button"][data-name="theme-reset"]')).toHaveCount(1);
    if (item.key === 'miniEditor') {
      await expect(editor.locator('select[data-design-select="true"]')).toHaveCount(1);
      // The palette squares: one per palette in the default theme (lib/theme.defaults.json has twelve).
      await expect(editor.locator('button.theme-swatch[data-palette]')).toHaveCount(12);
    } else {
      // The palette cards: one per palette in the default theme.
      await expect(editor.locator('[data-component="palette-card"]')).toHaveCount(12);
    }

    // Scrolling is not allowed on the page (the width rule, docs/TESTING.md section 2).
    const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(widths.scroll, `horizontal scroll: ${widths.scroll} > ${widths.client}`).toBeLessThanOrEqual(widths.client);

    expect(errors, errors.join('\n')).toEqual([]);

    await article.screenshot({ path: join(SHOTS, `editor-controls-${item.name}-${width}.png`) });
  });
}

// The forms renderers' cases (scripts/markup-renderers/forms.mjs): the server markup, JavaScript off, has no static inline
// style. Its inline declarations are custom properties only (the palette's colors, --cols), so the look lives in the classes
// (components/theme-editor/theme-editor.css and components/carousel/carousel.css). The glass toggle keeps its own inline look (see theme-editor.css).
const STYLED_KEYS = [ 'miniEditor', 'themeEditor', 'designs', 'designCards', 'designSelect', 'paletteCards', 'paletteSwatches', 'toggles' ];

for (const key of STYLED_KEYS) {
  test(`[test] ${key} cases: inline styles are custom properties only (no static declaration)`, async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto(`/#${key}`, { waitUntil: 'domcontentloaded' });
    const articles = page.locator(`section[id="${key}"] > article`);
    const count = await articles.count();
    expect(count).toBeGreaterThan(0);

    const staticDeclarations = [];
    for (let index = 0; index < count; index++) {
      const article = articles.nth(index);
      const styled = await article.locator('[style]').evaluateAll((elements) => elements.map((el) => ({
        glass: el.getAttribute('data-name') === 'glass',
        style: el.getAttribute('style'),
      })));
      for (const { glass, style } of styled) {
        if (glass) continue;
        for (const declaration of style.split(';').map((d) => d.trim()).filter(Boolean)) {
          if (!declaration.startsWith('--')) staticDeclarations.push(`${key} case ${index}: ${declaration}`);
        }
      }
    }
    expect(staticDeclarations, staticDeclarations.join('\n')).toEqual([]);

    const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(widths.scroll, `horizontal scroll: ${widths.scroll} > ${widths.client}`).toBeLessThanOrEqual(widths.client);
    expect(errors, errors.join('\n')).toEqual([]);

    await articles.first().screenshot({ path: join(SHOTS, `editor-inline-${key}-${width}.png`) });
  });
}
