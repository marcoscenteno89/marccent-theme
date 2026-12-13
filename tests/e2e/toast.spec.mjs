// The toast component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("toast");

// Toasts (core/toasts.js, task 015): the case's "Show toast" button adds a toast, and the toast shows its message.
test('toast: the Show toast button adds a toast that shows its message', async ({ page }) => {
  await page.goto('/#toast');
  const article = page.locator('section[id="toast"] > article').first();
  await article.getByRole('button', { name: 'Show toast' }).click();
  await expect(page.locator('[data-component="toasts"] [data-component="toast"]', { hasText: 'Hello from the toast case' })).toBeVisible();
});
