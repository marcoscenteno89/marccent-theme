# Task 002: forms on the cases page (PR #278, head a8ed4a7b1)
Status: open
Repo: marccent-theme
Issue: #221 (vanilla JS only; task 014)
Install: the cases server from head commit a8ed4a7b121ba1f4984071df5be2d6617e0cbb73 (none needed on wp.localhost)
Give to: Chrome

Notes: open. Check the forms cases: form "name and email" and stepForm "two steps". Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.


Notes: blocked. PR #278 has a merge conflict with master at 45fb177, so its head is not final. Hub changes this to `open` and writes the final head commit here once the conflict is fixed and reviewed. Start only after the head commit is the one written in this file's Install line.

Goal: check the plain-JS Form and StepForm on the cases page.

## Where

- http://localhost:<port>/#form
- http://localhost:<port>/#stepForm

`<port>` is the port Marcos gives you.

## Steps

1. On `#form`, submit with a required field empty.
2. On `#form`, fill every field and submit.
3. On `#stepForm`, on step 1, leave a required field empty and press Next.
4. On `#stepForm`, fill step 1 and press Next. Look at the step tabs.
5. On `#stepForm`, go to the last step and submit.

## Pass when

1. The browser's own message appears at the empty field. Nothing else changes.
2. The submit button shows a spinner, then a check icon, then returns to normal.
3. The step does not change. The browser's message appears at the empty field.
4. Step 2 shows. Its tab shows the current-step state, and Back is enabled.
5. The last step's button reads "Submit". After submitting, the check icon shows.

## Fail when

Any step does not match its Pass line, or a console error appears.

## Not known

- Step 6 (`#rating`, `#field`, `#fileDrop`, `#toggleButton`): the PR does not change these. Report what you see on each, with no PASS or FAIL.

## Report to

Marcos. Always.
