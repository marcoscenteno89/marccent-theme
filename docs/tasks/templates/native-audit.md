# Template: native-HTML audit task (one component per task)

This is a template, not a task. Its folder (`docs/tasks/templates/`) is not a repo folder, so Code does not take it.
To write an audit task, copy this file to `docs/tasks/marccent-theme/<NNN>-native-audit-<component>.md`, using the next free number in that folder, and fill every `<...>`. Rule: PRODUCT-LINE.md section 4, rule 13 (native HTML first).

---

```
# Task NNN: Native-HTML audit of <Component name>
Status: blocked
Repo: marccent-theme
Issue: none
Branch base: master
Give to: Code in marccent-theme
Blocked by: <the task that must merge first, for example task 178 for the Form pilot, or none>
Needs Marcos: <the exact question, or none>
```

## Goal
Find out, for the component `<Component name>` (its markup in `markup/settings.json`, its JS in `core/<file>.js` or `components/<file>.js`, its CSS in `styles/components/<file>.css`):
1. which native HTML element, attribute or browser API could replace each piece of JS;
2. what JS is still needed, and why native cannot do it;
3. the list of changes that would follow.

This task writes an audit. It changes no code. The changes come later, as their own tasks, after Marcos OKs the audit.

## Files
- Write one file: `docs/audits/native-first/<component-slug>.md` (use the template below).
- Read only: the component's files listed in the header above, and `docs/SUPPORT-MATRIX.md`.

## Exact steps
1. Run `git pull` on master. Read `docs/PRODUCT-LINE.md` section 4, rule 13, and `docs/audits/native-first/README.md`.
1a. Look up the native feature on MDN (https://developer.mozilla.org/en-US/docs/Web, from the index). Write its URL on the line `MDN page checked:` at the top of the audit file.
2. List every function, event handler and timer in the component's JS. Run `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" <JS files>` and paste the output into the audit file under "Searched".
3. For each item from step 2, write one row in the table of the audit file (template below). Decide `Native?` as one of: `yes` (native does it fully), `partly` (native does part, JS does the rest), `no` (native cannot do it). For `yes` or `partly`, name the native feature exactly (element, attribute or API name).
4. For each native feature named in step 3, check `docs/SUPPORT-MATRIX.md`. If the feature is not in that file, or its support is not listed there, write `support: unclear` in the row and do not decide it. The row goes to Marcos.
5. Write the "Changes" list: one line per change that would follow (file, what it does now, what replaces it). Do not make any of the changes.
6. Write the "JS still needed" list: one line per JS piece that stays, with the reason native cannot do it.
7. Commit the audit file only. Branch name: `claude/native-audit-<component-slug>`. Open a PR titled `Audit: native HTML for <Component name> (task NNN)` with `Closes` line: `Refs: task NNN` (no issue).
8. In the PR body, paste: the grep output from step 2, the table, and the two lists. End the body with `Give to: Hub`.

## Audit file template

```
# Native-HTML audit: <Component name>
Task: NNN. MDN page checked: <exact URL>. Head: <full sha>. Date: <YYYY-MM-DD>.

## Searched
<the grep output from step 2>

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|

## Changes
- <file>: <now> → <native replacement>

## JS still needed
- <file>:<line>: <what it does>. Native cannot: <reason>.

## Open for Marcos
- <question, or none>
```

## Checks
- `grep` output is pasted (step 2). No row is missing: every grep hit is in the table or marked "not JS" with a reason.
- Every `yes` or `partly` row names a feature that is either in `SUPPORT-MATRIX.md` or marked `support: unclear`.
- No file other than `docs/audits/native-first/<component-slug>.md` is changed (`git diff --name-only master` prints only that path).

## Pass / Fail
- PASS: the audit file exists, all three checks pass, the PR is open and says `Give to: Hub`.
- FAIL: any check fails. Stop, write the failing check in the PR body, and say `Give to: Hub`.

## Done when
The PR is open with the audit file. Hub reads it and sends the Changes list to Marcos.

## Notes
Do not change code in this task even if a change looks obvious. Name it in "Changes" and stop there (AGENTS.md, "Do only what was asked").
