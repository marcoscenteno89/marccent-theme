// The codeTabs component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine
// (the same limit as clock.spec.mjs; the default 30 s is too short when the machine is busy).
test.setTimeout(120000);
checkComponent("codeTabs");

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SHOTS = join(ROOT, "test-results/shots");
const cases = JSON.parse(readFileSync(join(ROOT, "markup/cases.json"), "utf8"));
const { value } = cases.codeTabs[0].fields;

// An edit in one language's editor announces the whole value on the box: that language's new code, the others as they were.
test("[test] an edit in the CSS editor fires marccent:change with { html, css, js }", async ({ page }, testInfo) => {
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

// Issue #699: picking a tab shows that language's code panel, and only that one. The CSS and JS tabs of the
// "HTML, CSS and JS" case used to show an empty box, because only the HTML panel was in the markup.
test('[test] code tabs: each tab shows its own code panel, one at a time (click and arrow keys)', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#codeTabs');
  const box = page.locator('section[id="codeTabs"] [data-component~="tab-bar"]').first();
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

// The bar under the tabs is one tab wide (1 over the tab count) and slides under the picked tab. Passing: its width is a
// tab's width, and after a click its left edge is that tab's left edge.
test('[test] code tabs: the indicator is one tab wide and moves under the picked tab', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#codeTabs');
  const box = page.locator('section[id="codeTabs"] [data-component~="tab-bar"]').first();
  const tabs = box.getByRole('tab');
  const indicator = box.locator('.code-tabs-indicator');
  const left = (locator) => locator.evaluate((el) => el.getBoundingClientRect().left);
  const width = (locator) => locator.evaluate((el) => el.getBoundingClientRect().width);

  expect(Math.abs((await width(indicator)) - (await width(tabs.nth(0))))).toBeLessThan(1);
  await tabs.nth(1).click();
  // The bar slides over its transition (--duration-slow, with an overshoot), so wait for it to settle: 15 s, as the machine can be busy.
  await expect.poll(async () => Math.abs((await left(indicator)) - (await left(tabs.nth(1)))), { timeout: 15000 }).toBeLessThan(1);
  await box.screenshot({ path: `test-results/shots/code-tabs-indicator-${testInfo.project.name}.png` });

  expect(errors, errors.join('\n')).toEqual([]);
});
