// The dataTable component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("dataTable");

// Focus ring (base.css's shared ring): the Filter accounts input is a class "input" field, not input-plain, so a keyboard
// finds it with the shared ring. Desktop only. Passing: the input is focused by the keyboard, it is focus-visible, its
// box-shadow is not none, and the page logs no console error or uncaught page error. Saves
// test-results/shots/data-table-filter-focus.png.
test('[test] focus: the Filter accounts input shows the shared focus ring', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'one width is enough for the focus ring check');
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto('/#dataTable');
  const input = page.locator('section[id="dataTable"] input[aria-label="Filter accounts"]').first();
  await expect(input).toBeVisible();
  await expect(input).toHaveClass(/(^|\s)input(\s|$)/);
  await expect(input).not.toHaveClass(/input-plain/);
  await input.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  const ring = await input.evaluate((el) => ({ focusVisible: el.matches(':focus-visible'), shadow: getComputedStyle(el).boxShadow }));
  expect(ring.focusVisible, 'Filter accounts input is focus-visible').toBe(true);
  expect(ring.shadow, 'Filter accounts input box-shadow (the shared ring)').not.toBe('none');
  await input.locator('xpath=..').screenshot({ path: 'test-results/shots/data-table-filter-focus.png' });
  expect(problems, problems.join('\n')).toEqual([]);
});

// Paging through the Pagination component (core/pagination.js): a 25-row table with 10 rows a page is added to the page
// (the cases page's own table has three rows, so it has one page). Passing: First, Previous, Next and Last each move one
// page (or to the end), the rows and the status line follow, filtering to one row hides the pager and clearing the
// filter brings it back on page 1, and removing the table leaves no pager behind. The page logs no console error or
// uncaught page error. Saves test-results/shots/data-table-paging-*.png.
test('[test] paging: the pager pages the rows, follows the filter, and goes when the table is removed', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'one width is enough for the paging check');
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  // The cookie banner loads on its own and sits at the bottom of the viewport, over the pager's buttons. Answered before the
  // page loads, it never shows (this test is about paging). Dismissing it after the load missed a banner that came late.
  await page.context().addCookies([ { name: 'marccent_consent', value: 'no', url: testInfo.project.use.baseURL } ]);
  await page.goto('/#dataTable');
  await page.evaluate(() => {
    const rows = Array.from({ length: 25 }, (_, i) => `<tr><td data-value="${i + 1}">Row ${i + 1}</td></tr>`).join('');
    const section = document.createElement('section');
    section.id = 'paging-test';
    section.innerHTML = '<div data-component="data-table" data-page-size="10" class="grid cols-1 gap-sm">'
      + '<input data-component="input" class="input" aria-label="Filter rows" type="search" name="filter" value="">'
      + '<div class="overflow-auto border round"><table class="table"><caption>Rows</caption>'
      + '<thead><tr><th scope="col"><button type="button" data-component="button" data-sort="true" class="btn-plain">Name</button></th></tr></thead>'
      + `<tbody>${rows}</tbody></table></div>`
      + '<p aria-live="polite" class="fs-sm">Showing 1–10 of 25</p></div>';
    document.body.append(section);
  });
  const table = page.locator('#paging-test [data-component="data-table"]');
  const pager = table.locator('nav[data-component="pagination"]');
  const shown = table.locator('tbody tr');
  const status = table.locator('[aria-live]');
  const current = () => pager.locator('button[aria-current="page"]');
  const pageOf = async () => Number(await current().getAttribute('data-page'));

  await expect(shown).toHaveCount(10);
  await expect(status).toHaveText('Showing 1–10 of 25');
  await expect(pager).toBeVisible();
  await expect(current()).toHaveText('1');
  await pager.screenshot({ path: 'test-results/shots/data-table-paging-page-1.png' });

  // Next moves one page; the rows and the status follow.
  await pager.getByRole('button', { name: 'Next page' }).click();
  expect(await pageOf()).toBe(2);
  await expect(shown.first()).toHaveText('Row 11');
  await expect(status).toHaveText('Showing 11–20 of 25');

  // Last goes to the end; Next is then disabled.
  await pager.getByRole('button', { name: 'Last page' }).click();
  expect(await pageOf()).toBe(3);
  await expect(shown).toHaveCount(5);
  await expect(status).toHaveText('Showing 21–25 of 25');
  await expect(pager.getByRole('button', { name: 'Next page' })).toBeDisabled();

  // Previous moves one page back; First goes to page 1.
  await pager.getByRole('button', { name: 'Previous page' }).click();
  expect(await pageOf()).toBe(2);
  await pager.getByRole('button', { name: 'First page' }).click();
  expect(await pageOf()).toBe(1);
  await expect(pager.getByRole('button', { name: 'First page' })).toBeDisabled();

  // Page 2 of the numbered buttons moves to page 2 (one click, one page).
  await pager.locator('button[data-page="2"]:not([aria-label])').click();
  expect(await pageOf()).toBe(2);
  await pager.getByRole('button', { name: 'First page' }).click();

  // A filter down to one row (its data-value is 25): one page, so the pager is hidden.
  await table.locator('input[type="search"]').fill('25');
  await expect(shown).toHaveCount(1);
  await expect(pager).toBeHidden();
  await table.screenshot({ path: 'test-results/shots/data-table-paging-one-page.png' });

  // Clearing the filter brings the pager back on page 1.
  await table.locator('input[type="search"]').fill('');
  await expect(shown).toHaveCount(10);
  await expect(pager).toBeVisible();
  expect(await pageOf()).toBe(1);
  await expect(pager.locator('button[data-page="3"]:not([aria-label])')).toHaveCount(1);

  // Removing the table stops its setup: no pager is left behind.
  const pagerLeft = await page.evaluate(() => {
    const section = document.getElementById('paging-test');
    const nav = section.querySelector('nav[data-component="pagination"]');
    section.remove();
    return !nav.isConnected;
  });
  expect(pagerLeft, 'the pager is gone with its table').toBe(true);
  await expect(page.locator('#paging-test')).toHaveCount(0);
  expect(problems, problems.join('\n')).toEqual([]);
});
