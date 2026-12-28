// The sidebar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("sidebar");
checkTouchTargets("sidebar", [ "a brand and links, one with a dropdown" ]);

// The collapse button is a Toggle button: a click collapses the sidebar, the state survives a reload, Escape doesn't
// change it, and a state saved the old way ("1" under marccent-sidebar-collapsed) still counts. Passing: the sidebar
// has the class "collapsed" exactly when the button's aria-expanded is "false", and the page raises no console or page error.
const SHOTS = 'test-results/shots';
test.describe('sidebar collapse', () => {
  test.beforeEach(() => mkdirSync(SHOTS, { recursive: true }));

  test('collapse, reload, still collapsed; Escape changes nothing', async ({ page }, testInfo) => {
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    const width = testInfo.project.name;

    await page.goto('/#sidebar');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const sidebar = page.locator('section[id="sidebar"] aside[data-component="sidebar"]').first();
    const button = sidebar.locator('[data-collapse]');
    await expect(sidebar).toBeVisible();
    await expect(button).toHaveAttribute('data-component', 'toggle-button');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(sidebar).not.toHaveClass(/collapsed/);
    await page.screenshot({ path: `${SHOTS}/sidebar-collapse-${width}-expanded.png` });

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAttribute('aria-label', 'Expand sidebar');
    await expect(sidebar).toHaveClass(/collapsed/);
    await page.screenshot({ path: `${SHOTS}/sidebar-collapse-${width}-collapsed.png` });

    await page.reload();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveClass(/collapsed/);

    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveClass(/collapsed/);

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(sidebar).not.toHaveClass(/collapsed/);

    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('a state saved the old way ("1") still collapses the sidebar until it is toggled', async ({ page }, testInfo) => {
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    const width = testInfo.project.name;

    await page.goto('/#sidebar');
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('marccent-sidebar-collapsed', '1');
    });
    await page.reload();
    const sidebar = page.locator('section[id="sidebar"] aside[data-component="sidebar"]').first();
    const button = sidebar.locator('[data-collapse]');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(sidebar).toHaveClass(/collapsed/);
    await page.screenshot({ path: `${SHOTS}/sidebar-collapse-${width}-legacy.png` });

    // Still counts after a reload (the old value has no expiry, so it isn't dropped).
    await page.reload();
    await expect(sidebar).toHaveClass(/collapsed/);

    await button.click();
    await expect(sidebar).not.toHaveClass(/collapsed/);
    expect(await page.evaluate(() => localStorage.getItem('marccent-sidebar-collapsed'))).toBeNull();

    expect(errors, errors.join('\n')).toEqual([]);
  });
});
