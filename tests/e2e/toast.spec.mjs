// The toast component: each of its cases at three widths, in light and dark, and the Show toast button adds a toast.
// Tones: a toast takes the same classes as an Alert of that tone (bg-<tone>), so its fill and text match the Alert's
// in light and dark, and the header stays readable on each fill.
import { test, expect } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine.
test.setTimeout(120000);
checkComponent("toast");

test("[test] the Show toast button adds a toast to the stack", async ({ page }) => {
  await page.goto("/#toast");
  const section = page.locator('section[id="toast"]');
  await section.locator('[data-name="show-toast"]').first().click();
  await expect(page.locator('[data-component="toasts"]')).toContainText("Saved", { timeout: 10000 });
});

const TONES = [ "primary", "secondary", "success", "danger", "info" ];
const SHOTS = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "test-results", "shots");

// Computed colors of an element, as the browser resolves them (rgb or color() strings).
const paintOf = (locator) => locator.evaluate((el) => {
  const style = getComputedStyle(el);
  return { background: style.backgroundColor, color: style.color };
});

// WCAG contrast ratio of two colors, read as pixels so color-mix() and alpha come out resolved.
const contrastOf = (page, textColor, backgroundColor) => page.evaluate(([ text, bg ]) => {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const pixel = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    return [ ...ctx.getImageData(0, 0, 1, 1).data ];
  };
  const lum = ([ r, g, b ]) => {
    const [ R, G, B ] = [ r, g, b ].map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  };
  const a = pixel(bg);
  const t = pixel(text);
  const [ hi, lo ] = [ lum(a), lum(t) ].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}, [ textColor, backgroundColor ]);

for (const scheme of [ "light", "dark" ]) {
  test.describe(`toast tones match Alert, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test(`[test] each tone's fill and text equal an Alert's, and the text reads on it (${scheme})`, async ({ page }) => {
      const errors = [];
      page.on("console", (message) => { if (message.type() === "error") errors.push(`console: ${message.text()}`); });
      page.on("pageerror", (error) => errors.push(`page error: ${error.message}`));
      mkdirSync(SHOTS, { recursive: true });
      // The cases page loads the placeholder Maps key's script: answer it with the refusal the way Google does, as
      // support/check-component.mjs does (docs/TESTING.md section 3a).
      await page.route(
        (url) => url.href.startsWith("https://maps.googleapis.com/maps/api/js?key=AIza-example"),
        (route) => route.fulfill({ contentType: "text/javascript", body: "window.gm_authFailure && window.gm_authFailure();" }),
      );

      await page.goto("/#toast");
      await page.evaluate(() => document.fonts.ready);
      const trigger = page.locator('section[id="toast"] [data-name="show-toast"]').first();
      const stack = page.locator('[data-component="toasts"]');

      for (const tone of TONES) {
        await trigger.evaluate((el, value) => { el.dataset.tone = value; }, tone);
        await trigger.click();
        const toast = stack.locator('[data-component="toast"]').last();
        await expect(toast).toBeVisible();

        // An Alert of the same tone, built from the same classes (scripts/markup-renderers/overlays.mjs), next to the stack.
        const probe = await page.evaluate((value) => {
          const alert = document.createElement("div");
          alert.dataset.component = "alert";
          alert.className = `pad border round bg-${value}`;
          alert.textContent = "probe";
          document.body.append(alert);
          return true;
        }, tone);
        expect(probe).toBe(true);
        const alert = page.locator('[data-component="alert"]').last();
        const want = await paintOf(alert);
        const got = await paintOf(toast);
        expect(got, `${tone}: toast fill and text`).toEqual({ background: want.background, color: want.color });

        // The message text reads on the fill (WCAG AA, 4.5:1).
        const message = await toast.locator(".pad.text-break").evaluate((el) => getComputedStyle(el).color);
        const bodyRatio = await contrastOf(page, message, got.background);
        expect(bodyRatio, `${tone}: message contrast`).toBeGreaterThanOrEqual(4.5);

        // The header's effective background is its own tint over the fill; its muted title must read on that.
        const header = toast.locator(":scope > .header");
        const headerBg = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
        const headerColor = await header.evaluate((el) => getComputedStyle(el).color);
        const headerEffective = await page.evaluate(([ fill, over ]) => {
          const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
          ctx.fillStyle = fill; ctx.fillRect(0, 0, 1, 1);
          ctx.fillStyle = over; ctx.fillRect(0, 0, 1, 1);
          const [ r, g, b ] = ctx.getImageData(0, 0, 1, 1).data;
          return `rgb(${r}, ${g}, ${b})`;
        }, [ got.background, headerBg ]);
        const headerRatio = await contrastOf(page, headerColor, headerEffective);
        expect(headerRatio, `${tone}: header contrast`).toBeGreaterThanOrEqual(4.5);

        await toast.screenshot({ path: join(SHOTS, `toast-tone-${tone}-${scheme}.png`), animations: "disabled" });
        await alert.evaluate((el) => el.remove());
      }

      expect(errors, errors.join("\n")).toEqual([]);
    });
  });
}
