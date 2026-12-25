// The toast component: each of its cases at three widths, in light and dark, and the Show toast button adds a toast.
import { test, expect } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine.
test.setTimeout(120000);
checkComponent("toast");

test("the Show toast button adds a toast to the stack", async ({ page }) => {
  await page.goto("/#toast");
  const section = page.locator('section[id="toast"]');
  await section.locator('[data-name="show-toast"]').first().click();
  await expect(page.locator('[data-component="toasts"]')).toContainText("Saved", { timeout: 10000 });
});
