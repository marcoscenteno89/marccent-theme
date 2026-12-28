// The menu component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("menu");
checkTouchTargets("menu", [ "links and a dropdown", "a mega dropdown: two columns of icon, name and a line" ]);

// APG Disclosure Navigation pattern: Enter on a dropdown's button opens it, and its links take focus.
test('[test] apg disclosure navigation: Enter opens a dropdown, its links take focus', async ({ page }) => {
  await page.goto('/#menu');
  const dropdown = page.locator('section[id="menu"] [data-component="menu"]').first().locator('details[data-component="menu-dropdown"]').first();
  const summary = dropdown.locator(':scope > summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(dropdown).toHaveJSProperty('open', true);
  const firstLink = dropdown.locator('a').first();
  await firstLink.focus();
  await expect(firstLink).toBeFocused();
});

// .inline-row (layout.css) gives a menu link its row: inline-grid, columns flowing, centered vertically. Every link and
// dropdown summary in the menu cases carries the class and computes those values. A link inside a grid (.menu) is a grid
// item, so its display computes as grid (inline-grid is blockified there); both mean the row.
test('[test] inline-row: every menu link and dropdown summary lays out as an inline row', async ({ page }) => {
  await page.goto('/#menu');
  const links = page.locator('section[id="menu"] [data-component="menu"] a[data-component="menu-link"], section[id="menu"] [data-component="menu"] summary.menu-link');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    await expect(link).toHaveClass(/\binline-row\b/);
    expect(['grid', 'inline-grid']).toContain(await link.evaluate((el) => getComputedStyle(el).display));
    await expect(link).toHaveCSS('grid-auto-flow', 'column');
    // A link with a description keeps menu.css's own rule (align-items: start), which wins over the row class.
    const described = (await link.locator(':scope > .menu-link-text').count()) > 0;
    await expect(link).toHaveCSS('align-items', described ? 'start' : 'center');
  }
});
