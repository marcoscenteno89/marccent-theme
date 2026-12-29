// The drawer component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("drawer");

// APG Dialog pattern (a drawer is a modal dialog at the side): focus moves in on open, Tab stays inside, Escape closes.
test('[test] apg dialog: focus moves in on open, Tab stays inside, Escape closes', async ({ page }) => {
  await page.goto('/#drawer');
  const dialog = page.locator('section[id="drawer"] dialog[data-component="drawer"]').first();
  // Opened the way a visitor opens it: the case's opener button (data-opens), by keyboard.
  const opener = page.locator('section[id="drawer"] [data-opens]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toHaveJSProperty('open', true);
  const inside = () => dialog.evaluate((d) => d.contains(document.activeElement));
  expect(await inside()).toBe(true);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab');
    expect(await inside(), `focus left the dialog after Tab ${i + 1}`).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveJSProperty('open', false);
  // APG: closing returns focus to the element that opened the dialog.
  await expect(opener).toBeFocused();
});

// APG Dialog pattern: Shift+Tab on the first control inside the dialog goes to the last one, and nothing is logged as an error.
test('[test] apg dialog: Shift+Tab on the first control goes to the last', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/#drawer');
  const dialog = page.locator('section[id="drawer"] dialog[data-component="drawer"]').first();
  const opener = page.locator('section[id="drawer"] [data-opens]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toHaveJSProperty('open', true);
  // Focus the first focusable control in the dialog, then press Shift+Tab.
  const focusable = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
  await dialog.evaluate((d, sel) => {
    const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0);
    items[0].focus();
  }, focusable);
  await page.keyboard.press('Shift+Tab');
  const isLast = await dialog.evaluate((d, sel) => {
    const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0);
    return document.activeElement === items[items.length - 1];
  }, focusable);
  expect(isLast, 'Shift+Tab on the first control did not reach the last one').toBe(true);
  await page.screenshot({ path: 'test-results/shots/drawer-shift-tab.png' });
  expect(errors, 'console or page errors').toEqual([]);
});

// Native check (issue 1532): with the Tab trap's listener stopped at the window capture phase, the browser does not keep
// focus inside an open drawer: Tab on its last control, and Shift+Tab on its first, go to the page behind. So the trap in
// lib/dialog-focus.js is still needed. If this test ever fails, the browser keeps focus inside and the trap can go.
test('[test] native check: without the Tab trap, Tab on the last control leaves the dialog', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/#drawer');
  await page.evaluate(() => window.addEventListener('keydown', (e) => { if (e.key === 'Tab') e.stopPropagation(); }, true));
  const dialog = page.locator('section[id="drawer"] dialog[data-component="drawer"]').first();
  const opener = page.locator('section[id="drawer"] [data-opens]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toHaveJSProperty('open', true);
  const focusable = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
  const inside = () => dialog.evaluate((d) => d.contains(document.activeElement));
  await dialog.evaluate((d, sel) => { const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0); items[items.length - 1].focus(); }, focusable);
  await page.keyboard.press('Tab');
  expect(await inside(), 'Tab on the last control kept focus inside: the trap may be unneeded').toBe(false);
  await expect(dialog).toHaveJSProperty('open', true);
  await page.screenshot({ path: `test-results/shots/drawer-native-tab-out-${testInfo.project.name}.png` });
  await dialog.evaluate((d, sel) => { const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0); items[0].focus(); }, focusable);
  await page.keyboard.press('Shift+Tab');
  expect(await inside(), 'Shift+Tab on the first control kept focus inside: the trap may be unneeded').toBe(false);
  expect(errors, 'page errors').toEqual([]);
});
