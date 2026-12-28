// The layout component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

checkComponent("layout");

// The honeycomb flip is CSS (styles/hovers.css, HEX FLIP): hover and keyboard focus turn it. The turn is read from the
// DOM as the computed transform's matrix: the first column's cosine (m11) is 1 at rest and -1 once turned 180 degrees.
const flipCos = (locator) => locator.evaluate((el) => {
  const { transform } = getComputedStyle(el); // e.g. "matrix3d(a, b, …)": the numbers inside the brackets
  return Number(transform.slice(transform.indexOf("(") + 1, -1).split(",")[0]);
});

test.describe("layout, honeycomb flip", () => {
  test("[test] the first honeycomb turns on hover and shows its back face", async ({ page }) => {
    await page.goto("/#layout");
    const article = page.locator('section[id="layout"] > article').nth(0);
    await expect(article).toBeVisible();
    const flip = article.locator('[data-component="hex-flip"]').first();
    await expect(flip).toBeVisible();

    expect(await flipCos(flip), "at rest the honeycomb faces the visitor").toBeCloseTo(1, 5);
    await flip.hover();
    // The turn is a transition (--duration-slow): poll until it has finished, not read it mid-turn.
    await expect.poll(() => flipCos(flip), "hovered: the honeycomb has turned 180 degrees").toBeCloseTo(-1, 2);
  });

  test("[test] the first honeycomb turns on keyboard focus", async ({ page }) => {
    await page.goto("/#layout");
    const article = page.locator('section[id="layout"] > article').nth(0);
    const flip = article.locator('[data-component="hex-flip"]').first();
    await expect(flip).toBeVisible();

    expect(await flipCos(flip), "at rest, before focus").toBeCloseTo(1, 5);
    await flip.focus();
    const focusVisible = await flip.evaluate((el) => el.matches(":focus-visible"));
    expect(focusVisible, "the honeycomb takes keyboard focus (focus-visible)").toBe(true);
    await expect.poll(() => flipCos(flip), "focused: the honeycomb has turned 180 degrees").toBeCloseTo(-1, 2);
  });
});
