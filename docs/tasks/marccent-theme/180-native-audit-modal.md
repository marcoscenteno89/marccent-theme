# Task 180: Native-HTML audit of Modal
Status: blocked
Repo: marccent-theme
Issue: none
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 178 (the audit before it in the order in docs/audits/native-first/README.md; it must merge first)
Needs Marcos: none

## Goal
Audit the Modal component: which native HTML element, attribute or browser API could replace each piece of its JS, what JS is still needed, and the list of changes. Rule: PRODUCT-LINE.md section 4, rule 13 (native HTML first; JS adds what HTML lacks, for more functionality with less work).

## Files
Look up on MDN first: dialog element and its showModal() method, from https://developer.mozilla.org/en-US/docs/Web. Write the URL you used on the first line of the audit file as `MDN page checked:`.

Write one file: `docs/audits/native-first/modal.md` (from the template in `docs/tasks/templates/native-audit.md`, "Audit file template").

Read (do not change): core/components.js (the modal define and the Modal setup; Modal is one of its shared defines); the Modal entry in `markup/settings.json`; the Modal styles under `styles/components/`; `docs/SUPPORT-MATRIX.md`. If a file named here does not exist on master, write that under "Searched" and continue. To find the rest, run `grep -rn "Modal" core components styles markup | head -80` and paste the output under "Searched".

## Exact steps
1. `git pull` on master. Read PRODUCT-LINE.md section 4, rule 13, and `docs/audits/native-first/README.md`.
2. Run and paste the grep output from the Files section under "Searched" in the audit file.
3. For every JS behavior (handler, timer, state change, DOM write that a native element could do), write one table row. Set `Native?` to `yes`, `partly` or `no`, and name the native feature exactly.
4. For each `yes` or `partly` feature, check `docs/SUPPORT-MATRIX.md`. If it is not listed there, write `support: unclear` in the row. Do not decide it.
5. Write the "Changes" list (file, now, replacement) and the "JS still needed" list. Make no change to any code.
6. Branch `claude/native-audit-modal`. Commit only `docs/audits/native-first/modal.md`. Push with `git push -u origin claude/native-audit-modal`. Open a PR titled `Audit: native HTML for Modal (task 180)`, body `Refs: task 180`, ending with `Give to: Hub`.

## Checks
- Grep output is pasted under "Searched".
- Every grep hit that is JS behavior has a table row.
- Every `yes` or `partly` row has a support answer.
- `git diff --name-only origin/master` prints only `docs/audits/native-first/modal.md`.
- `npm run conformance` passes; paste its last 20 lines into the PR body.

## Pass / Fail
- PASS: all checks pass and the PR is open with `Give to: Hub`.
- FAIL: any check fails. Stop, write the failing check in the PR body, and say `Give to: Hub`.

## Done when
The audit PR is open. Hub reads it and sends the Changes list and any `support: unclear` rows to Marcos.

## Notes
Modal is the dialog case in rule 13: check it against the native `<dialog>` element and `showModal()`. It is second in the order, after Form (task 178), because its dialog is the rule 13 example.
