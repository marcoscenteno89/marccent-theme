// The plain-JS theme toggles (core/theme-toggles.js, task 076) take their element's own class (data-class), as the React
// components take className: the mode, glass and reset buttons on the cases page carry hover-expand, and the rainbow
// toggle, which has no class of its own, does not.
import { test, expect } from '@playwright/test';

test.setTimeout(90000);

test('[test] mode, glass and reset carry hover-expand; rainbow does not', async ({ page }) => {
  await page.goto('/#toggles');
  const section = page.locator('section[id="toggles"]');
  await expect(section.locator('[data-component="mode-toggle"] button')).toBeAttached({ timeout: 10000 });

  for (const kind of [ 'mode-toggle', 'glass-toggle' ]) {
    await expect(section.locator(`[data-component="${kind}"] button`)).toHaveClass(/\bhover-expand\b/);
  }
  await expect(section.locator('[data-component="theme-reset"] button')).toHaveClass(/\bhover-expand\b/);
  await expect(section.locator('[data-component="rainbow-toggle"] button')).not.toHaveClass(/\bhover-expand\b/);
});
