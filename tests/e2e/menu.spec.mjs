// The menu component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("menu");
checkTouchTargets("menu", [ "links and a dropdown", "a mega dropdown: two columns of icon, name and a line" ]);

// APG Disclosure Navigation pattern: Enter on a dropdown's button opens it, and its links take focus.
test('apg disclosure navigation: Enter opens a dropdown, its links take focus', async ({ page }) => {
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
test('inline-row: every menu link and dropdown summary lays out as an inline row', async ({ page }) => {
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

// Dropdowns of one menu: they share a name (the browser opens one at a time), a submenu does not. The page's first menu
// ("links and a dropdown") has one top-level dropdown, Help, with a link inside. The test adds a second top-level
// dropdown and a submenu inside Help, as the markup does for them (the same name, and no name on the submenu), then:
// opening the second closes Help; a submenu opened in Help keeps Help open; Escape closes all; an outside click closes
// the open one. Each state is saved to test-results/shots/, and a console error or an uncaught page error fails it.
test.describe('menu dropdowns: one open at a time, submenus inside, Escape and outside click', () => {
  test('opening another dropdown closes the first; a submenu keeps its parent open; Escape and outside click close', async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const SHOTS = 'test-results/shots';
    mkdirSync(SHOTS, { recursive: true });
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto('/#menu');
    await page.evaluate(() => document.fonts.ready);
    const nav = page.locator('section[id="menu"] nav[data-component="menu"]').filter({ has: page.locator('details[name]') }).first();
    await expect(nav).toBeVisible();

    // The markup's own dropdown (Help) carries the shared name; its submenu does not get one.
    const help = nav.locator(':scope > details[name]').first();
    await expect(help).toHaveAttribute('name', /./);
    const name = await help.getAttribute('name');
    expect(name).toMatch(/^menu-/);
    await expect(help.locator('details')).toHaveCount(0);

    // Add a second top-level dropdown (same name) and a submenu in Help's panel, in the markup's shape.
    await nav.evaluate((el, dropdownName) => {
      const panel = '<div class="menu-panel bg border round shadow pad grid cols-1 gap-sm">';
      const link = (label) => `<a data-component="menu-link" href="#" class="menu-link inline-row"><span class="text-truncate">${label}</span></a>`;
      el.querySelector(':scope > details[name]').querySelector(':scope > .menu-panel')
        .insertAdjacentHTML('beforeend', `<details data-fixture="sub" data-component="menu-dropdown" class="menu-dropdown position-relative menu-sub"><summary class="menu-link inline-row caret"><span class="text-truncate">Sub</span></summary>${panel}${link('Sub link')}</div></details>`);
      el.insertAdjacentHTML('beforeend', `<details data-fixture="second" data-component="menu-dropdown" class="menu-dropdown position-relative" name="${dropdownName}"><summary class="menu-link inline-row caret"><span class="text-truncate">Second</span></summary>${panel}${link('Second link')}</div></details>`);
    }, name);

    const second = nav.locator('details[data-fixture="second"]');
    const sub = help.locator('details[data-fixture="sub"]');
    const shot = (state) => page.screenshot({ path: `${SHOTS}/menu-${state}-${width}.png` });

    // Help open, then Second: Help closes by the shared name.
    await help.locator(':scope > summary').click();
    await expect(help).toHaveJSProperty('open', true);
    await shot('help-open');
    await second.locator(':scope > summary').click();
    await expect(second).toHaveJSProperty('open', true);
    await expect(help).toHaveJSProperty('open', false);
    await shot('second-open-help-closed');

    // Help open again with a submenu opened inside it: Help stays open.
    await help.locator(':scope > summary').click();
    await expect(help).toHaveJSProperty('open', true);
    await expect(second).toHaveJSProperty('open', false);
    await sub.locator(':scope > summary').click();
    await expect(sub).toHaveJSProperty('open', true);
    await expect(help).toHaveJSProperty('open', true);
    await shot('submenu-open-help-open');

    // Escape closes all of them.
    await page.keyboard.press('Escape');
    await expect(help).toHaveJSProperty('open', false);
    await expect(sub).toHaveJSProperty('open', false);
    await shot('escape-all-closed');

    // An outside click closes the open dropdown.
    await help.locator(':scope > summary').click();
    await expect(help).toHaveJSProperty('open', true);
    await page.locator('section[id="menu"] h2').first().click();
    await expect(help).toHaveJSProperty('open', false);
    await shot('outside-click-closed');

    expect(errors).toEqual([]);
  });
});
