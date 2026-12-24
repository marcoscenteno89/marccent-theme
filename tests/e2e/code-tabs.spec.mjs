// The codeTabs component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkComponent } from "./support/check-component.mjs";

checkComponent("codeTabs");

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SHOTS = join(ROOT, "test-results/shots");
const cases = JSON.parse(readFileSync(join(ROOT, "markup/cases.json"), "utf8"));
const { value } = cases.codeTabs[0].fields;

// An edit in one language's editor announces the whole value on the box: that language's new code, the others as they were.
test("an edit in the CSS editor fires marccent:change with { html, css, js }", async ({ page }, testInfo) => {
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`page error: ${error.message}`));

  await page.goto("/#codeTabs");
  await page.evaluate(() => document.fonts.ready);
  const box = page.locator('section[id="codeTabs"] [data-component~="code-tabs"]').first();
  await expect(box).toBeVisible();

  // Markup gap, not a fault of core/code-tabs.js: the cases page renders each editor as <pre> with no textarea, and the
  // Code setup reports edits only through a textarea. The test supplies one per language, holding that editor's code,
  // so an edit can be typed the way a page with a textarea would give it.
  // The text is the case's value for each language: the Code setup may already have replaced the <pre> with its editor.
  await box.evaluate((el, code) => {
    for (const editor of el.querySelectorAll('[data-component="code"][data-language]')) {
      const field = document.createElement("textarea");
      field.name = `code-${editor.dataset.language}`;
      field.value = code[editor.dataset.language] ?? "";
      editor.append(field);
    }
  }, value);

  await page.evaluate(() => {
    window.__codeTabsDetails = [];
    document.querySelector('[data-component~="code-tabs"]').addEventListener("marccent:change", (event) => {
      window.__codeTabsDetails.push(event.detail);
    });
  });

  await box.getByRole("tab", { name: "CSS", exact: true }).click();
  const css = box.locator('[data-component="code"][data-language="css"] textarea');
  await css.fill("p { color: blue; }");

  const details = await page.evaluate(() => window.__codeTabsDetails);
  expect(details.length, "marccent:change fired once for one edit").toBe(1);
  expect(details[0]).toEqual({
    html: value.html,
    css: "p { color: blue; }",
    js: value.js,
  });

  mkdirSync(SHOTS, { recursive: true });
  await box.screenshot({ path: join(SHOTS, `code-tabs-edit-css-${testInfo.project.name}.png`) });
  expect(errors, errors.join("\n")).toEqual([]);
});
