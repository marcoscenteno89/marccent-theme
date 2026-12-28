/*
 * SettingsPanel (core/settings-panel.js, #1231): the generated form for Accordion and for Alert, mounted on the cases
 * page. The panel is plain JS that the cases page does not load, so the spec bundles core/settings-panel.js with esbuild
 * (a devDependency, as scripts/build.mjs uses it) and adds the bundle to the page as a script.
 *
 *   npx playwright test 'tests/e2e/settings-panel.spec.mjs' --trace off
 */
import { test, expect } from '@playwright/test';
import { build } from 'esbuild';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

const bundle = (await build({
  absWorkingDir: ROOT,
  entryPoints: [ 'core/settings-panel.js' ],
  bundle: true,
  format: 'iife',
  globalName: 'SettingsPanelCheck',
  platform: 'browser',
  target: [ 'es2022' ],
  write: false,
  logLevel: 'warning',
})).outputFiles[0].text;

mkdirSync(SHOTS, { recursive: true });

// Opens the cases page (the cases page is one page, so the placeholder-key map cases are answered the way
// check-component.mjs answers them), watches for console and page errors, and mounts the panel in a root at the top.
async function mount(page, key, component, options = {}) {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  await page.route(
    (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
    (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
  );
  await page.goto(`/#${key}`);
  await page.evaluate(() => document.fonts.ready);
  await page.addScriptTag({ content: bundle });
  await page.evaluate((opts) => {
    const root = document.createElement('div');
    root.id = 'settings-panel-root';
    document.body.prepend(root);
    window.__changes = [];
    SettingsPanelCheck.setupSettingsPanel(root, opts.component, {
      overrides: opts.overrides ?? {},
      values: opts.values ?? {},
      onChange: (change) => window.__changes.push(change),
    });
  }, { component, ...options });
  const form = page.locator('#settings-panel-root form[data-component="settings-panel"]');
  await expect(form).toBeVisible();
  return { form, errors };
}

const fieldOf = (form, key) => form.locator(`[data-field="${key}"]`);

test('[test] Accordion: open is a number, multiple a checkbox, content a gap; labels show', async ({ page }, testInfo) => {
  const { form, errors } = await mount(page, 'accordion', 'Accordion');
  const project = testInfo.project.name;

  // Each generated field is a row with its label, in settings.json's order.
  await expect(form.locator('[data-field]')).toHaveCount(3);
  // Each row is Field's markup: data-component="field" and the classes field, joined, sub-x.
  const rows = await form.locator('[data-field]').evaluateAll((els) => els.map((el) => ({ component: el.dataset.component, classes: [ ...el.classList ] })));
  for (const row of rows) {
    expect(row.component).toBe('field');
    expect(row.classes).toEqual(expect.arrayContaining([ 'field', 'joined', 'sub-x' ]));
  }
  await expect(form.locator('.field-label').nth(0)).toHaveText('Open');
  await expect(form.locator('.field-label').nth(1)).toHaveText('Multiple');
  await expect(form.locator('.field-label').nth(2)).toHaveText('Content');

  // Control types: number input for open, checkbox for multiple, and no control for the content gap.
  await expect(fieldOf(form, 'open').locator('input')).toHaveAttribute('type', 'number');
  await expect(fieldOf(form, 'open').locator('input')).toHaveValue('0');
  await expect(fieldOf(form, 'multiple').locator('input')).toHaveAttribute('type', 'checkbox');
  await expect(fieldOf(form, 'multiple').locator('input')).not.toBeChecked();
  await expect(fieldOf(form, 'content').locator('input, select, textarea')).toHaveCount(0);
  await expect(fieldOf(form, 'content')).toHaveAttribute('data-type', 'content');
  await expect(fieldOf(form, 'content').locator('[data-gap="content"]')).toBeVisible();

  await page.locator('#settings-panel-root').screenshot({ path: join(SHOTS, `settings-panel-accordion-${project}.png`) });
  expect(errors, errors.join('\n')).toEqual([]);
});

test('[test] Alert: active is a checkbox, tone a text input, content a gap; labels show', async ({ page }, testInfo) => {
  const { form, errors } = await mount(page, 'alert', 'Alert');
  const project = testInfo.project.name;

  await expect(form.locator('[data-field]')).toHaveCount(3);
  await expect(form.locator('.field-label').nth(0)).toHaveText('Active');
  await expect(form.locator('.field-label').nth(1)).toHaveText('Tone');
  await expect(form.locator('.field-label').nth(2)).toHaveText('Content');

  await expect(fieldOf(form, 'active').locator('input')).toHaveAttribute('type', 'checkbox');
  await expect(fieldOf(form, 'active').locator('input')).toBeChecked();
  await expect(fieldOf(form, 'tone').locator('input')).toHaveAttribute('type', 'text');
  await expect(fieldOf(form, 'tone').locator('input')).toHaveValue('primary');
  await expect(fieldOf(form, 'content').locator('input, select, textarea')).toHaveCount(0);

  await page.locator('#settings-panel-root').screenshot({ path: join(SHOTS, `settings-panel-alert-${project}.png`) });
  expect(errors, errors.join('\n')).toEqual([]);
});

test('[test] Accordion: an edit reports the key and the new value', async ({ page }, testInfo) => {
  const { form, errors } = await mount(page, 'accordion', 'Accordion');
  const project = testInfo.project.name;

  await fieldOf(form, 'multiple').locator('input').check();
  await fieldOf(form, 'open').locator('input').fill('2');
  await expect.poll(() => page.evaluate(() => window.__changes.length)).toBe(2);
  const changes = await page.evaluate(() => window.__changes);
  expect(changes[0]).toMatchObject({ key: 'multiple', value: true });
  expect(changes[1]).toMatchObject({ key: 'open', value: 2, values: { multiple: true, open: 2 } });

  await page.locator('#settings-panel-root').screenshot({ path: join(SHOTS, `settings-panel-accordion-edited-${project}.png`) });
  expect(errors, errors.join('\n')).toEqual([]);
});
