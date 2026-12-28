// Issue #1533 (check step of the native-HTML scan): does the button of a toggle panel (popovertarget) report its state
// through aria-expanded on its own, or does core/components.js set it? Three toggles at 375 px: the Menu fold's
// "Main menu", the Expand button's "About this site", and the palette's "Theme colors". Each is opened by its button,
// closed by its button, by Escape, and by an outside click, and aria-expanded is read after each step.
// Passing with the script: aria-expanded follows every step. Passing without the script: the popover opens, and
// aria-expanded stays "false", so the script's line is not redundant in Chromium (the result recorded on #1533).
import { test, expect } from '@playwright/test';

const TOGGLES = [
  { name: 'Menu fold', locate: (page) => page.locator('[data-component="toggle-button"].menu-fold-toggle').first(), hash: '#menu' },
  { name: 'Expand button', locate: (page) => page.locator('section[id="expandButton"] [data-component="toggle-button"][aria-label="About this site"]').first(), hash: '#expandButton' },
  { name: 'Palette', locate: (page) => page.locator('section[id="paletteSwatches"] [data-component="toggle-button"][popovertarget]').first(), hash: '#paletteSwatches' },
];

for (const toggle of TOGGLES) {
  test(`[test] toggle panel ${toggle.name} at 375 px: aria-expanded follows open, close, Escape and outside click`, async ({ page }) => {
    const problems = [];
    page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
    page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`/${toggle.hash}`);
    const button = toggle.locate(page);
    await button.scrollIntoViewIfNeeded();
    await expect(button, `${toggle.name}: toggle is visible`).toBeVisible();
    const panelId = await button.getAttribute('popovertarget');
    const panel = page.locator(`[id="${panelId}"]`).first();
    const isOpen = () => panel.evaluate((el) => el.matches(':popover-open'));

    // The Expand button's markup has no aria-expanded until the script sets it (null here, recorded on #1533); both mean collapsed.
    expect([null, 'false'], `${toggle.name}: starts collapsed`).toContain(await button.getAttribute('aria-expanded'));
    await button.click();
    await expect(panel, `${toggle.name}: opens`).toBeVisible();
    await expect(button, `${toggle.name}: open by button`).toHaveAttribute('aria-expanded', 'true');
    await page.screenshot({ path: `test-results/shots/toggle-panel-${toggle.name.replace(/\s+/g, '-').toLowerCase()}-open.png` });

    await button.click();
    await expect.poll(isOpen, `${toggle.name}: closes by button`).toBe(false);
    await expect(button, `${toggle.name}: closed by button`).toHaveAttribute('aria-expanded', 'false');

    await button.click();
    await expect.poll(isOpen).toBe(true);
    await page.keyboard.press('Escape');
    await expect.poll(isOpen, `${toggle.name}: closes by Escape`).toBe(false);
    await expect(button, `${toggle.name}: closed by Escape`).toHaveAttribute('aria-expanded', 'false');

    await button.click();
    await expect.poll(isOpen).toBe(true);
    await page.mouse.click(2, 2);
    await expect.poll(isOpen, `${toggle.name}: closes by outside click`).toBe(false);
    await expect(button, `${toggle.name}: closed by outside click`).toHaveAttribute('aria-expanded', 'false');

    expect(problems, `${toggle.name}: console or page errors`).toEqual([]);
  });
}

// The browser alone (the page's scripts blocked): the popover opens and closes, but aria-expanded does not follow.
// This is the fact the check rests on. If it starts to fail, the browser now sets aria-expanded itself, and #1533's
// step 2 can be reconsidered.
test('[test] toggle panel Menu fold without the page script: the popover opens, aria-expanded stays false', async ({ page }) => {
  await page.route(/\.(m?js)(\?.*)?$/, (route) => route.abort());
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#menu');
  const button = page.locator('[data-component="toggle-button"].menu-fold-toggle').first();
  await button.scrollIntoViewIfNeeded();
  await expect(button).toBeVisible();
  const panel = page.locator(`[id="${await button.getAttribute('popovertarget')}"]`).first();
  await button.click();
  await expect.poll(() => panel.evaluate((el) => el.matches(':popover-open'))).toBe(true);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await page.screenshot({ path: 'test-results/shots/toggle-panel-menu-fold-no-script-open.png' });
});
