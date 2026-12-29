// The tabBar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("tabBar");

// APG Tabs pattern: Left and Right arrows move between tabs and wrap at the ends. Home and End are optional in APG, not tested.
test('[test] apg tabs: arrow keys move between tabs and wrap at the ends', async ({ page }) => {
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
test('[test] tab bar: a click shows that tab\'s panel, and only one panel is visible', async ({ page }, testInfo) => {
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

// The gradient bar under the tabs is one tab wide and slides under the picked tab (the same bar as Code tabs'). Passing:
// its width is a tab's width, and after picking tab 2 its left edge is tab 2's left edge.
test('[test] tab bar: the indicator is one tab wide and moves under the picked tab', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#tabBar');
  const box = page.locator('section[id="tabBar"] [data-component="tab-bar"]').first();
  const tabs = box.getByRole('tab');
  const indicator = box.locator('.code-tabs-indicator');
  const left = (locator) => locator.evaluate((el) => el.getBoundingClientRect().left);
  const width = (locator) => locator.evaluate((el) => el.getBoundingClientRect().width);

  expect(Math.abs((await width(indicator)) - (await width(tabs.nth(0))))).toBeLessThan(1);
  await tabs.nth(1).click();
  // The bar slides over its transition (--duration-slow, with an overshoot), so wait for it to settle: 15 s, as the machine can be busy.
  await expect.poll(async () => Math.abs((await left(indicator)) - (await left(tabs.nth(1)))), { timeout: 15000 }).toBeLessThan(1);
  await page.locator('section[id="tabBar"]').screenshot({
    path: `test-results/shots/tab-bar-indicator-${testInfo.project.name}.png`,
  });

  expect(errors, errors.join('\n')).toEqual([]);
});
