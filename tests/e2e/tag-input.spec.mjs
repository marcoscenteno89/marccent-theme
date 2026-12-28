// The tagInput component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tagInput");

// APG Combobox pattern: the entry is a combobox that offers its suggestions (a datalist). Enter adds the typed text as a
// tag, and Backspace on an empty entry removes the last tag.
test('[test] apg combobox: the entry is a combobox with suggestions, Enter adds a tag and Backspace removes the last', async ({ page }) => {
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

// APG Combobox, decided 2026-12-24 (PRODUCT-LINE.md section 9): the browser's own datalist is the suggestions list. Passing:
// the datalist's options are the case's suggestions in order, a suggestion typed into the entry and confirmed with Enter
// becomes a tag, and the page logs no console error or uncaught page error.
test('[test] apg combobox: the datalist offers the suggestions, and Enter adds a suggestion typed into the entry', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#tagInput');
  const root = page.locator('section[id="tagInput"] [data-component="tag-input"]').first();
  const entry = page.getByRole('combobox', { name: 'Services' });
  const listId = await entry.getAttribute('list');
  const options = page.locator(`datalist#${listId} > option`);
  await expect(options).toHaveCount(3);
  expect(await options.evaluateAll((els) => els.map((el) => el.value))).toEqual([ 'Roofing', 'Concrete', 'Plumbing' ]);
  const tags = root.locator('[data-tags] > [data-component="tag"]');
  const hidden = root.locator('input[type="hidden"]');
  await entry.focus();
  await page.keyboard.type('Plumbing');
  await page.keyboard.press('Enter');
  await expect(tags).toHaveCount(1);
  await expect(tags.first()).toHaveAttribute('data-name', 'Plumbing');
  await expect(hidden).toHaveValue('Plumbing');
  await root.screenshot({ path: 'test-results/shots/tag-input-datalist-suggestion.png' });
  expect(problems).toEqual([]);
});

// Focus ring (base.css's shared ring): the entry is a plain input inside the box, so the box shows the focus and the
// entry draws no ring of its own (form.css). Passing: the entry is focus-visible, its own box-shadow is none, the box
// around it has the ring, and the page logs no console error or uncaught page error.
test('[test] focus: the entry has no ring of its own, the box around it shows the focus', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#tagInput');
  const entry = page.getByRole('combobox', { name: 'Services' });
  await entry.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(entry).toBeFocused();
  const state = await entry.evaluate((el) => ({
    focusVisible: el.matches(':focus-visible'),
    ownShadow: getComputedStyle(el).boxShadow,
    boxShadow: getComputedStyle(el.parentElement).boxShadow,
    boxFocusWithin: el.parentElement.matches(':focus-within'),
  }));
  await page.locator('section[id="tagInput"] [data-component="tag-input"]').first().screenshot({ path: 'test-results/shots/tag-input-focus.png' });
  expect(state.focusVisible).toBe(true);
  expect(state.ownShadow).toBe('none');
  expect(state.boxFocusWithin).toBe(true);
  expect(state.boxShadow).not.toBe('none');
  expect(problems).toEqual([]);
});

// .inline-row (layout.css) on each tag: a tag is an inline row, its text and its remove button side by side.
test('[test] inline-row: every tag is an inline row', async ({ page }) => {
  await page.goto('/#tagInput');
  const root = page.locator('section[id="tagInput"] [data-component="tag-input"]').first();
  const tags = root.locator('[data-tags] > [data-component="tag"]');
  await page.getByRole('combobox', { name: 'Services' }).focus();
  await page.keyboard.type('Roofing');
  await page.keyboard.press('Enter');
  await expect(tags).toHaveCount(1);
  await expect(tags.first()).toHaveClass(/\binline-row\b/);
  // A tag is an item of its tag list, so its display computes as grid (inline-grid is blockified for an item): the class
  expect(['grid', 'inline-grid']).toContain(await tags.first().evaluate((el) => getComputedStyle(el).display));
  await expect(tags.first()).toHaveCSS('grid-auto-flow', 'column');
  await expect(tags.first()).toHaveCSS('align-items', 'center');
});

// Tags on removableList (core/removable-list.js): a comma adds a tag, a pasted list adds each, the maximum disables the
// entry, and a tag's remove button takes that tag out and puts the focus back in the entry. Passing: the tags and the
// hidden value are as stated at each step, the entry is disabled at the maximum, the focus is in the entry after the
// removal, and the page logs no console error or uncaught page error.
test('[test] tags: a comma adds a tag, a paste adds each, the maximum disables the entry, and removing one returns focus to the entry', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#tagInput');
  const root = page.locator('section[id="tagInput"] [data-component="tag-input"]').first();
  const entry = page.getByRole('combobox', { name: 'Services' });
  const tags = root.locator('[data-tags] > [data-component="tag"]');
  const hidden = root.locator('input[type="hidden"]');
  await entry.focus();
  await page.keyboard.type('Roofing,');
  await expect(tags).toHaveCount(1);
  await expect(tags.first()).toHaveAttribute('data-name', 'Roofing');
  await expect(hidden).toHaveValue('Roofing');
  await entry.evaluate((el) => {
    const data = new DataTransfer();
    data.setData('text', 'Concrete, Plumbing');
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  });
  const maximum = Number(await root.getAttribute('data-maximum'));
  await expect(tags).toHaveCount(maximum);
  await expect(hidden).toHaveValue(await tags.evaluateAll((els) => els.map((el) => el.dataset.name).join(',')));
  await expect(entry).toBeDisabled();
  await root.screenshot({ path: 'test-results/shots/tag-input-maximum.png' });
  await tags.first().getByRole('button', { name: 'Remove Roofing' }).click();
  await expect(tags).toHaveCount(maximum - 1);
  await expect(entry).toBeEnabled();
  await expect(entry).toBeFocused();
  await root.screenshot({ path: 'test-results/shots/tag-input-removed.png' });
  expect(problems).toEqual([]);
});
