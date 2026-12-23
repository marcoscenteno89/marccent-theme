// The tabBar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tabBar");

// APG Tabs pattern: Left and Right arrows move between tabs and wrap at the ends. Home and End are optional in APG, not tested.
test('apg tabs: arrow keys move between tabs and wrap at the ends', async ({ page }) => {
  await page.goto('/#tabBar');
  const tabs = page.locator('section[id="tabBar"] [data-component="tab-bar"]').first().getByRole('tab');
  await tabs.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(2)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.nth(2)).toBeFocused();
});

// Issue #699: a click on a tab shows its panel and hides the others. Every panel is in the markup (hidden on the inactive
// ones), so the panel for each picked tab must show: never an empty box under the tab bar.
test('tab bar: a click shows that tab\'s panel, and only one panel is visible', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#tabBar');
  const box = page.locator('section[id="tabBar"] [data-component="tab-bar"]').first();
  const tabs = box.getByRole('tab');
  const panels = box.locator(':scope > [role="tabpanel"]');
  await expect(panels).toHaveCount(3);

  for (const index of [ 1, 2, 0 ]) {
    await tabs.nth(index).click();
    await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true');
    await expect(panels.nth(index)).toBeVisible();
    await expect(box.locator(':scope > [role="tabpanel"]:visible')).toHaveCount(1);
    const height = await panels.nth(index).evaluate((el) => el.getBoundingClientRect().height);
    expect(height, `panel ${index + 1} height`).toBeGreaterThan(10);
    await page.locator('section[id="tabBar"]').screenshot({
      path: `test-results/shots/tab-bar-pick-${index + 1}-${testInfo.project.name}.png`,
    });
  }

  expect(errors, errors.join('\n')).toEqual([]);
});
