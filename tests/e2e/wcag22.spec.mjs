/*
 * The WCAG 2.2 checks (tests/e2e/support/wcag22.mjs, issue #251) on fixtures: each state is a small page written into the
 * cases page, and the check must flag the failing ones and pass the others. A failing state is shown in the report, so the
 * gate can't pass by checking nothing.
 *   2.5.8 Target Size: a control under 24 by 24 CSS px with no spacing (touching a neighbour) fails. A lone small control
 *         passes: its 24 px circle touches no other target, which is the WCAG spacing exception; the same control with 24 px of spacing
 *         passes; a control inside a cross-origin iframe is left out (docs/PRODUCT-LINE.md section 9, 2026-12-25), but a
 *         control of ours beside that iframe still fails.
 *   2.4.11 Focus Not Obscured: a focused control that a fixed header covers entirely fails; one it covers partly passes.
 */
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { focusObscuredProblems, targetSizeViolations } from './support/wcag22.mjs';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results/shots');
const SCOPE = '#fixture';

// A cross-origin frame: a data: URL has an opaque origin, so it is never this page's origin.
const EMBED = `<iframe title="embed" src="data:text/html,${encodeURIComponent('<div style="display:flex"><button style="display:block;width:10px;height:10px;padding:0;border:0">x</button><button style="display:block;width:10px;height:10px;padding:0;border:0">y</button></div>')}" style="width:200px;height:120px;border:0"></iframe>`;

const fixtures = {
  'small control, no spacing': {
    html: '<div style="display:flex"><button style="display:block;width:10px;height:10px;padding:0;border:0">a</button><button style="display:block;width:10px;height:10px;padding:0;border:0">b</button></div>',
    target: 'fails',
  },
  'small controls with 24 px spacing': {
    html: '<div style="display:flex;gap:24px"><button style="display:block;width:10px;height:10px;padding:0;border:0">a</button><button style="display:block;width:10px;height:10px;padding:0;border:0">b</button></div>',
    target: 'passes',
  },
  'small control inside a cross-origin iframe': {
    html: EMBED,
    target: 'passes',
  },
  'our small control beside a cross-origin iframe': {
    html: `${EMBED}<div style="display:flex"><button style="display:block;width:10px;height:10px;padding:0;border:0">ours</button><button style="display:block;width:10px;height:10px;padding:0;border:0">too</button></div>`,
    target: 'fails',
  },
  'control entirely under a fixed header': {
    html: '<header style="position:fixed;top:0;left:0;right:0;height:120px;background:#fff;z-index:10">Header</header>'
      + '<div style="height:200px;padding-top:0"><button style="position:absolute;top:20px;left:20px;width:100px;height:44px">Under</button></div>',
    focus: 'fails',
  },
  'control partly under a fixed header': {
    html: '<header style="position:fixed;top:0;left:0;right:0;height:40px;background:#fff;z-index:10">Header</header>'
      + '<div style="height:200px"><button style="position:absolute;top:30px;left:20px;width:100px;height:44px">Partly</button></div>',
    focus: 'passes',
  },
};

for (const [ name, fixture ] of Object.entries(fixtures)) {
  test(`WCAG 2.2 fixture: ${name}`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    await page.goto('/');
    await page.setContent(`<!doctype html><html lang="en"><body style="margin:0"><main id="fixture" style="position:relative;min-height:400px">${fixture.html}</main></body></html>`);
    await page.evaluate(() => document.fonts.ready);

    if (fixture.target) {
      const violations = await targetSizeViolations(page, SCOPE);
      const found = violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')));
      if (fixture.target === 'fails') {
        expect(violations.map((v) => v.id), 'target-size should flag the small control').toContain('target-size');
      } else {
        expect(found, `target-size should pass: ${found.join(', ')}`).toEqual([]);
      }
    }
    if (fixture.focus) {
      const problems = await focusObscuredProblems(page, SCOPE);
      if (fixture.focus === 'fails') {
        expect(problems.length, 'the focused control is hidden under the header').toBeGreaterThan(0);
      } else {
        expect(problems, problems.join('\n')).toEqual([]);
      }
    }

    mkdirSync(SHOTS, { recursive: true });
    await page.locator(SCOPE).screenshot({ path: join(SHOTS, `wcag22-${name.replace(/\W+/g, '-')}-${testInfo.project.name}.png`) });
    expect(errors, errors.join('\n')).toEqual([]);
  });
}
