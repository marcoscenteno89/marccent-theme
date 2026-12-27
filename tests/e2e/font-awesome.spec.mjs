// The Font Awesome set (task 203, issue #1096): the trimmed dist/marccent.css draws the icons the theme uses, an icon
// outside the list draws nothing until the page also loads dist/fontawesome-full.css, and then it draws.
// Checks: the glyph (--fa) of each icon, and that the page raises no console or page error. Screenshots: test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');

// fa-star is in styles/fontawesome.icons.json (the theme uses it); fa-fire is not, so only the full set has it.
const USED = { name: 'star', glyph: '"\\f005"' };
const UNUSED = { name: 'fire', glyph: '"\\f06d"' };

// The glyph an icon's --fa resolves to on the element; '' when no rule sets it.
const glyphOf = (page, name) => page.locator(`#icon-${name}`).evaluate((el) => getComputedStyle(el).getPropertyValue('--fa').trim());

test('font awesome: the trimmed set draws used icons; the full set adds the others', async ({ page }) => {
  mkdirSync(SHOTS, { recursive: true });
  const problems = [];
  page.on('console', (msg) => { if (msg.type() === 'error') problems.push(`console: ${msg.text()}`); });
  page.on('pageerror', (err) => problems.push(`page error: ${err.message}`));

  await page.goto('/');
  await page.evaluate(() => {
    for (const name of [ 'star', 'fire' ]) {
      const icon = document.createElement('i');
      icon.id = `icon-${name}`;
      icon.className = `fa-solid fa-${name}`;
      document.body.append(icon);
    }
  });

  // 1. The trimmed set (the page's dist/marccent.css): star is drawn, fire is not.
  expect(await glyphOf(page, USED.name)).toBe(USED.glyph);
  expect(await glyphOf(page, UNUSED.name)).toBe('');
  await page.locator(`#icon-${USED.name}`).screenshot({ path: join(SHOTS, 'font-awesome-trimmed-used.png') });
  await page.locator(`#icon-${UNUSED.name}`).screenshot({ path: join(SHOTS, 'font-awesome-trimmed-unused.png') });

  // 2. The documented way to load the full set (README: Icons): dist/fontawesome-full.css, linked after the theme.
  await page.evaluate(async () => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/dist/fontawesome-full.css';
    document.head.append(link);
    await new Promise((resolve, reject) => { link.onload = resolve; link.onerror = reject; });
  });
  expect(await glyphOf(page, UNUSED.name)).toBe(UNUSED.glyph);
  expect(await glyphOf(page, USED.name)).toBe(USED.glyph);
  await page.locator(`#icon-${UNUSED.name}`).screenshot({ path: join(SHOTS, 'font-awesome-full-unused.png') });

  expect(problems, problems.join('\n')).toEqual([]);
});
