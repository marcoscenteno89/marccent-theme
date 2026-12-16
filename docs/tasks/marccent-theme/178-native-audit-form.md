# Task 178: Native-HTML audit of Form (pilot)
Status: blocked
Repo: marccent-theme
Issue: none
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: OK the rule text in PRODUCT-LINE.md section 4, rule 13 (decision card). Until then this task stays blocked. When the rule PR merges, Hub changes Status to open.

## Goal
Audit the Form component: which native HTML could replace each piece of its JS, what JS is still needed, and the list of changes. This is the pilot for the rule in PRODUCT-LINE.md section 4, rule 13. Read that rule first.

The Form is the case the rule was written for: today the component validates in JS, and the browser has built-in validation (`required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`, the Constraint Validation API, `:user-invalid`). JS stays only for what native cannot do: custom messages, fields added or removed while the page runs, and checks that ask a server.

## Files
Write one file: `docs/audits/native-first/form.md`, from the template in `docs/tasks/templates/native-audit.md` ("Audit file template").

Read (do not change):
- `components/ui/form.js` (Form, StepForm, Step, SubmitButton)
- `components/ui/field.js` (Field, Input)
- `components/ui/date-time.js` and `components/ui/button.js` (only where they touch a form)
- `core/forms.js` (define `form` at line 80, define `step-form` at line 101)
- `core/file-drop.js`, `core/tag-input.js` (only the parts that validate or submit a form)
- `markup/settings.json` (the Form entry)
- `styles/components/` form files (only for `:invalid`, `:user-invalid`, `required` styles)
- `docs/SUPPORT-MATRIX.md`

If a file listed here does not exist on master, write that in the audit under "Searched" and continue.

## Exact steps
1. `git pull` on master. Read `docs/PRODUCT-LINE.md` section 4, rule 13, and `docs/audits/native-first/README.md`. Look up Form on MDN first: https://developer.mozilla.org/en-US/docs/Web (the `form` and `input` elements, and the Constraint validation guide). Write the URL you used on the first line of the audit file as `MDN page checked:`.
2. Run and paste the output under "Searched" in the audit file:
   `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>\|validity\|checkValidity\|setCustomValidity\|preventDefault\|FormData\|fetch(" components/ui/form.js components/ui/field.js core/forms.js core/file-drop.js core/tag-input.js`
3. For every hit that is JS behavior (a handler, a validation rule, a submit, a step change), write one table row. For each row decide `Native?` as `yes`, `partly` or `no`. Name the native feature exactly.
4. Cover these questions for the Form as a whole, one row each: (a) required fields; (b) email, phone, URL and number types; (c) pattern and length limits; (d) submit blocked while invalid; (e) error messages shown per field; (f) focus moved to the first invalid field; (g) multi-step (StepForm) moving between steps; (h) success content shown in the form's place; (i) the submit button.
5. For each `yes` or `partly` feature, check `docs/SUPPORT-MATRIX.md`. If it is not listed there, write `support: unclear` in that row. Do not decide it.
6. Write the "Changes" list (one line per change, file and replacement) and the "JS still needed" list. Make no change to any code.
7. Branch `claude/native-audit-form`. Commit only `docs/audits/native-first/form.md`. Push with `git push -u origin claude/native-audit-form`. Open a PR titled `Audit: native HTML for Form (task 178)`, body `Refs: task 178`, and end the body with `Give to: Hub`.

## Checks
- The grep output is pasted in the audit file under "Searched" (step 2).
- Every grep hit that is JS behavior has a table row (step 3). Hits that are not behavior say so with a reason.
- All nine questions in step 4 have a row.
- No `yes` or `partly` row lacks a support answer (step 5).
- `git diff --name-only origin/master` prints only `docs/audits/native-first/form.md`.
- Run `npm run conformance` and paste its last 20 lines of output into the PR body, so the docs-only change is shown to pass.

## Pass / Fail
- PASS: all checks pass and the PR is open with `Give to: Hub` in its body.
- FAIL: any check fails. Stop, write the failing check in the PR body, and say `Give to: Hub`.

## Done when
The PR with the audit file is open. Hub reads it and sends the Changes list and any `support: unclear` rows to Marcos.

## Notes
- Code changes nothing in this task, even where a fix looks obvious. Name it in "Changes" (AGENTS.md, "Do only what was asked").
- The Form's `markup/settings.json` entry, `form` and `step-form` defines are not renamed or removed by this task.
