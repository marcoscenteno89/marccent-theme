// The field component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("field");

// Native validation (PRODUCT-LINE.md section 4, rule 68): the browser blocks a submit with a bad value, with no script
// of the component. The test puts the case's field in a form and listens for `submit` only to count it.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const CASE = '[test] required with a pattern and a maxlength';

test.describe('field, native validation', () => {
  test('a bad value blocks the submit; a good one is sent', async ({ page }, testInfo) => {
    mkdirSync(SHOTS, { recursive: true });
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    const index = cases.field.findIndex((item) => item.case === CASE);
    expect(index, `markup/cases.json has no case "${CASE}"`).toBeGreaterThanOrEqual(0);

    await page.goto('/#field');
    await page.evaluate(() => document.fonts.ready);
    const article = page.locator('section[id="field"] > article').nth(index);
    await expect(article).toBeVisible();

    // Wrap the case's field in a form with a submit button; count the submits that get through.
    await article.evaluate((el) => {
      const form = document.createElement('form');
      const wrapper = el.querySelector('[data-component="field"]');
      wrapper.before(form);
      form.append(wrapper);
      form.insertAdjacentHTML('beforeend', '<button type="submit" id="test-submit">Send</button>');
      window.__submits = 0;
      form.addEventListener('submit', (e) => { e.preventDefault(); window.__submits += 1; });
    });
    const input = article.locator('input');
    const submit = article.locator('#test-submit');
    const submits = () => page.evaluate(() => window.__submits);

    // Empty: required is missing, so the submit is blocked.
    await submit.click();
    expect((await input.evaluate((el) => el.validity.valueMissing))).toBe(true);
    expect(await submits()).toBe(0);
    await article.screenshot({ path: join(SHOTS, `field-native-validation-empty-${width}.png`), animations: 'disabled' });

    // Wrong pattern (lowercase letters): blocked.
    await input.fill('ab12');
    await submit.click();
    expect((await input.evaluate((el) => el.validity.patternMismatch))).toBe(true);
    expect(await submits()).toBe(0);
    await article.screenshot({ path: join(SHOTS, `field-native-validation-pattern-${width}.png`), animations: 'disabled' });

    // Too long (maxlength 6): the browser refuses the seventh character as it is typed, so the value stays 6 long.
    await input.fill('');
    await input.pressSequentially('AB12345');
    expect(await input.inputValue()).toBe('AB1234');

    // A good value: the submit gets through.
    await submit.click();
    expect(await submits()).toBe(1);
    await article.screenshot({ path: join(SHOTS, `field-native-validation-valid-${width}.png`), animations: 'disabled' });

    expect(errors, errors.join('\n')).toEqual([]);
  });
});
