# Task 066: carry PR #633's gauge CSS into PR #617's branch
Status: open
Priority: normal (core)
Repo: marccent-theme
Issue: (created with this task; the link is in the PR body)
Blocked by: none
Branch base: agentq/issue-610 (PR #617's own head branch, not master)
Give to: Code in marccent-theme

## Goal

PR #617 (task 030.1, gauge and radar setups) and PR #633 (the same setup, with one CSS fix) have the same JS and markup. The only difference is `styles/components/gauge.css`. Marcos decided (2026-12-11, the card): fold the fix into #617. Then Hub closes #633.

The fix: the speedometer's hub hangs half its height below the dial. Without the fix it covers the readout number. The fix gives the readout room.

One PR, one goal: only this CSS change on #617's branch. Do not change anything else.

## Steps

1. `git fetch origin agentq/issue-610 master` and `git checkout agentq/issue-610`. Do not rebase. Do not force-push.
2. Open `styles/components/gauge.css`. Find the line `/* Speedometer: the dial, then the readout. */` and the rule `.gauge-speedometer { gap: var(--space-sm); }` that follows it.
3. Replace those two lines with exactly these lines:

```css
/* Speedometer: the dial, then the readout. The hub hangs half its height (9% of the dial's width, so 4.5% of the
   gauge's width) below the dial's bottom edge; the readout leaves that space so the hub never covers the number. */
.gauge-speedometer { gap: var(--space-sm); container-type: inline-size; }
.gauge-speedometer .gauge-readout { padding-top: 4.5cqi; }
```

4. Confirm the diff against #633's version. Run `git diff origin/agentq/issue-610 -- styles/components/gauge.css` and paste it. The only change must be these lines. Then run `git diff fa473db -- styles/components/gauge.css` (the #633 head) and paste it: the difference must be only the comment's line breaks, if any.
5. Commit with the message `Speedometer: the hub no longer covers the readout (carried from #633)` and push: `git push origin agentq/issue-610`.
6. Run `npm test` and paste the summary line.
7. Run `npm run e2e` and paste the summary line. If a test fails, paste the failing test names and the axe or assertion output. Do not skip or change a test.
8. Wait for CI on the new head. Paste the names and conclusions of the check runs into the PR body.
9. Report the new head SHA in the PR body, as `New head: <full 40-character sha>`.

## Done when

- The PR's head has the CSS change above, and nothing else new.
- `npm test` and `npm run e2e` pass (or the failure is shown and proven to be on master too).
- CI is green on the new head.
- The PR body states the new head SHA.

## Not in this task

- Closing #633. Hub closes it after this lands, with a link to #617.
- The Chrome check of the new head. Hub writes it as a runner handoff once the head is known.
