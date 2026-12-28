// The modal component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("modal");

// APG Dialog (modal) pattern: showing the dialog moves focus into it, Tab stays inside it, Escape closes it.
test('[test] apg dialog: focus moves in on open, Tab stays inside, Escape closes', async ({ page }) => {
  await page.goto('/#modal');
  const dialog = page.locator('section[id="modal"] dialog[data-component="modal"]').first();
  // Opened the way a visitor opens it: the case's opener button (data-opens), by keyboard.
  const opener = page.locator('section[id="modal"] [data-opens]').first();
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
  await page.goto('/#modal');
  const dialog = page.locator('section[id="modal"] dialog[data-component="modal"]').first();
  const opener = page.locator('section[id="modal"] [data-opens]').first();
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
  await page.screenshot({ path: 'test-results/shots/modal-shift-tab.png' });
  expect(errors, 'console or page errors').toEqual([]);
});

// Native check (issue 1532): with the Tab trap's listener stopped at the window capture phase, the browser does not keep
// focus inside an open modal: Tab on its last control, and Shift+Tab on its first, go to the page behind. So the trap in
// lib/dialog-focus.js is still needed. If this test ever fails, the browser keeps focus inside and the trap can go.
test('[test] native check: without the Tab trap, Tab on the last control leaves the dialog', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/#modal');
  await page.evaluate(() => window.addEventListener('keydown', (e) => { if (e.key === 'Tab') e.stopPropagation(); }, true));
  const dialog = page.locator('section[id="modal"] dialog[data-component="modal"]').first();
  const opener = page.locator('section[id="modal"] [data-opens]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toHaveJSProperty('open', true);
  const focusable = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
  const inside = () => dialog.evaluate((d) => d.contains(document.activeElement));
  await dialog.evaluate((d, sel) => { const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0); items[items.length - 1].focus(); }, focusable);
  await page.keyboard.press('Tab');
  expect(await inside(), 'Tab on the last control kept focus inside: the trap may be unneeded').toBe(false);
  await expect(dialog).toHaveJSProperty('open', true);
  await page.screenshot({ path: `test-results/shots/modal-native-tab-out-${testInfo.project.name}.png` });
  await dialog.evaluate((d, sel) => { const items = [ ...d.querySelectorAll(sel) ].filter((el) => el.getClientRects().length > 0); items[0].focus(); }, focusable);
  await page.keyboard.press('Shift+Tab');
  expect(await inside(), 'Shift+Tab on the first control kept focus inside: the trap may be unneeded').toBe(false);
  expect(errors, 'page errors').toEqual([]);
});

// Ticket look (task 066): the ticket case's dialog takes the ticket variant and is masked by it; the old look's notch
// boxes and .ticket class are gone, so the design lives only in .variant-ticket.
test('[test] ticket look: the dialog takes .variant-ticket, is masked by it, fits the screen, and has no notch boxes', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/#modal');
  const dialog = page.locator('section[id="modal"] dialog[data-component="modal"]').filter({ has: page.locator('h2:text-is("You’re in")') });
  await expect(dialog).toHaveCount(1);
  await expect(dialog).toHaveClass(/variant-ticket/);
  await expect(dialog).not.toHaveClass(/(^| )ticket( |$)/);
  expect(await dialog.locator('.notch-top, .notch-bottom').count()).toBe(0);
  const mask = await dialog.evaluate((d) => getComputedStyle(d).maskImage || getComputedStyle(d).webkitMaskImage);
  expect(mask, 'the ticket variant mask is not applied').not.toBe('none');
  // Opened the way a visitor opens it (the ticket case's own opener), then the dialog fits the screen and is shot.
  const article = page.locator('section[id="modal"] > article', { has: page.locator('dialog.variant-ticket') });
  await article.locator('[data-opens]').click();
  await expect(dialog).toHaveJSProperty('open', true);
  const box = await dialog.boundingBox();
  const viewport = page.viewportSize();
  expect(box.x, 'the ticket dialog starts off the screen').toBeGreaterThanOrEqual(0);
  expect(box.x + box.width, 'the ticket dialog is wider than the screen').toBeLessThanOrEqual(viewport.width);
  await dialog.screenshot({ path: `test-results/shots/modal-ticket-open-${testInfo.project.name}.png` });
  expect(errors, 'console or page errors').toEqual([]);
});
