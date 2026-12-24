// The codeTabs component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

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
