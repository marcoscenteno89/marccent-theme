// The date-time component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { expect, test } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

checkComponent("date-time");

// timeZone="auto" is the visitor's own zone: 18:30 UTC on 6 Nov 2026 is 11:30 AM in Boise (MST, UTC-7).
test.describe("date-time, visitor zone auto", () => {
  test.use({ timezoneId: "America/Boise" });
  test("[test] timeZone auto shows the visitor's zone", async ({ page }) => {
    await page.goto("/#date-time");
    const time = page.locator('time[data-time-zone="auto"]').first();
    await expect(time).toHaveAttribute("datetime", "2026-11-06T18:30:00Z");
    await expect(time).toHaveText(/^Nov 6, 2026, 11:30\s(AM|am)$/);
  });
});

// Single parts: each shows only its part, in a <time datetime> holding the same ISO value (value 2026-11-06T18:30:00-07:00, Boise).
for (const [show, text] of [["year", "2026"], ["month", "November"], ["weekday", "Friday"], ["day", "6"]]) {
  test(`[test] date-time single part ${show} shows only ${show}`, async ({ page }) => {
    await page.goto("/#date-time");
    const time = page.locator(`time[data-show="${show}"]`).first();
    await expect(time).toHaveAttribute("datetime", "2026-11-06T18:30:00-07:00");
    await expect(time).toHaveText(text);
  });
}
