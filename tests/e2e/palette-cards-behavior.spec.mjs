// The palette cards setup (core/palette-cards.js) on the cases page: the cards render from the theme, the Add dialog
// makes a palette and puts it in use, and the palette in use can't be deleted (the toast says so).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');

const section = (page) => page.locator('section[id="paletteCards"]');
const cards = (page) => section(page).locator('[data-component="palette-card"]');
const T = { timeout: 10000 };

test('[test] palette cards render, add a palette, and keep the one in use', async ({ page }) => {
  await page.goto('/#paletteCards');
  await expect(cards(page).first()).toBeVisible(T);
  const before = await cards(page).count();
  expect(before).toBeGreaterThan(0);

  // Add palette: the dialog opens, the form makes a palette and puts it in use.
  await section(page).locator('[data-name="add"]').first().click(T);
  const dialog = section(page).locator('dialog');
  await expect(dialog).toBeVisible(T);
  await dialog.locator('input[name="primary"]').evaluate((el) => { el.value = '#ff0000'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await dialog.locator('input[name="secondary"]').evaluate((el) => { el.value = '#0000ff'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await dialog.getByRole('button', { name: 'Create Theme' }).click(T);
  await expect(page.getByText('Palette created')).toBeVisible(T);
  await expect(cards(page)).toHaveCount(before + 1, T);

  // The new palette (the last card) is the one in use: its use toggle is pressed.
  const last = cards(page).nth(before);
  await expect(last.locator('[data-component="toggle-button"]')).toHaveAttribute('aria-pressed', 'true', T);

  // Deleting the palette in use is refused with a message, and nothing is removed.
  // The carousel keeps moving after the add, so the button is dispatched to rather than clicked with a pointer.
  await last.locator('[data-name="delete"]').dispatchEvent('click', undefined, T);
  await expect(page.getByText("The palette in use can't be deleted")).toBeVisible(T);
  await expect(cards(page)).toHaveCount(before + 1, T);
});

// The Add dialog is Modal's markup (issue 1438): it has an accessible name, Modal's 50% backdrop, and its title and Close
// button on one row. No console error or uncaught page error, and a screenshot is saved to test-results/shots/.
test('[test] the add dialog is a named Modal: 50% backdrop, title and Close on one row', async ({ page }) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#paletteCards');
  await expect(cards(page).first()).toBeVisible(T);
  await section(page).locator('[data-name="add"]').first().click(T);

  const dialog = page.locator('section[id="paletteCards"] dialog[data-component="modal"]');
  await expect(dialog).toBeVisible(T);
  await expect(dialog).toHaveClass(/\bmodal\b/);
  await expect(dialog).toHaveAttribute('aria-labelledby', /.+/);
  await expect(dialog).toHaveAccessibleName('Add New Theme');

  // Modal's backdrop: rgb(0 0 0 / .5), from styles/components/modal.css.
  const backdrop = await dialog.evaluate((el) => getComputedStyle(el, '::backdrop').backgroundColor);
  expect(backdrop).toBe('rgba(0, 0, 0, 0.5)');

  // The dialog slides in as it opens, so two boxes read one after the other differ by the slide: wait until it's done.
  await dialog.evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
  // The title and the Close button share one row: their vertical centers match, and Close sits after the title.
  const title = await dialog.getByRole('heading', { name: 'Add New Theme' }).boundingBox();
  const close = await dialog.getByRole('button', { name: 'Close' }).boundingBox();
  expect(title && close).toBeTruthy();
  expect(Math.abs((title.y + title.height / 2) - (close.y + close.height / 2))).toBeLessThan(4);
  expect(close.x).toBeGreaterThan(title.x + title.width - 1);

  expect(errors, errors.join('\n')).toEqual([]);

  mkdirSync(SHOTS, { recursive: true });
  await dialog.screenshot({ path: join(SHOTS, 'palette-add-dialog-modal.png') });
});

// The palette cards check on the cases page (queue task 159): at each width (the project name: phone 375, tablet 768,
// desktop 1280) and in light and dark, the cards render, no loading spinner remains in the section, axe finds no
// violation of any impact in the section, no console error or uncaught page error, and a screenshot is saved to
// test-results/shots/palette-cards-<width>-<scheme>.png.
for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`palette cards check, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test('[test] the cards render, nothing spins, no axe violation, no console error', async ({ page }, testInfo) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

      await page.goto('/#paletteCards');
      await expect(cards(page).first()).toBeVisible(T);
      await expect(section(page).locator('[role="status"][aria-label="Loading"]')).toHaveCount(0, T);
      expect(await cards(page).count()).toBeGreaterThan(0);

      const scan = await new AxeBuilder({ page }).include('section[id="paletteCards"]').analyze();
      const found = scan.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(found, `axe: ${found.join(' | ')}`).toEqual([]);

      expect(errors, errors.join('\n')).toEqual([]);

      mkdirSync(SHOTS, { recursive: true });
      await section(page).screenshot({ path: join(SHOTS, `palette-cards-${testInfo.project.name}-${scheme}.png`) });
    });
  });
}
