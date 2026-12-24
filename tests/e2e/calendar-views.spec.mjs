// The plain-JS calendar's header and views (core/calendar.js): the title zooms month → year → decade and is disabled in
// the decade view; a year's month cell returns to the month view on the same day of the month, clamped to the month's
// length; Today goes back to the current month. Runs on the cases page (npm run cases) at three widths; each state is
// saved to test-results/shots/. A console error or an uncaught page error fails the test.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// Reduced motion: the page's reveal animations would otherwise move each button while Playwright waits to click it.
test.use({ reducedMotion: 'reduce' });
test.setTimeout(180000);

const SHOTS = 'test-results/shots';
const MONTHS = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];
const pad = (n) => String(n).padStart(2, '0');

test('the title zooms month → year → decade, a year cell clamps the day, and Today goes back to the month', async ({ page }, testInfo) => {
  const width = testInfo.project.name;
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#calendar');
  await page.evaluate(() => document.fonts.ready);
  const article = page.locator('section[id="calendar"] > article').first();
  await expect(article).toBeVisible();

  // A new calendar (no events) added to the page: the engine enhances a new [data-component] element on its own.
  await article.locator('div').first().evaluate((box) => {
    const el = document.createElement('div');
    el.id = 'views-check';
    el.setAttribute('data-component', 'calendar');
    el.className = 'calendar bg border round shadow pad grid cols-1 gap-sm';
    box.append(el);
  });

  const root = page.locator('#views-check');
  const title = root.locator('.calendar-title');
  const month = root.locator('.calendar-month');
  const cells = root.locator('.calendar-cells .calendar-cell');
  await expect(month).toBeVisible({ timeout: 10000 });
  mkdirSync(SHOTS, { recursive: true });

  // The dates used are the browser's own (the same clock the calendar reads).
  const now = await page.evaluate(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth(), lastDay: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() };
  });
  const { year, lastDay } = now;
  const monthName = MONTHS[now.month];
  const lastKey = `${year}-${pad(now.month + 1)}-${pad(lastDay)}`;

  // Month view: the title is the month and year, and it can zoom out.
  await expect(title).toHaveText(`${monthName} ${year}`);
  await expect(title).toHaveAttribute('aria-label', `${monthName} ${year}, zoom out`);
  await expect(title).toBeEnabled();
  await root.screenshot({ path: `${SHOTS}/calendar-views-${width}-month.png`, animations: 'disabled' });

  // Pick the last day of this month, so the year cell has a day to clamp.
  await month.locator(`button[data-date="${lastKey}"]`).click();

  // Year view: twelve months, the title is the year.
  await title.click();
  await expect(month).toBeHidden();
  await expect(cells).toHaveCount(12);
  await expect(title).toHaveText(`${year}`);
  await expect(title).toHaveAttribute('aria-label', `${year}, zoom out`);
  await root.screenshot({ path: `${SHOTS}/calendar-views-${width}-year.png`, animations: 'disabled' });

  // Decade view: twelve years (one before and one after the decade, dimmed); the title is disabled.
  await title.click();
  const decadeStart = year - (year % 10);
  await expect(title).toHaveText(`${decadeStart} – ${decadeStart + 9}`);
  await expect(title).toBeDisabled();
  await expect(cells).toHaveCount(12);
  await root.screenshot({ path: `${SHOTS}/calendar-views-${width}-decade.png`, animations: 'disabled' });

  // The decade's cell for this year goes to the year view (the year's cell is the year's position in the decade, plus one).
  await cells.nth(year % 10 + 1).click();
  await expect(title).toHaveText(`${year}`);
  await expect(cells).toHaveCount(12);

  // February from the year view: the month view on the same day, clamped (the 31st becomes the 28th or 29th).
  await cells.nth(1).click();
  const febDays = new Date(year, 2, 0).getDate();
  const expectedKey = `${year}-02-${pad(Math.min(lastDay, febDays))}`;
  await expect(month).toBeVisible();
  await expect(month).toHaveAttribute('aria-label', `February ${year}`);
  await expect(title).toHaveText(`Feb ${year}`);
  await expect(month.locator('button[tabindex="0"]')).toHaveAttribute('data-date', expectedKey);
  await root.screenshot({ path: `${SHOTS}/calendar-views-${width}-back-to-month.png`, animations: 'disabled' });

  // Today: the cursor goes to today, and the view to the month.
  await title.click();
  await cells.nth(0).click();
  await expect(title).toHaveText(`Jan ${year}`);
  await root.getByRole('button', { name: 'Today' }).click();
  await expect(month).toBeVisible();
  await expect(title).toHaveText(`${monthName} ${year}`);
  await expect(month.locator('button[tabindex="0"]')).toHaveAttribute('data-date', `${year}-${pad(now.month + 1)}-${pad(new Date().getDate())}`);

  expect(errors, errors.join('\n')).toEqual([]);
});
