/*
 * The lazy setups of the data and motion kinds on the cases page, at 375, 768 and 1280 (issue #1192, part of #1097).
 * For each kind, the first case's element with that data-component must show that its setup ran: a state the setup
 * writes (a drawn svg, a pager's count, a Swiper's class, a tag added on Enter) or one it changes on an action. Each
 * check asserts the state it waits for, never a fixed delay. A test fails on any console error or uncaught page error.
 * Screenshots: test-results/shots/lazy-<kind>-<width>.png.
 *
 * The page is `npm run cases` (port 4321 by default). A local run on another port sets CASES_URL, e.g.
 * CASES_URL=http://localhost:4341/ npx playwright test 'tests/e2e/lazy-setups-data.spec.mjs' --trace off
 */
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');
const CASES_URL = process.env.CASES_URL ?? 'http://localhost:4321/';
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

// The three widths, each with the Playwright project of the same name (playwright.config.mjs).
const WIDTHS = [
  { width: 375, height: 812, project: 'phone' },
  { width: 768, height: 1024, project: 'tablet' },
  { width: 1280, height: 800, project: 'desktop' },
];

// Each kind: the cases-page section it is in (its key in markup/reference.json, as the section's id), the case it is
// checked in (`index`, 0 unless given), an optional `beforeLoad(page)` run before the page loads, and the check. Inside a
// case, the check takes the kind's first element.
const KINDS = {
  'data-table': {
    section: 'dataTable',
    async check({ article, page }) {
      // The setup draws the status line and inserts the page's pager (a nav with data-component="pagination").
      await expect(article.locator('[aria-live]').first()).toHaveText(/^Showing \d+\D+\d+ of \d+$/);
      await expect(article.locator('nav[data-component="pagination"]')).toHaveCount(1);
      // A sortable header's button sets aria-sort on its column.
      await article.locator('th [data-sort]').first().click();
      await expect(article.locator('th[aria-sort]')).toHaveCount(1);
    },
  },
  pagination: {
    section: 'pagination',
    async check({ article }) {
      const nav = article.locator('[data-component="pagination"]').first();
      // The setup marks the current page, then moves the mark when Next is pressed.
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('data-page', '2');
      await nav.locator('[aria-label="Next page"]').click();
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('data-page', '3');
    },
  },
  'slider-pager': {
    section: 'sliderPager',
    async check({ article }) {
      const pager = article.locator('[data-component="slider-pager"]').first();
      // The setup writes the position as "n / count" once the Swiper it pages is up.
      await expect(pager.locator('span').first()).toHaveText(/^1 \/ \d+$/);
      await pager.locator('[data-name="next"]').click();
      await expect(pager.locator('span').first()).toHaveText(/^2 \/ \d+$/);
    },
  },
  carousel: {
    section: 'carousel',
    async check({ article }) {
      const carousel = article.locator('[data-component="carousel"]').first();
      // The setup loads Swiper, which initializes the slides and marks the carousel as run by the script.
      await expect(carousel).toHaveAttribute('data-pager', 'positions');
      await expect(carousel.locator('.swiper').first()).toHaveClass(/swiper-initialized/);
      const pager = carousel.locator(':scope > [data-component="slider-pager"]');
      const count = pager.locator('span').first();
      await expect(count).toHaveText(/^1 \/ \d+$/);
      // At 1280 every slide fits, so there is one position and Next is off; otherwise Next moves to position 2.
      const positions = Number((await count.textContent()).split('/')[1]);
      if (positions > 1) {
        await pager.locator('[data-name="next"]').click();
        await expect(count).toHaveText(/^2 \/ \d+$/);
      } else {
        await expect(pager.locator('[data-name="next"]')).toBeDisabled();
      }
    },
  },
  'tag-input': {
    section: 'tagInput',
    async check({ article }) {
      const root = article.locator('[data-component="tag-input"]').first();
      const entry = root.locator('[data-tag-entry="true"]');
      await entry.fill('Roofing');
      await entry.press('Enter');
      // The typed text becomes a tag (a list item with data-component="tag") and the entry is cleared.
      await expect(root.locator('[data-tags] > li[data-component="tag"]')).toHaveCount(1);
      await expect(root.locator('[data-tags] > li[data-component="tag"]')).toContainText('Roofing');
      await expect(entry).toHaveValue('');
    },
  },
  'count-up': {
    section: 'countUp',
    async check({ article, page }) {
      const el = article.locator('[data-component="count-up"]').first();
      // Record every text the element shows from now on. It counts up only once it scrolls into view, so the recorded
      // values must include one before the final number, and the element must end on the final number.
      await el.evaluate((node) => {
        window.__countUpSeen = [ node.textContent ];
        new MutationObserver(() => window.__countUpSeen.push(node.textContent))
          .observe(node, { childList: true, characterData: true, subtree: true });
      });
      await el.scrollIntoViewIfNeeded();
      await expect(el).toHaveText('9,400+');
      await expect.poll(() => page.evaluate(() => window.__countUpSeen.some((text) => text !== '9,400+'))).toBe(true);
    },
  },
  counter: {
    section: 'counter',
    // The stopwatch is the section's second case.
    index: 1,
    async check({ article }) {
      // The second case is a stopwatch: its Start button starts the counter, which then shows time.
      const stopwatch = article.locator('[data-component="stopwatch"]').first();
      const readout = stopwatch.locator('[data-component="counter"] span');
      await expect(readout).toHaveText('00:00:00.00');
      await stopwatch.locator('button').first().click();
      await expect(readout).not.toHaveText('00:00:00.00');
    },
  },
  clock: {
    section: 'clock',
    async check({ article }) {
      // The clock ticks only while it is on screen, so it is scrolled to first.
      const el = article.locator('[data-component="clock"]').first();
      await el.scrollIntoViewIfNeeded();
      await expect(el).toHaveText(/^\d{1,2}:\d{2}:\d{2} (AM|PM)$/);
    },
  },
  parallax: {
    section: 'parallax',
    async check({ article, page }) {
      // The setup moves the box by a translate that follows the scroll: the offset changes when the page scrolls.
      const el = article.locator('[data-component="parallax"]').first();
      const before = await el.evaluate((node) => node.style.translate);
      expect(before, 'the setup sets a translate').toMatch(/px/);
      await el.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, 1));
      await expect.poll(() => el.evaluate((node) => node.style.translate)).not.toBe(before);
    },
  },
  radar: {
    section: 'radar',
    // The markup carries the value shape's points already, so they are blanked as the page loads: a shape that is
    // drawn after that was drawn by the setup (core/radar.js), not by the markup.
    beforeLoad: (page) => page.addInitScript(() => {
      new MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.classList?.contains('radar-area')) node.setAttribute('points', '0,0 0,0 0,0 0,0 0,0');
          }
        }
      }).observe(document, { childList: true, subtree: true });
    }),
    async check({ article }) {
      const area = article.locator('[data-component="radar"]').first().locator('.radar-area');
      await expect(area).toHaveAttribute('points', /^(-?[\d.]+,-?[\d.]+ ){4}-?[\d.]+,-?[\d.]+$/);
      await expect(area).not.toHaveAttribute('points', '0,0 0,0 0,0 0,0 0,0');
    },
  },
  gauge: {
    section: 'gauge',
    async check({ article }) {
      // The setup follows aria-valuenow: a new value writes the new fraction into --gauge-value (50 of 100).
      const gauge = article.locator('[data-component="gauge"]').first();
      await gauge.evaluate((node) => node.setAttribute('aria-valuenow', '50'));
      await expect(gauge).toHaveAttribute('style', /--gauge-value:\s*0\.5\b/);
    },
  },
};

for (const { width, height, project } of WIDTHS) {
  test.describe(`${width} wide`, () => {
    test.use({ viewport: { width, height } });
    // Each width runs only in its own project, so the three projects together check each width once.
    test.beforeEach(({}, testInfo) => test.skip(testInfo.project.name !== project, `${width} runs in the ${project} project`));

    for (const [ kind, { section, index = 0, beforeLoad, check } ] of Object.entries(KINDS)) {
      test(kind, async ({ page }) => {
        mkdirSync(SHOTS, { recursive: true });
        const errors = [];
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(`console: ${message.text()}`);
        });
        page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
        // The map cases load Google's script with the placeholder key, which Google refuses on purpose. The refusal is
        // answered by a test double (the same as the generic checks, support/check-component.mjs), so no error is added.
        await page.route(
          (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
          (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
        );

        await beforeLoad?.(page);
        await page.goto(CASES_URL);
        await page.evaluate(() => document.fonts.ready);
        const article = page.locator(`section[id="${section}"] > article`).nth(index);
        await article.scrollIntoViewIfNeeded();
        await expect(article).toBeVisible();

        await check({ article, page });

        await article.screenshot({ path: join(SHOTS, `lazy-${kind}-${width}.png`) });
        expect(errors, errors.join('\n')).toEqual([]);
      });
    }
  });
}
