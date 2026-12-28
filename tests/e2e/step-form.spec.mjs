// The stepForm component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a). Then the
// step bar in a StepForm (core/forms.js, core/step-bar.js) on the "two steps" case: an invalid step is not left, Back
// always works, and Back and Next move the bar. It fails on any console error or uncaught page error, and saves a
// screenshot per state to test-results/shots/ (the phone, tablet and desktop projects: 375, 768 and 1280 px).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("stepForm");

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
test.setTimeout(120000);

test.describe('stepForm: the step bar moves with the steps', () => {
  test('an invalid step is not left, and Back always works', async ({ page }, testInfo) => {
    mkdirSync(SHOTS, { recursive: true });
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    const tag = testInfo.project.name;

    await page.goto('/#stepForm');
    const form = page.locator('#stepForm form[data-component="step-form"]').first();
    const steps = form.locator('fieldset[data-component~="step"]');
    const bar = form.locator(':scope > nav[data-component~="step-bar"] > [data-component="step-bar-step"]');
    const next = form.locator(':scope > div:last-of-type > button').nth(1);
    const back = form.locator(':scope > div:last-of-type > button').first();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');
    await expect(steps.nth(0)).toBeVisible();

    // The email is required and empty: picking step 2 from the bar is refused, and step 1 is shown with its field.
    await bar.nth(1).click();
    await expect(steps.nth(0)).toBeVisible();
    await expect(steps.nth(1)).toBeHidden();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');
    await expect(bar.nth(1)).not.toHaveAttribute('aria-current', 'step');
    await form.screenshot({ path: join(SHOTS, `step-form-refused-${tag}.png`), animations: 'disabled' });

    // Next is refused the same way: nothing moves past the invalid step.
    await next.click();
    await expect(steps.nth(0)).toBeVisible();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');

    // Back is always allowed, from step 1 it stays put (disabled), and from step 2 it goes to step 1.
    await expect(back).toBeDisabled();
    await form.locator('input[name="email"]').fill('someone@example.com');
    await next.click();
    await expect(steps.nth(1)).toBeVisible();
    await expect(bar.nth(1)).toHaveAttribute('aria-current', 'step');
    await back.click();
    await expect(steps.nth(0)).toBeVisible();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');
    await expect(bar.nth(1)).not.toHaveAttribute('aria-current', 'step');

    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('Back and Next move the bar, and a valid pick moves it too', async ({ page }, testInfo) => {
    mkdirSync(SHOTS, { recursive: true });
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    const tag = testInfo.project.name;

    await page.goto('/#stepForm');
    const form = page.locator('#stepForm form[data-component="step-form"]').first();
    const steps = form.locator('fieldset[data-component~="step"]');
    const bar = form.locator(':scope > nav[data-component~="step-bar"] > [data-component="step-bar-step"]');
    const next = form.locator(':scope > div:last-of-type > button').nth(1);
    const back = form.locator(':scope > div:last-of-type > button').first();

    await form.locator('input[name="email"]').fill('someone@example.com');
    await next.click();
    await expect(bar.nth(1)).toHaveAttribute('aria-current', 'step');
    await expect(bar.nth(0)).toHaveClass(/bg-primary/);
    await form.screenshot({ path: join(SHOTS, `step-form-next-${tag}.png`), animations: 'disabled' });

    await back.click();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');
    await expect(bar.nth(1)).not.toHaveAttribute('aria-current', 'step');
    await form.screenshot({ path: join(SHOTS, `step-form-back-${tag}.png`), animations: 'disabled' });

    // A pick back to step 1 from step 2 is allowed without validation.
    await next.click();
    await bar.nth(0).click();
    await expect(steps.nth(0)).toBeVisible();
    await expect(bar.nth(0)).toHaveAttribute('aria-current', 'step');

    expect(errors, errors.join('\n')).toEqual([]);
  });
});
