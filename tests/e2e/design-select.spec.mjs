// The designSelect component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("designSelect");

// The design select is a .btn-plain (no border, fill, font or padding of its own), and its text stays left aligned
// (the select's own rule sets text-align: start over .btn-plain's inherit). Checked on the first case.
test('[test] design select: it is a plain button, and its text is left aligned', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  await page.goto('/#designSelect');
  await page.evaluate(() => document.fonts.ready);
  const article = page.locator('section[id="designSelect"] > article').first();
  await expect(article).toBeVisible();
  const select = article.locator('select[data-design-select="true"]');
  await expect(select).toHaveClass(/\bbtn-plain\b/);
  await expect(select).toHaveClass(/\btheme-design-select\b/);

  const styles = await select.evaluate((el) => {
    const s = getComputedStyle(el);
    return { textAlign: s.textAlign, padding: s.padding, border: s.borderTopWidth };
  });
  expect(styles.textAlign, 'text-align').toBe('start');
  expect(styles.padding, 'padding').toBe('0px');
  expect(styles.border, 'border width').toBe('0px');

  mkdirSync('test-results/shots', { recursive: true });
  await article.screenshot({ path: `test-results/shots/design-select-${testInfo.project.name}.png`, animations: 'disabled' });
  expect(errors, errors.join('\n')).toEqual([]);
});
