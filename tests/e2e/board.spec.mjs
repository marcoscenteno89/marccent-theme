// The board component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("board");

// The gap is a gap class from the settings (gap-xs in the case): it sets a real gap between the cells, and all nine cells render.
test('[test] board: the gap class sets the space between cells; every cell renders', async ({ page }) => {
  await page.goto('/#board');
  const board = page.locator('section[id="board"] [data-component="board"]').first();
  await expect(board).toHaveClass(/gap-xs/);
  await expect(board.locator(':scope > button')).toHaveCount(9);
  const gap = await board.evaluate((el) => parseFloat(getComputedStyle(el).rowGap));
  expect(gap).toBeGreaterThan(0);
});
