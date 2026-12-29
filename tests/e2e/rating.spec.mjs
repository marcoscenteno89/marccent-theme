// The rating component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("rating");

// T-039: with links, each star is a link to its own URL, in order, and the row is a group rather than radios.
test('[test] rating with links: one link per star, each to its URL', async ({ page }) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  await page.goto('/#rating');
  await page.evaluate(() => document.fonts.ready);
  const rating = page.locator('section[id="rating"] > article').nth(1).locator('[data-component="rating"]');
  await expect(rating).toBeVisible();
  await expect(rating).toHaveAttribute('role', 'group');
  await expect(rating.locator('input')).toHaveCount(0);
  const stars = rating.locator('a.rating-star');
  await expect(stars).toHaveCount(5);
  const hrefs = await stars.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  expect(hrefs).toEqual([1, 2, 3, 4, 5].map((n) => `https://example.com/review/${n}`));
  await stars.nth(2).focus();
  await expect(stars.nth(2)).toBeFocused();
  expect(errors, errors.join('\n')).toEqual([]);
  await rating.screenshot({ path: 'test-results/shots/rating-links-focus.png' });
});
