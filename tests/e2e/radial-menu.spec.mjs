// The radialMenu component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const SHOTS = join(process.cwd(), "test-results/shots");

checkComponent("radialMenu");

// APG Menu Button pattern: Enter or Space on the button opens the menu; Escape closes it and returns focus to the button.
test('apg menu-button: Enter and Space open the menu, Escape closes it and returns focus to the button', async ({ page }) => {
  await page.goto('/#radialMenu');
  const ring = page.locator('section[id="radialMenu"] [data-component="radial-menu"]').first();
  const toggle = ring.locator(':scope > [data-name="toggle"]');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

// APG Menu Button pattern: ArrowDown on the closed button opens the menu and moves focus to its first item.
test('apg menu-button: ArrowDown on the closed button opens the menu and focuses the first item', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('/#radialMenu');
  const ring = page.locator('section[id="radialMenu"] [data-component="radial-menu"]').first();
  const toggle = ring.locator(':scope > [data-name="toggle"]');
  const first = ring.locator(':scope > [data-component="radial-menu-item"]').first();
  await toggle.focus();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('ArrowDown');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toBeFocused();
  await mkdir(SHOTS, { recursive: true });
  await ring.screenshot({ path: join(SHOTS, 'radial-menu-arrow-down.png') });
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  expect(errors).toEqual([]);
});
