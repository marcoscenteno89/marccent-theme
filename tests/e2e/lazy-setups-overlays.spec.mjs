// Browser checks for the lazy setups of the overlay and menu kinds, on the cases page at 375, 768 and 1280 px (#1191, part of #1097).
// Each kind does one basic step on its case and asserts the state it reaches. A test fails on any console error or uncaught
// page error on the page, and saves a screenshot of the state it checked to test-results/shots/lazy-<kind>-<width>.png.
// The page is the one `npm run cases` serves; set CASES_URL to point at another port (default http://localhost:4321/).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');
const BASE = (process.env.CASES_URL ?? 'http://localhost:4321/').replace(/\/?$/, '/');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
const WIDTHS = [ 375, 768, 1280 ];
const HEIGHT = 800;

const isPopoverOpen = (locator) => locator.evaluate((el) => el.matches(':popover-open'));

// One entry per kind. `act` does the one basic step; `assertOpen` checks the state the step reaches.
const KINDS = [
  {
    kind: 'modal',
    section: 'modal',
    act: async (section) => section.locator('[data-opens]').first().click(),
    assertOpen: async (section) => {
      await expect(section.locator('dialog[data-component="modal"]').first()).toHaveJSProperty('open', true);
    },
  },
  {
    kind: 'drawer',
    section: 'drawer',
    act: async (section) => section.locator('[data-opens]').first().click(),
    assertOpen: async (section) => {
      await expect(section.locator('dialog[data-component="drawer"]').first()).toHaveJSProperty('open', true);
    },
  },
  {
    kind: 'popover',
    section: 'popover',
    act: async (section) => section.locator('[popovertarget]').first().click(),
    assertOpen: async (section) => {
      const panel = section.locator('[data-component="popover"]').first();
      await expect(panel).toBeVisible();
      expect(await isPopoverOpen(panel), 'popover is open').toBe(true);
    },
  },
  {
    kind: 'menu',
    section: 'menu',
    act: async (section) => section.locator('details[data-component="menu-dropdown"] > summary').first().click(),
    assertOpen: async (section) => {
      await expect(section.locator('details[data-component="menu-dropdown"]').first()).toHaveJSProperty('open', true);
    },
  },
  {
    kind: 'toggle-button',
    section: 'toggleButton',
    act: async (section) => section.locator('[data-component="toggle-button"]').first().click(),
    assertOpen: async (section) => {
      await expect(section.locator('[data-component="toggle-button"]').first()).toHaveAttribute('aria-expanded', 'true');
    },
  },
  {
    // The menu's own toggle is hidden from 768 px up, so this kind uses the expand-button section, whose panel toggles show at every width.
    kind: 'toggle-panel',
    section: 'expandButton',
    act: async (section) => {
      const panel = section.locator('[data-component="toggle-panel"]').first();
      const id = await panel.getAttribute('id');
      await section.locator(`[popovertarget="${id}"]`).first().click();
    },
    assertOpen: async (section) => {
      const panel = section.locator('[data-component="toggle-panel"]').first();
      await expect(panel).toBeVisible();
      expect(await isPopoverOpen(panel), 'toggle panel is open').toBe(true);
    },
  },
  {
    kind: 'tooltip',
    section: 'tooltip',
    act: async (section) => section.locator('[aria-describedby]').first().hover(),
    assertOpen: async (section) => {
      const tip = section.locator('[data-component="tooltip"]').first();
      await expect(tip).toBeVisible();
      expect(await isPopoverOpen(tip), 'tooltip is shown').toBe(true);
    },
  },
  {
    kind: 'expand-button',
    section: 'expandButton',
    // Below 640 px every case is a toggle with its panel; from 768 px the short cases are wide rows and the long case stays a toggle.
    act: async (section, width) => {
      if (width < 640) {
        await expect(section.locator('[data-component="expand-button"][role="group"]')).toHaveCount(0);
      } else {
        await expect(section.locator('[data-component="expand-button"][role="group"]').first()).toBeVisible();
      }
      await section.locator('[data-component="toggle-button"][popovertarget]').first().click();
    },
    assertOpen: async (section) => {
      const panel = section.locator('[data-component="toggle-panel"]').first();
      await expect(panel).toBeVisible();
      expect(await isPopoverOpen(panel), 'expand panel is open').toBe(true);
    },
  },
];

for (const width of WIDTHS) {
  for (const { kind, section: sectionId, act, assertOpen } of KINDS) {
    test(`lazy ${kind} at ${width} px: its basic step reaches the open state, no console or page errors`, async ({ page }) => {
      mkdirSync(SHOTS, { recursive: true });
      await page.setViewportSize({ width, height: HEIGHT });

      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // Same as the generic cases checks: the placeholder map key is refused on purpose, so its script is answered by a double.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );

      await page.goto(`${BASE}#${sectionId}`);
      await page.evaluate(() => document.fonts.ready);
      const section = page.locator(`section[id="${sectionId}"]`).first();
      await expect(section).toBeAttached();
      await section.scrollIntoViewIfNeeded();

      await act(section, width);
      await assertOpen(section);

      // No horizontal scroll at this width (the width rule, docs/TESTING.md section 2).
      const scroll = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(scroll.scroll, `horizontal scroll: scrollWidth ${scroll.scroll} > clientWidth ${scroll.client}`).toBeLessThanOrEqual(scroll.client);

      await page.screenshot({ path: join(SHOTS, `lazy-${kind}-${width}.png`) });
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }
}
