// The fileDrop component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("fileDrop");

// A 1 x 1 PNG for the file drop.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

// A file the accept list refuses is listed in an Alert (danger, role="alert"); the chosen file goes in the list, and
// removing it with its button leaves the list without it, and the refused reasons go with the next change.
test('[test] file drop: a refused file shows in a danger Alert; removing a chosen file takes it off the list', async ({ page }) => {
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  mkdirSync('test-results/shots', { recursive: true });
  await page.goto('/#fileDrop');
  const root = page.locator('[data-component="file-drop"]').first();
  await root.scrollIntoViewIfNeeded();
  await root.locator('input[type="file"]').setInputFiles([
    { name: 'refused.txt', mimeType: 'text/plain', buffer: Buffer.from('no') },
    { name: 'kept.png', mimeType: 'image/png', buffer: PNG },
  ]);
  const alert = root.locator('[data-component="alert"][role="alert"]');
  await expect(alert).toBeVisible();
  await expect(alert).toHaveClass(/bg-danger/);
  await expect(alert).toContainText('refused.txt: not an accepted type');
  const chosen = root.locator('[aria-label="Chosen files"] > li');
  await expect(chosen).toHaveCount(1);
  await expect(chosen.first()).toContainText('kept.png');
  await root.locator('button[aria-label="Remove kept.png"]').click();
  await expect(root.locator('[aria-label="Chosen files"]')).toBeHidden();
  await expect(alert).toBeHidden();
  await root.screenshot({ path: 'test-results/shots/file-drop-refused-alert.png', animations: 'disabled' });
  expect(problems).toEqual([]);
});
