// The lazy setups of the forms, maps and theme kinds on the cases page (issue #1193, part of #1097), at 375, 768 and 1280
// (the three projects in playwright.config.mjs). Each kind does its basic step and asserts the state it reaches. Any
// console error or uncaught page error fails the test. A screenshot of each checked state goes to test-results/shots/.
// The page is the `npm run cases` server that playwright.config.mjs starts for this checkout (baseURL, on a free port),
// so a server another checkout runs on 4321 is never used. The test first checks the page was built from this
// checkout's HEAD, so it never passes against another checkout's server.
import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SHOTS = join(ROOT, 'test-results', 'shots');
const WIDTHS = [ 375, 768, 1280 ];
const head = execFileSync('git', [ 'rev-parse', '--short', 'HEAD' ], { cwd: ROOT, encoding: 'utf8' }).trim();
// A 1 x 1 PNG for the file drop.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

mkdirSync(SHOTS, { recursive: true });

// Opens the cases page and starts collecting its console errors and uncaught errors. Returns the list they go in.
const open = async (page) => {
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  await page.goto('/');
  await expect(page.getByText(/Built from commit/)).toContainText(`Built from commit ${head}.`);
  return errors;
};

// The element a kind's step runs on: the first of its kind, except the map. The page's first map has a placeholder Google
// key (AIza-example), which Google refuses with a console error, so the map step runs on the keyless map (the embed).
const KIND_SELECTOR = { map: '[data-component="map"]:not([data-key])' };

// The first element of a kind on the page, scrolled into view.
const first = async (page, kind) => {
  const root = page.locator(KIND_SELECTOR[kind] ?? `[data-component="${kind}"]`).first();
  await expect(root).toBeAttached({ timeout: 15000 });
  await root.scrollIntoViewIfNeeded();
  return root;
};

const shot = (kind, width) => join(SHOTS, `lazy-${kind}-${width}.png`);

// Each kind's basic step. It gets the page, the kind's first element and the viewport width, and asserts the state.
const steps = {
  // The map draws when it comes near the viewport (watchInView), so it is scrolled to first. Without a key the embed
  // frame is what it shows.
  map: async (page, root) => {
    await expect(root.locator('iframe').first()).toBeAttached({ timeout: 15000 });
    await expect(root.locator('iframe').first()).toHaveAttribute('src', /output=embed/);
  },
  // Choosing an image draws it in the list of chosen files.
  'file-drop': async (page, root) => {
    await root.locator('input[type="file"]').setInputFiles({ name: 'lazy-check.png', mimeType: 'image/png', buffer: PNG });
    await expect(root.locator('[aria-label="Chosen files"]')).toContainText('lazy-check.png');
  },
  // A press on "No" hides the box and keeps the answer in the marccent_consent cookie.
  consent: async (page, root) => {
    await expect(root).toBeVisible();
    await root.locator('[data-consent="no"]').click();
    await expect(root).toBeHidden();
    const cookie = (await page.context().cookies()).find((c) => c.name === 'marccent_consent');
    expect(cookie?.value).toBe('no');
  },
  // The calendar is shown as it is (no open step): its day buttons exist.
  calendar: async (page, root) => {
    const days = root.locator('button.calendar-day');
    await expect(days.first()).toBeVisible();
    expect(await days.count()).toBeGreaterThanOrEqual(28);
  },
  // Every date-time on the page shows its text.
  'date-time': async (page, root) => {
    const times = page.locator('[data-component="date-time"]');
    await expect.poll(async () => (await times.allTextContents()).every((t) => t.trim() !== ''), { timeout: 15000 }).toBe(true);
  },
  // A press on a swatch that is not in use puts it in use. At phone width the swatches sit in a panel behind a button.
  'palette-swatches': async (page, root) => {
    const swatch = root.locator('[data-palette][aria-pressed="false"]').first();
    await expect(swatch).toBeAttached({ timeout: 15000 });
    if (!(await swatch.isVisible())) await root.locator('[data-component="toggle-button"]').first().click();
    const palette = await swatch.getAttribute('data-palette');
    await swatch.click();
    await expect(root.locator(`[data-palette="${palette}"]`)).toHaveAttribute('aria-pressed', 'true');
  },
  // A press on a card's Use toggle that is not in use: the card shows In use, the heading names its design, and the
  // page's design style is the one picked.
  'design-cards': async (page, root) => {
    const use = root.locator('[data-name="use"][aria-pressed="false"]').first();
    await expect(use).toBeAttached({ timeout: 15000 });
    const design = await use.getAttribute('data-design');
    const heading = root.locator('h3').first();
    const before = await heading.textContent();
    await use.click();
    await expect(root.locator(`[data-name="use"][data-design="${design}"]`)).toHaveAttribute('aria-pressed', 'true');
    await expect(heading).not.toHaveText(before);
    await expect(page.locator('html')).toHaveAttribute('data-design', design);
  },
  // Changing the select picks that design style for the page.
  'design-select': async (page, root) => {
    const select = root.locator('select[data-design-select]');
    await expect(select).toBeAttached({ timeout: 15000 });
    // Moved to the top of the viewport first, clear of the cookie box that sits at the bottom. Wide, the select is in an
    // expand button whose label opens when it is hovered (hover-expand); narrow (phone), a palette-style button opens
    // a panel that holds it.
    await root.evaluate((el) => el.scrollIntoView({ block: 'start' }));
    const expand = root.locator('[data-component="expand-button"]').first();
    if (await expand.count()) await expand.hover();
    else await root.locator('[data-component="toggle-button"]').first().click();
    await expect(select).toBeVisible();
    const before = await select.inputValue();
    const next = await select.locator('option').evaluateAll((options, current) => options
      .map((o) => o.value).find((v) => v !== current && v !== 'none'), before);
    await select.selectOption(next);
    await expect(select).toHaveValue(next);
    await expect(page.locator('html')).toHaveAttribute('data-design', next);
  },
  // A press on a palette card's Use toggle that is not in use puts that palette in use.
  'palette-cards': async (page, root) => {
    // The consent box shows until the visitor answers it and is fixed to the bottom of a phone screen, where it can cover
    // a card. A visitor answers it first, so the step does too (a press on "No", as the consent step does).
    const box = page.locator('[data-component="consent"]').first();
    await expect(box).toBeVisible({ timeout: 15000 });
    await box.locator('[data-consent="no"]').click();
    await expect(box).toBeHidden();
    const use = root.locator('[data-component="toggle-button"][data-palette][aria-pressed="false"]').first();
    await expect(use).toBeAttached({ timeout: 15000 });
    const palette = await use.getAttribute('data-palette');
    // The cards are a carousel: Next moves it until this card's slide is in view. Swiper marks the slides in view with
    // swiper-slide-visible; a slide that has moved out of view is inert, so a click on its card can never land. The
    // root is scrolled into view first, on every step, since the page can move under the carousel while it loads.
    const inView = () => use.evaluate((el) => !!el.closest('.swiper-slide-visible'));
    const next = root.locator('[data-name="next"]').first();
    for (let slide = 0; slide < 15; slide++) {
      await root.scrollIntoViewIfNeeded();
      if (await inView()) break;
      await next.click();
    }
    await expect.poll(inView, { message: 'the palette card is in view' }).toBe(true);
    await use.click();
    await expect(root.locator(`[data-component="toggle-button"][data-palette="${palette}"]`)).toHaveAttribute('aria-pressed', 'true');
  },
  // The mini editor's mode toggle switches the page between light and dark.
  'mini-theme-editor': async (page, root) => {
    const mode = root.locator('[data-name="mode"]').first();
    await expect(mode).toBeAttached({ timeout: 15000 });
    const before = await page.locator('html').getAttribute('data-theme');
    await mode.click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', before);
    await expect(mode).toHaveAttribute('aria-pressed', before === 'dark' ? 'false' : 'true');
  },
  // A press on the rainbow toggle sets its pressed state.
  'rainbow-toggle': async (page, root) => {
    const toggle = root.locator('[data-name="rainbow"]');
    await expect(toggle).toBeAttached({ timeout: 15000 });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
  // A press on the mode toggle flips the page's data-theme (light or dark) and the toggle's pressed state.
  'mode-toggle': async (page, root) => {
    const toggle = root.locator('[data-name="mode"]');
    await expect(toggle).toBeAttached({ timeout: 15000 });
    const before = await page.locator('html').getAttribute('data-theme');
    await toggle.click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', before);
    await expect(toggle).toHaveAttribute('aria-pressed', before === 'dark' ? 'false' : 'true');
  },
  // A press on the glass toggle adds the glass class to the page, unless the design style is glass already.
  'glass-toggle': async (page, root) => {
    const toggle = root.locator('[data-name="glass"]');
    await expect(toggle).toBeAttached({ timeout: 15000 });
    await expect(toggle).toBeEnabled();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveClass(/\bglass\b/);
  },
  // Reset puts the page back: a glass press made first is undone.
  'theme-reset': async (page, root) => {
    const glass = page.locator('[data-component="glass-toggle"] [data-name="glass"]').first();
    await expect(glass).toBeAttached({ timeout: 15000 });
    await glass.click();
    await expect(page.locator('html')).toHaveClass(/\bglass\b/);
    await root.locator('[data-name="theme-reset"]').click();
    await expect(page.locator('html')).not.toHaveClass(/\bglass\b/);
    await expect(glass).toHaveAttribute('aria-pressed', 'false');
  },
};

for (const [ kind, step ] of Object.entries(steps)) {
  test(`[test] ${kind} does its basic step on the cases page`, async ({ page }) => {
    test.setTimeout(90000);
    const width = page.viewportSize().width;
    expect(WIDTHS).toContain(width);
    const errors = await open(page);
    const root = await first(page, kind);
    await step(page, root);
    await page.screenshot({ path: shot(kind, width) });
    expect(errors, 'console errors and uncaught page errors').toEqual([]);
  });
}
