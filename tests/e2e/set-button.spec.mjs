// setButton (core/set-button.js) on the two places whose labels change on a click: the Stopwatch's Start / Stop
// (core/counter.js) and a StepForm's Next, which turns into Submit on the last step (core/forms.js). Each state checks
// the aria-label, title, visible .btn-text and the icon's classes, and saves a screenshot to test-results/shots/.
// It fails on any console error or uncaught page error. Run:
//   npx playwright test 'tests/e2e/set-button.spec.mjs' --trace off
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');

test.setTimeout(120000);

// Fails the test on a console error or an uncaught page error, collected from the page's first load.
const watchErrors = (page) => {
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
};

// The button's state: its label (aria-label, title, .btn-text) and its icon's classes.
const expectButton = async (button, { label, icon }) => {
  await expect(button).toHaveAttribute('aria-label', label);
  await expect(button).toHaveAttribute('title', label);
  await expect(button.locator('.btn-text')).toHaveText(label);
  await expect(button.locator('.btn-icon')).toHaveClass(new RegExp(`(^| )fa-${icon}( |$)`));
};

test.beforeAll(() => mkdirSync(SHOTS, { recursive: true }));

test('[test] Stopwatch: Start and Stop change the label, the icon and the colour together', async ({ page }, testInfo) => {
  const errors = watchErrors(page);
  await page.goto('/#counter');
  const stopwatch = page.locator('#counter [data-component="stopwatch"]').first();
  const button = stopwatch.locator('button[data-component~="button"]');
  await expect(button).toBeVisible();
  const tag = testInfo.project.name;

  await expectButton(button, { label: 'Start', icon: 'play' });
  await expect(button).toHaveClass(/(^| )primary( |$)/);
  await button.screenshot({ path: join(SHOTS, `set-button-stopwatch-start-${tag}.png`), animations: 'disabled' });

  await button.click();
  await expectButton(button, { label: 'Stop', icon: 'stop' });
  await expect(button).toHaveClass(/(^| )danger( |$)/);
  await expect(button).not.toHaveClass(/(^| )primary( |$)/);
  await button.screenshot({ path: join(SHOTS, `set-button-stopwatch-stop-${tag}.png`), animations: 'disabled' });

  await button.click();
  await expectButton(button, { label: 'Start', icon: 'play' });
  await expect(button).toHaveClass(/(^| )primary( |$)/);

  expect(errors).toEqual([]);
});

test('[test] StepForm: Next becomes Submit on the last step, and goes back to Next', async ({ page }, testInfo) => {
  const errors = watchErrors(page);
  await page.goto('/#stepForm');
  const form = page.locator('#stepForm form[data-component="step-form"]').first();
  const next = form.locator(':scope > div:last-of-type > button').nth(1);
  await expect(next).toBeVisible();
  const tag = testInfo.project.name;

  await expectButton(next, { label: 'Next', icon: 'arrow-right' });
  await next.screenshot({ path: join(SHOTS, `set-button-stepform-next-${tag}.png`), animations: 'disabled' });

  await form.locator('input[name="email"]').fill('someone@example.com');
  await next.click();
  await expectButton(next, { label: 'Submit', icon: 'paper-plane' });
  await next.screenshot({ path: join(SHOTS, `set-button-stepform-submit-${tag}.png`), animations: 'disabled' });

  const back = form.locator(':scope > div:last-of-type > button').first();
  await back.click();
  await expectButton(next, { label: 'Next', icon: 'arrow-right' });

  expect(errors).toEqual([]);
});
