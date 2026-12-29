// The countdown component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { expect, test } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

checkComponent("countdown");

// countdown-done: the "from 1" case (markup/cases.json) counts 1, then 0, then fires the event once on its element.
// The listener is set before the page loads, so the event can't be missed.
test("[test] countdown-done fires once on the element after 0 has shown", async ({ page }) => {
  await page.addInitScript(() => {
    window.countdownDone = [];
    document.addEventListener("countdown-done", (event) => {
      window.countdownDone.push({ from: event.target.dataset.from, tag: event.target.tagName });
    });
  });
  await page.goto("/#countdown");
  const article = page.locator('section[id="countdown"] > article').nth(1);
  await expect(article).toBeVisible();
  await page.waitForFunction(() => window.countdownDone.some((event) => event.from === "1"), null, { timeout: 15000 });
  await page.waitForTimeout(2500); // long enough for a second event from the same countdown to show up
  const fired = await page.evaluate(() => window.countdownDone.filter((event) => event.from === "1"));
  expect(fired).toEqual([{ from: "1", tag: "DIV" }]);
});
