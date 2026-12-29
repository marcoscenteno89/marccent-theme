// The plain-JS calendar's header and views (core/calendar.js): the title zooms month → year → decade and is disabled in
// the decade view; a year's month cell returns to the month view on the same day of the month, clamped to the month's
// length; Today goes back to the current month; the month is a Board (a 44 px day, a phone month scrolls inside it).
// Runs on the cases page (npm run cases) at three widths; each state is
// saved to test-results/shots/. A console error or an uncaught page error fails the test.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Reduced motion: the page's reveal animations would otherwise move each button while Playwright waits to click it.
test.use({ reducedMotion: 'reduce' });
test.setTimeout(180000);

const SHOTS = 'test-results/shots';
const MONTHS = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];
const pad = (n) => String(n).padStart(2, '0');

test('[test] the title zooms month → year → decade, a year cell clamps the day, and Today goes back to the month', async ({ page }, testInfo) => {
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
  const month = root.locator('[role="grid"]');
  const cells = root.locator('.board .calendar-cell');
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

// The month is a Board (core/calendar.js: board grid fixed gap-0 pad-sm): each day is at least 44 by 44 px, a narrow
// month scrolls sideways inside the calendar and the page does not, and a day moved to with the keyboard is scrolled
// into view with its focus ring inside the board's padding.
test('[test] the month is a board: days are 44 px, a phone month scrolls inside the calendar, the focus ring stays whole', async ({ page }, testInfo) => {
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

  // Two calendars: one without week numbers (7 columns), one with them (8 columns, the week label first).
  await article.locator('div').first().evaluate((box) => {
    for (const [ id, weeks ] of [ [ 'board-check', false ], [ 'board-check-weeks', true ] ]) {
      const el = document.createElement('div');
      el.id = id;
      el.setAttribute('data-component', 'calendar');
      if (weeks) el.setAttribute('data-week-numbers', '');
      el.className = 'calendar bg border round shadow pad grid cols-1 gap-sm';
      box.append(el);
    }
  });

  const root = page.locator('#board-check');
  const board = root.locator('[role="grid"]');
  await expect(board).toBeVisible({ timeout: 10000 });
  await expect(board).toHaveClass(/\bboard\b/);
  const weeksRoot = page.locator('#board-check-weeks');
  const weeksBoard = weeksRoot.locator('[role="grid"]');
  await expect(weeksBoard).toBeVisible({ timeout: 10000 });
  const columns = async (el) => (await el.evaluate((node) => getComputedStyle(node).gridTemplateColumns)).split(' ').length;
  expect(await columns(board)).toBe(7);
  expect(await columns(weeksBoard)).toBe(8);
  await expect(weeksBoard.locator('[role="rowheader"]')).toHaveCount(6);
  mkdirSync(SHOTS, { recursive: true });

  // Accessibility with and without week numbers: serious and critical violations fail (as checkComponent does).
  for (const target of [ '#board-check', '#board-check-weeks' ]) {
    const scan = await new AxeBuilder({ page }).include(target).analyze();
    const blocking = scan.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id} (${v.impact})`);
    expect(blocking, `axe on ${target}`).toEqual([]);
  }

  // Every day button is a 44 px square or larger (the touch target size).
  const days = board.locator('button[data-date]');
  await expect(days).toHaveCount(42);
  for (const box of await days.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()))) {
    expect(box.width, 'day width').toBeGreaterThanOrEqual(44);
    expect(box.height, 'day height').toBeGreaterThanOrEqual(44);
  }

  // A day is a grid of its number and its event dots (the grid classes on the button), with the number centred across it.
  const layout = await days.evaluateAll((els) => els.map((el) => {
    const box = el.getBoundingClientRect();
    const time = el.querySelector('time').getBoundingClientRect();
    return {
      display: getComputedStyle(el).display,
      aspect: getComputedStyle(el).aspectRatio,
      centreOffset: Math.abs(time.left + time.width / 2 - (box.left + box.width / 2)),
    };
  }));
  for (const day of layout) {
    expect(day.display, 'day display').toBe('grid');
    expect(day.aspect, 'day aspect ratio').toBe('1 / 1');
    expect(day.centreOffset, 'day number centred across the day').toBeLessThanOrEqual(1);
  }
  await board.screenshot({ path: `${SHOTS}/calendar-day-layout-${width}.png`, animations: 'disabled' });

  // The page never scrolls sideways. A phone month is wider than the card: it scrolls inside the board instead.
  const pageWidths = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(pageWidths.scroll, 'page horizontal scroll').toBeLessThanOrEqual(pageWidths.client);
  const scroll = await board.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth, overflowX: getComputedStyle(el).overflowX }));
  expect(scroll.overflowX).toBe('auto');
  if (width === 'phone') {
    expect(scroll.scroll, 'phone month should scroll inside the board').toBeGreaterThan(scroll.client);
  } else {
    expect(scroll.scroll, 'month has room, so it does not scroll').toBeLessThanOrEqual(scroll.client);
  }
  await root.screenshot({ path: `${SHOTS}/calendar-board-${width}.png`, animations: 'disabled' });
  await weeksRoot.screenshot({ path: `${SHOTS}/calendar-board-weeks-${width}.png`, animations: 'disabled' });

  // Keyboard: End moves to the last day of the week (the right edge column). It is scrolled into the board, and its
  // whole focus ring is inside the board's box.
  const today = board.locator('button[tabindex="0"]');
  await today.focus();
  await page.keyboard.press('End');
  const focused = board.locator('button[tabindex="0"]');
  await expect(focused).toBeFocused();
  const ring = await focused.evaluate((el) => {
    const day = el.getBoundingClientRect();
    const board = el.closest('[role="grid"]');
    const port = board.getBoundingClientRect();
    // The scroll port: the board's box inside its border and scrollbar. The ring reaches outline-width plus
    // outline-offset (1px) past the day, and it must lie inside the port, in the board's padding.
    const ringReach = parseFloat(getComputedStyle(el).outlineWidth) + 1;
    return {
      day: day.toJSON(),
      portLeft: port.left + board.clientLeft,
      portRight: port.left + board.clientLeft + board.clientWidth,
      ringReach,
    };
  });
  expect(ring.day.left - ring.ringReach, 'focus ring is not cut off on the left').toBeGreaterThanOrEqual(ring.portLeft - 0.5);
  expect(ring.day.right + ring.ringReach, 'focus ring is not cut off on the right').toBeLessThanOrEqual(ring.portRight + 0.5);
  await root.screenshot({ path: `${SHOTS}/calendar-board-${width}-focus.png`, animations: 'disabled' });

  expect(errors, errors.join('\n')).toEqual([]);
});

// The year and the decade are a Board of three columns (core/calendar.js: drawDates): twelve cells, each at least 44 by
// 44 px, the page never scrolls sideways, and the keyboard works the same as in the month view (Tab reaches a cell,
// Enter picks it: the cell is a button). Each state is saved to test-results/shots/ at each width.
test('[test] the year and the decade are a board of three columns, 44 px cells, and Enter picks a cell', async ({ page }, testInfo) => {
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

  await article.locator('div').first().evaluate((box) => {
    const el = document.createElement('div');
    el.id = 'year-board-check';
    el.setAttribute('data-component', 'calendar');
    el.className = 'calendar bg border round shadow pad grid cols-1 gap-sm';
    box.append(el);
  });

  const root = page.locator('#year-board-check');
  const title = root.locator('.calendar-title');
  const cells = root.locator('.board .calendar-cell');
  await expect(root.locator('[role="grid"]')).toBeVisible({ timeout: 10000 });
  mkdirSync(SHOTS, { recursive: true });

  const year = await page.evaluate(() => new Date().getFullYear());
  const decadeStart = year - (year % 10);

  // Year view: a board of 3 columns with 12 month cells.
  await title.click();
  await expect(title).toHaveText(`${year}`);
  await expect(cells).toHaveCount(12);
  const yearBoard = root.locator('.board:not([role="grid"])');
  await expect(yearBoard).toHaveClass(/\bfixed\b/);
  const columns = async (el) => (await el.evaluate((node) => getComputedStyle(node).gridTemplateColumns)).split(' ').length;
  expect(await columns(yearBoard)).toBe(3);
  const yearBoxes = await cells.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
  for (const box of yearBoxes) {
    expect(box.width, 'year cell width').toBeGreaterThanOrEqual(44);
    expect(box.height, 'year cell height').toBeGreaterThanOrEqual(44);
  }
  const yearScroll = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(yearScroll.scroll, 'page horizontal scroll in the year view').toBeLessThanOrEqual(yearScroll.client);
  await root.screenshot({ path: `${SHOTS}/calendar-year-board-${width}.png`, animations: 'disabled' });

  // Decade view: a board of 3 columns with 12 year cells, each at least 44 by 44 px.
  await title.click();
  await expect(title).toHaveText(`${decadeStart} – ${decadeStart + 9}`);
  await expect(cells).toHaveCount(12);
  expect(await columns(root.locator('.board:not([role="grid"])'))).toBe(3);
  const decadeBoxes = await cells.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
  for (const box of decadeBoxes) {
    expect(box.width, 'decade cell width').toBeGreaterThanOrEqual(44);
    expect(box.height, 'decade cell height').toBeGreaterThanOrEqual(44);
  }
  await root.screenshot({ path: `${SHOTS}/calendar-decade-board-${width}.png`, animations: 'disabled' });

  // Keyboard, decade view: Tab reaches the first year cell, Enter picks it and goes to the year view (its year is the
  // decade's first, one before the decade).
  await cells.nth(0).focus();
  await expect(cells.nth(0)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(title).toHaveText(`${decadeStart - 1}`);
  await expect(cells).toHaveCount(12);

  // Keyboard, year view: Enter on the first month cell goes to the month view.
  await cells.nth(0).focus();
  await page.keyboard.press('Enter');
  await expect(root.locator('[role="grid"]')).toBeVisible();
  await expect(title).toHaveText(new RegExp(`^Jan ${decadeStart - 1}$`));

  expect(errors, errors.join('\n')).toEqual([]);
});
