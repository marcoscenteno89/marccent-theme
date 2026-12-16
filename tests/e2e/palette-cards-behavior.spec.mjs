// The palette cards setup (core/palette-cards.js) on the cases page: the cards render from the theme, the Add dialog
// makes a palette and puts it in use, and the palette in use can't be deleted (the toast says so).
import { test, expect } from '@playwright/test';

const section = (page) => page.locator('section[id="paletteCards"]');
const cards = (page) => section(page).locator('[data-component="palette-card"]');
const T = { timeout: 10000 };

test('palette cards render, add a palette, and keep the one in use', async ({ page }) => {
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
