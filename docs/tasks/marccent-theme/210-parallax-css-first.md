# Task 210: Parallax is CSS first (scroll-driven), JS only as the fallback
Status: open
Repo: marccent-theme
Issue: none (this task file is the ticket)
Supersedes: task 173 (remove Parallax; already cancelled 2026-12-17, file unchanged). Marcos chose on 2026-12-18 to keep the Parallax component and make it CSS first.
Blocked by: none
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
`<div data-component="parallax" data-speed="0.2" class="parallax">` keeps its settings (speed, content) and moves with the
page using CSS scroll-driven animation (`animation-timeline: view()`). The JS (core/parallax.js) stays only for browsers
that lack `animation-timeline`. Native first: this is PRODUCT-LINE.md section 4 rule 13.

## Read first (MDN, required)
Every answer about CSS or JS here comes from MDN, looked up now. Write each URL you used as `MDN page checked:` in the PR body.
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline (view(), support note)
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range (default `normal`, `cover`)
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
If an MDN page cannot be read, stop and write that in the PR body. Do not guess from memory.

## Facts from the code on master (checked 2026-12-18)
- core/parallax.js: moves the element by `translate: 0 Ypx`, where Y = (innerHeight/2 - parentCenter) * speed. It measures the parent, not the element.
- Endpoints: Y goes from -(vh+h)/2 * speed (entering at the bottom) to +(vh+h)/2 * speed (leaving at the top), where h is the parent's height. `view()` runs 0% to 100% over the same crossing, so the CSS below uses the element's own height (the CSS cannot read the parent). The two differ if the parent and the element have different heights. Step 4 checks this.
- core/components.js:249 `define('parallax', ...)` runs the JS for every `data-component="parallax"`.
- scripts/markup-renderers/motion.mjs:68 renders the markup. It has `data-speed` but no custom property.
- styles/base/animations.css:166-167 has only `.parallax { will-change: translate; }`.
- The reduced-motion check is in core/motion.js (`reducedMotion`). All animations live in styles/base/animations.css (rule of 2026-12-11).

## Steps
1. CSS. In styles/base/animations.css, replace lines 166-167 with exactly this block (keep the comment on top):
```css
/* PARALLAX: scroll-driven (MDN: animation-timeline, view()). --speed comes from the markup (scripts/markup-renderers/motion.mjs).
   Y runs from -(100vh + 100%) * speed / 2 to +(100vh + 100%) * speed / 2 across the element's view. Still for reduced motion. */
@keyframes parallax-lag {
  from { translate: 0 calc((100vh + 100%) * var(--speed, .2) * -.5); }
  to   { translate: 0 calc((100vh + 100%) * var(--speed, .2) *  .5); }
}
@supports (animation-timeline: view()) {
  .parallax {
    will-change: translate;
    animation: parallax-lag linear both;
    animation-timeline: view();
  }
}
@media (prefers-reduced-motion: reduce) { .parallax { animation: none; } }
```
   The `@media` block must stay after the `@supports` block (same specificity, later wins).
2. Renderer. In scripts/markup-renderers/motion.mjs line 68, emit the custom property as well as the data attribute:
   `<div data-component="parallax" data-speed="${f.speed}" style="--speed: ${f.speed}" class="parallax">${f.content}</div>`
   Also fix the stale comments on lines 4 and 67 (see step 5).
3. JS fallback. In core/components.js line 249, skip the JS when CSS does the work:
```js
define('parallax', (el) => (CSS.supports('animation-timeline', 'view()') ? undefined : watchParallax(el, Number(el.dataset.speed ?? 0.2))));
```
   Keep the import on line 26. Keep core/parallax.js as is (it is the fallback).
4. Check the parent. core/parallax.js says the parent needs `overflow: clip`. Check whether the Parallax markup sets it. If it does not, the CSS path needs it too: add it on the wrapper rule in step 1 only if the check shows it is missing, and say so in the PR body.
5. Stale references to a file that no longer exists in the repo (`components/effects.js`, `components/visuals/effects.js`), found 2026-12-18:
   - styles/base/animations.css:166 (fixed by step 1)
   - scripts/markup-renderers/motion.mjs:4 and :67 (the :67 comment changes in step 2)
   - core/parallax.js:11 (reword: "The plain-JS fallback for browsers without scroll-driven animation")
   - core/orbit.js:2 (reword: drop the React reference; keep the task 138 fact only if it is still true on master)
   Do not touch styles/base/animations.css:83 or docs in this task.
6. Tests. In tests/e2e/parallax.spec.mjs keep `checkComponent("parallax")` (cases at 375, 768 and 1280, light and dark, docs/TESTING.md section 3a). Add a Playwright check in the same file:
   - Load the parallax case on the cases page at 1280 wide.
   - For scroll positions 0, 25%, 50%, 75% and 100% of the page: read `getComputedStyle(el).translate` (CSS path) and compare it with the JS value (set the fallback by forcing `CSS.supports` to false in a second page, or call `watchParallax` directly in the test). The values must match within 1px.
   - Emulate `prefers-reduced-motion: reduce`: the computed `translate` must be `none` and the animation name `none`.
   - Write the numbers in the PR body. If they differ by more than 1px, stop and say so in the PR body: do not change the test to pass.
7. Docs that say Parallax is removed (they are wrong after this task; fix them in this same PR):
   - docs/REACT-CLASSIFICATION.md:31 and :74
   - docs/tasks/marccent-theme/ (the migration order file was removed 2026-12-24):126
   - docs/VANILLA-HANDOUTS.md:32
   Change each to say Parallax stays and is CSS first (task 210).
8. Run `npm run build && npm test && npm run cases` and paste the last 20 lines of each into the PR body. Run `npm run markup -- --check` and paste its output.

## Not in this task
- The divider's parallax mode (core/divider.js, data-scroll="parallax") is JS. A CSS version is a separate task; do not start it here.
- Per-child parallax. Only the speed setting changes.

## Pass when
- Every check in step 8 passes.
- The Playwright check in step 6 shows CSS and JS within 1px at all five scroll positions, and reduced motion gives `none`.
- The PR body has the `MDN page checked:` lines and the removal-free file list.

## Report to
PR body with the headings "Changes", "MDN page checked", "Playwright numbers", "Command output". Give the PR to the merge thread for review. Hub reviews and merges under the standing gate (no rule change, so no Marcos OK needed).
