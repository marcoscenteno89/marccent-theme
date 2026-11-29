// The modal component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("modal");

// APG Dialog (modal) pattern: showing the dialog moves focus into it, Tab stays inside it, Escape closes it.
test('apg dialog: focus moves in on open, Tab stays inside, Escape closes', async ({ page }) => {
  await page.goto('/#modal');
  const dialog = page.locator('section[id="modal"] dialog[data-component="modal"]').first();
  await dialog.evaluate((d) => d.showModal());
  await expect(dialog).toHaveJSProperty('open', true);
  const inside = () => dialog.evaluate((d) => d.contains(document.activeElement));
  expect(await inside()).toBe(true);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab');
    expect(await inside(), `focus left the dialog after Tab ${i + 1}`).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveJSProperty('open', false);
});
