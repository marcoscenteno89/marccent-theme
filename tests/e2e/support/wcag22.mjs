/*
 * The two WCAG 2.2 checks the theme's tests state (issue #251, docs/TESTING.md section 3a):
 *
 *  - Target Size (Minimum), 2.5.8: axe-core's `target-size` rule (tags wcag22aa). Run by check-component.mjs on the
 *    case's article, with content embedded from another site (a cross-origin iframe, for example Google's map) left out.
 *    That exclusion is a written rule (docs/PRODUCT-LINE.md section 9, 2026-12-25, Marcos: "Skip embedded content"):
 *    our own controls around an embed are still checked. axe-core 4.14.1 has no rule for 2.4.11 (checked with getRules()).
 *
 *  - Focus Not Obscured (Minimum), 2.4.11: no axe rule exists, so it is checked here. Each focusable control in the
 *    scope is focused in turn, and it fails when every point of it that is on screen is covered by a sticky or fixed
 *    element (a sticky header, for example). A control that is only partly covered passes, as 2.4.11 requires.
 */

import AxeBuilder from '@axe-core/playwright';

// axe-core's target-size violations inside `scope` (a CSS selector), with cross-origin iframes left out of this rule.
export async function targetSizeViolations(page, scope) {
  const thirdParty = await markThirdPartyFrames(page, scope);
  try {
    const builder = new AxeBuilder({ page }).include(scope).withRules([ 'target-size' ]);
    if (thirdParty) builder.exclude(thirdParty);
    return (await builder.analyze()).violations;
  } finally {
    await unmarkThirdPartyFrames(page);
  }
}

// Marks each cross-origin iframe inside `scope` so axe can exclude it by selector. Returns the marker selector, or null
// when there is none. Call `unmarkThirdPartyFrames(page)` afterwards.
export async function markThirdPartyFrames(page, scope) {
  const count = await page.evaluate((scope) => {
    const root = document.querySelector(scope);
    if (!root) return 0;
    let marked = 0;
    for (const frame of root.querySelectorAll('iframe')) {
      let origin = null;
      try {
        origin = new URL(frame.getAttribute('src') || 'about:blank', location.href).origin;
      } catch {
        origin = 'unknown';
      }
      // A data: or sandboxed frame has an opaque origin ("null"), which is never this page's origin.
      if (origin !== location.origin || origin === 'null') {
        frame.setAttribute('data-wcag22-third-party', '');
        marked += 1;
      }
    }
    return marked;
  }, scope);
  return count > 0 ? '[data-wcag22-third-party]' : null;
}

export async function unmarkThirdPartyFrames(page) {
  await page.evaluate(() => {
    for (const frame of document.querySelectorAll('[data-wcag22-third-party]')) frame.removeAttribute('data-wcag22-third-party');
  });
}

// The focusable controls of `scope` that the check focuses one by one (visible, enabled, in this document).
const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';

// Returns one message per focused control that a sticky or fixed element hides entirely. `scope` is a CSS selector.
export async function focusObscuredProblems(page, scope) {
  return page.evaluate(({ scope, FOCUSABLE }) => {
    const root = document.querySelector(scope);
    if (!root) return [];
    const isCovering = (el) => {
      for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
        const position = getComputedStyle(node).position;
        if (position === 'fixed' || position === 'sticky') return true;
      }
      return false;
    };
    const problems = [];
    const controls = [...root.querySelectorAll(FOCUSABLE)].filter((el) => {
      if (el.disabled || el.closest('[hidden], [inert]')) return false;
      if (getComputedStyle(el).visibility === 'hidden') return false;
      return el.getClientRects().length > 0;
    });
    for (const control of controls) {
      control.focus({ preventScroll: false });
      const rect = control.getBoundingClientRect();
      // Sample the centre and four points just inside the corners, keeping only points on screen.
      const inset = 2;
      const points = [
        [ rect.left + rect.width / 2, rect.top + rect.height / 2 ],
        [ rect.left + inset, rect.top + inset ],
        [ rect.right - inset, rect.top + inset ],
        [ rect.left + inset, rect.bottom - inset ],
        [ rect.right - inset, rect.bottom - inset ],
      ].filter(([ x, y ]) => x >= 0 && y >= 0 && x < window.innerWidth && y < window.innerHeight);
      if (points.length === 0) continue;
      const hits = points.map(([ x, y ]) => document.elementFromPoint(x, y));
      const reached = hits.some((hit) => hit && (hit === control || control.contains(hit)));
      if (reached) continue;
      const covers = hits.every((hit) => hit && isCovering(hit));
      if (covers) {
        const label = (control.textContent || control.getAttribute('aria-label') || control.tagName).trim().slice(0, 40);
        problems.push(`${control.tagName.toLowerCase()} "${label}" is hidden under a sticky or fixed element when focused`);
      }
    }
    return problems;
  }, { scope, FOCUSABLE });
}
