// The theme editor and the mini theme editor (task 098) on the cases page: both render with a theme, so no loading
// spinner is left in either, and the palette cards and the mini editor's squares hold their buttons.
import { test, expect } from '@playwright/test';

test.setTimeout(90000);

test('[test] the theme editor and the mini theme editor render with a theme, not spinners', async ({ page }) => {
  await page.goto('/#themeEditor');
  const full = page.locator('section[id="themeEditor"] [data-component="theme-editor"]').first();
  const mini = page.locator('section[id="miniEditor"] [data-component="mini-theme-editor"]').first();

  await expect(full.locator('[data-component="palette-cards"] [data-palette]').first()).toBeAttached({ timeout: 10000 });
  await expect(mini.locator('[data-palette]').first()).toBeAttached({ timeout: 10000 });

  await expect(full.locator('.spinner')).toHaveCount(0, { timeout: 10000 });
  // The mode, glass and reset buttons keep the React className (hover-expand), in both editors where they are.
  for (const kind of [ 'mode-toggle', 'glass-toggle', 'theme-reset' ]) {
    await expect(full.locator(`[data-component="${kind}"] button`)).toHaveClass(/\bhover-expand\b/);
  }
  await expect(mini.locator('[data-component="mode-toggle"] button')).toHaveClass(/\bhover-expand\b/);
  await expect(mini.locator('.spinner')).toHaveCount(0, { timeout: 10000 });
});
