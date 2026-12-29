// The plain-JS calendar (core/calendar.js) with events from its data-events attribute: two events on one day show two
// dots, and a single-mode pick of that day lists both events in the details panel. Runs on the cases page (npm run cases)
// at three widths; each state is saved to test-results/shots/. A console error or an uncaught page error fails the test.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test.setTimeout(90000);

const SHOTS = 'test-results/shots';

test('[test] two events on one day show two dots, and picking that day lists both in the details', async ({ page }, testInfo) => {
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

  // The day used: the 15th of this month (always in the six weeks shown). The events are the browser's own local date.
  const day = await page.evaluate(() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-15`;
  });
  const events = [
    { date: day, title: 'Kickoff meeting', color: 'bg-primary' },
    { date: day, title: 'Invoice due' },
  ];

  // A new calendar with its events, added to the page: the engine enhances a new [data-component] element on its own.
  await article.locator('div').first().evaluate((box, data) => {
    const el = document.createElement('div');
    el.id = 'events-check';
    el.setAttribute('data-component', 'calendar');
    el.setAttribute('data-events', JSON.stringify(data));
    el.className = 'calendar bg border round shadow pad grid cols-1 gap-sm';
    box.append(el);
  }, events);

  const root = page.locator('#events-check');
  await expect(root.locator('[role="grid"]')).toBeVisible({ timeout: 10000 });

  const dayButton = root.locator(`button[data-date="${day}"]`);
  await expect(dayButton.locator('.calendar-dot')).toHaveCount(2);
  await expect(dayButton).toHaveAttribute('aria-label', /2 events/);
  // The day number is a <time> element with the ISO date; its visible text is the day of the month.
  await expect(dayButton.locator('time')).toHaveAttribute('datetime', day);
  await expect(dayButton.locator('time')).toHaveText('15');
  await expect(root.locator('[aria-live="polite"]')).toContainText('Pick a day.');
  mkdirSync(SHOTS, { recursive: true });
  await root.screenshot({ path: `${SHOTS}/calendar-events-${width}-dots.png`, animations: 'disabled' });

  // A single-mode pick of that day lists its events in the details panel.
  await dayButton.click();
  const panel = root.locator('[aria-live="polite"]');
  await expect(panel.locator('li')).toHaveCount(2);
  await expect(panel.locator('li').nth(0)).toContainText('Kickoff meeting');
  await expect(panel.locator('li').nth(1)).toContainText('Invoice due');
  await expect(panel.locator('li').nth(0).locator('.calendar-dot')).toHaveClass(/bg-primary/);
  await root.screenshot({ path: `${SHOTS}/calendar-events-${width}-picked.png`, animations: 'disabled' });

  expect(errors, errors.join('\n')).toEqual([]);
});
