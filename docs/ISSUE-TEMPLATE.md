# Work order template (the issue is the only work order)

Use this for every piece of work: a bug, a feature, a fix for a problem Hub found, or a docs change. Copy the block
below into the issue body. Fill every field. If a field does not apply, write `none` or "Not applicable, because …".
Do not delete a field.

## Title

`<repo>: <what is wrong or what to build, in plain words>`

Example: `marccent-content: a private field's value leaks through a Loop's where`

## Labels

- `project: <repo>`: the repo that owns the fix.
- One kind label: `bug`, `feature`, `after 1.0`, or `idea`.
- `ticket`: only when marccent-theme must ship the fix and projects wait on it.
- `code` or `chrome`: only when the repo has the label. Otherwise leave it off and name the owner in `Give to`.
- `needs-input`: required when `Needs Marcos` is not `none`.
- Milestone `1.0`: for every `bug` and `feature`. None for `after 1.0` and `idea`.

## Body

```
Give to: Code in <repo>          (or: Give to: Marcos)  (or: Give to: Chrome, for login steps)
Blocked by: none                  (or: Blocked by: #N, the issue that must merge first)
Needs Marcos: none                (or: the exact question, and how to answer it)
Decision: none                    (or: the decision log row IDs, for example D-001)
MDN page checked: not applicable  (or: the exact developer.mozilla.org URL the facts came from)

## Goal
One or two sentences. What must be true when this is done.

## Files
- Exact paths, one per line, and the function or selector in each.
- For a removal: every file and edit, from the step 1 use list (AGENTS.md section 9).

## Steps
1. Numbered, exact steps. Name the branch: issue-<N>-<slug>.
2. Each step is one action with an exact command or an exact edit.

## Checks
- Code: the exact command, and what a pass looks like (for example: `npm test` exits 0 and prints no failure lines).
- Browser, no login: the Playwright check, at 375, 768 and 1280, light and dark, with axe and console errors.
- Browser, login: the Claude in Chrome steps, with the URL, which page, what to look for, and what a pass looks like.

## Done when
- A short list of what is true when the work is finished. Each line can be checked by reading output or the page.

## Notes
Anything else the owner needs. Mark what is inferred rather than read from the code or the docs.
```

## Rules for filling it in

1. The title says what is wrong or what to build, not how.
2. `Files` names real files and real functions. Check that they exist before writing them.
3. `Steps` and `Checks` are written so the owner can run them without asking. No "etc.".
4. `Give to` is the first line of the body, so the owner sees it first.
5. One goal per issue. Two goals, two issues.
6. A question only Marcos can answer goes in `Needs Marcos`, with `needs-input` on the issue. The work that does not need
   the answer goes on. Do not wait.
7. A `Decision` line names the decision log row, and the decision is written in the log in the same turn it is made.
8. When the work is a removal, the body carries the removal steps from AGENTS.md section 9 and says `Closes #<N>` in the PR.
