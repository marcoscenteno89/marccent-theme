# Task 038: slider pager end buttons are disabled at the first and last slide (on PR #321's branch)
Status: open
Repo: marccent-theme
Issue: #589 (and #204, which PR #321 closes)
Branch: claude/026-slider-pager (PR #321). Do NOT open a new PR. This fix is a new commit on #321's own branch, so the Chrome result on the old head is void and Chrome checks the new head.
Worktree: wt/026
Give to: Code in marccent-theme

## Goal

The plain-JS slider pager (`core/slider-pager.js`, `connectPager`) must do what the React pager does at its ends: at the first slide the Previous button is disabled and faded, at the last slide the Next button is disabled and faded. Today the plain-JS version clamps the position but never disables or fades the button. Chrome saw Next stay enabled at "2 / 2" on the "in a bar" case.

The React reference is `components/widgets/slider-pager.js`. Its header comment says: at either end the button fades (`opacity-25`) and is disabled. Match that.

## Rules for this branch

- Merge master into the branch. Do not rebase. Do not force-push. Use: `git fetch origin && git merge --no-edit origin/master`.
- Conflicts: for `dist/marccent.js`, do not hand-merge. Take either side, then run `npm run build` to regenerate it. For `markup/reference.json`, do not hand-merge: run `npm run markup` to regenerate it. For any other file, keep both sides' intent and list each conflicted file in the PR body.
- Do not change `components/`, `styles/` (except if the opacity class is missing, see step 3), `docs/` (except nothing), or `markup/settings.json`.

## Exact steps

1. In `wt/026`, run `git fetch origin && git checkout claude/026-slider-pager && git merge --no-edit origin/master`. Note the result in the PR body.
2. Open `core/slider-pager.js`. In `connectPager`, find the function `show` (it sets the count text). Right after it sets the count, add the end state. Write this code, replacing `show` with:
   ```js
   const show = () => {
     if (count) count.textContent = `${swiper.snapIndex + 1} / ${swiper.snapGrid.length}`;
     const last = swiper.snapGrid.length - 1;
     const atStart = swiper.snapIndex <= 0;
     const atEnd = swiper.snapIndex >= last;
     if (prev) { prev.disabled = atStart; prev.classList.toggle('opacity-25', atStart); }
     if (next) { next.disabled = atEnd; next.classList.toggle('opacity-25', atEnd); }
   };
   ```
   Note: `prev` and `next` are declared further down in the same function (`const prev = pager?.querySelector(...)`). Move those two `const` lines above `show` so `show` can see them. Do not change the rest of `connectPager`.
3. Check the class `opacity-25` exists in the theme's CSS: run `grep -rn "opacity-25" styles/ | head`. If it is missing, stop and write that in the PR body. Do not add a new CSS rule.
4. In the returned undo function, reset the two buttons: `if (prev) { prev.disabled = false; prev.classList.remove('opacity-25'); }` and the same for `next`.
5. Test: add `tests/e2e/slider-pager-ends.spec.mjs`. It opens the cases page at 1280 px, finds the `#sliderPager` element of the case "in a bar" (the first `[data-component="slider-pager"]`), and asserts: (a) Previous has the `disabled` attribute and the class `opacity-25` at the start; (b) after clicking Next until the count reads `N / N` (N = the total), Next has `disabled` and `opacity-25`; (c) Previous is enabled at the end. Use the existing Playwright setup in `tests/e2e/` (copy the import style of `tests/e2e/slider-pager.spec.mjs`). Run it alone.
6. Run `npm run build` (dist changed), then `npm run markup` only if `markup/reference.json` changed, then `npm test`. `npm test` must exit 0.
7. Commit on `claude/026-slider-pager` with the message "Slider pager: end buttons disabled at the first and last slide (#589, task 038)". Push with `git push origin claude/026-slider-pager` (no force).
8. In the PR #321 body (keep the existing text, add to it): a line "Head: <new sha>" and the sections: "Merged master (conflicts: ...)", "End buttons: step 2 and 4", "Tests: the new spec and the npm test output".

## Done when

- `npm test` exits 0 on the new head.
- The new spec passes alone.
- The PR #321 body names the new head sha.
- Tell Hub the new head sha in your PR body. Hub will then give Marcos the single Chrome check for that head.

## Chrome

Chrome's old result on head 7da7a72 does not count for the new head. The rerun is one check: task 005 on the new head, with console tracking on before the clicks. Hub writes that check after this lands.
