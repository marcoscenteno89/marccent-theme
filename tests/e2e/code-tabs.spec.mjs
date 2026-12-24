// The codeTabs component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine
// (the same limit as clock.spec.mjs; the default 30 s is too short when the machine is busy).
test.setTimeout(120000);
checkComponent("codeTabs");

// Issue #699: picking a tab shows that language's code panel, and only that one. The CSS and JS tabs of the
// "HTML, CSS and JS" case used to show an empty box, because only the HTML panel was in the markup.
test('code tabs: each tab shows its own code panel, one at a time (click and arrow keys)', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#codeTabs');
  const box = page.locator('section[id="codeTabs"] [data-component="tab-bar"]').first();
  const tabs = box.getByRole('tab');
  const panels = box.locator(':scope > [role="tabpanel"]');
  const languages = [ 'html', 'css', 'js' ];

  // The markup holds one panel per tab (hidden on the inactive ones).
  await expect(panels).toHaveCount(3);

  // Exactly one panel is visible, and it is the selected tab's language.
  const expectPicked = async (index) => {
    await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true');
    await expect(panels.nth(index)).toBeVisible();
    await expect(panels.nth(index).locator('[data-component="code"]')).toHaveAttribute('data-language', languages[index]);
    await expect(box.locator(':scope > [role="tabpanel"]:visible')).toHaveCount(1);
    // The code panel has height: not an empty box under the tab bar.
    const height = await panels.nth(index).evaluate((el) => el.getBoundingClientRect().height);
    expect(height, `panel ${languages[index]} height`).toBeGreaterThan(50);
    await panels.nth(index).page().locator('section[id="codeTabs"]').screenshot({
      path: `test-results/shots/code-tabs-pick-${languages[index]}-${testInfo.project.name}.png`,
    });
  };

  // Click each tab: HTML, then CSS, then JS.
  for (const index of [ 0, 1, 2 ]) {
    await tabs.nth(index).click();
    await expectPicked(index);
  }

  // Keyboard: from JS, Left goes to CSS and shows the CSS panel.
  await tabs.nth(2).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.nth(1)).toBeFocused();
  await expectPicked(1);

  expect(errors, errors.join('\n')).toEqual([]);
});

// The bar under the tabs is one tab wide (1 over the tab count) and slides under the picked tab. Passing: its width is a
// tab's width, and after a click its left edge is that tab's left edge.
test('code tabs: the indicator is one tab wide and moves under the picked tab', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#codeTabs');
  const box = page.locator('section[id="codeTabs"] [data-component="tab-bar"]').first();
  const tabs = box.getByRole('tab');
  const indicator = box.locator('.code-tabs-indicator');
  const left = (locator) => locator.evaluate((el) => el.getBoundingClientRect().left);
  const width = (locator) => locator.evaluate((el) => el.getBoundingClientRect().width);

  expect(Math.abs((await width(indicator)) - (await width(tabs.nth(0))))).toBeLessThan(1);
  await tabs.nth(1).click();
  // The bar slides over its transition (--duration-slow, with an overshoot), so wait for it to settle: 15 s, as the machine can be busy.
  await expect.poll(async () => Math.abs((await left(indicator)) - (await left(tabs.nth(1)))), { timeout: 15000 }).toBeLessThan(1);
  await box.screenshot({ path: `test-results/shots/code-tabs-indicator-${testInfo.project.name}.png` });

  expect(errors, errors.join('\n')).toEqual([]);
});
