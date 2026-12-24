// The tagInput component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tagInput");

// APG Combobox pattern: the entry is a combobox that offers its suggestions (a datalist). Enter adds the typed text as a
// tag, and Backspace on an empty entry removes the last tag.
test('apg combobox: the entry is a combobox with suggestions, Enter adds a tag and Backspace removes the last', async ({ page }) => {
  await page.goto('/#tagInput');
  const root = page.locator('section[id="tagInput"] [data-component="tag-input"]').first();
  const entry = page.getByRole('combobox', { name: 'Services' });
  await expect(entry).toBeVisible();
  await expect(entry).toHaveAttribute('list', /.+/);
  await expect(page.locator(`datalist#${await entry.getAttribute('list')} > option`)).toHaveCount(3);
  const tags = root.locator('[data-tags] > [data-component="tag"]');
  const hidden = root.locator('input[type="hidden"]');
  await entry.focus();
  await page.keyboard.type('Roofing');
  await page.keyboard.press('Enter');
  await expect(tags).toHaveCount(1);
  await expect(hidden).toHaveValue('Roofing');
  await expect(entry).toBeFocused();
  await page.keyboard.press('Backspace');
  await expect(tags).toHaveCount(0);
  await expect(hidden).toHaveValue('');
});
