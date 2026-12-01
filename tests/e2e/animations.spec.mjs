// The animations component (AnimPlayer): each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("animations");

// The player's Play buttons: pressing one makes its animation the stage's, and presses its own button.
test('anim player: a Play button picks its animation for the stage', async ({ page }) => {
  await page.goto('/#animations');
  const player = page.locator('section[id="animations"] [data-component="anim-player"]').first();
  await player.locator('[data-name="play"]').nth(1).click();
  await expect(player.locator(':scope > article [data-component="animation"]')).toHaveAttribute('data-name', 'wave');
  await expect(player.locator('[data-name="play"]').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(player.locator('[data-name="play"]').nth(0)).toHaveAttribute('aria-pressed', 'false');
});
