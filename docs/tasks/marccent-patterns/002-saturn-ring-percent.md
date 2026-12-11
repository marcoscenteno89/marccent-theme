# Task 002: fix doubled percent signs in Saturn's ring

Status: open
Repo: marccent-patterns
Issue: marccent-patterns#5
Branch base: claude/orbit-patterns
Give to: Code in marccent-patterns
Blocked by: none
Needs Marcos: none

## Goal

`patterns/solar-system.html` has two invalid values in Saturn's ring: `width:220%%` and `--ring-hole:55%%`. A doubled `%%` is invalid CSS, so the browser drops both declarations and the ring renders at the wrong size. Change each `%%` to `%`. Nothing else changes.

## Files

- `patterns/solar-system.html` only.

## Exact steps

1. Check out the branch, in this repo:
   `git fetch origin && git checkout claude/orbit-patterns && git pull --ff-only origin claude/orbit-patterns`
2. Confirm the two bad values exist. Run:
   `grep -o '%%' patterns/solar-system.html | wc -l`
   Expected output: `2`. If it is not `2`, stop and report the number.
3. Replace them. Run:
   `sed -i 's/%%/%/g' patterns/solar-system.html`
4. Confirm the fix. Run:
   `grep -o '%%' patterns/solar-system.html | wc -l`
   Expected output: `0`.
5. Confirm the Saturn values are now `220%` and `55%`. Run:
   `grep -o 'width:220%;\|--ring-hole:55%;' patterns/solar-system.html`
   Expected output: two lines, `width:220%;` and `--ring-hole:55%;`.
6. Confirm `atom.html` is unchanged. Run:
   `git diff --stat claude/orbit-patterns -- patterns/atom.html`
   Expected output: nothing. The glow `box-shadow:0 0 2cqi var(--secondary)` in `atom.html` must stay exactly as it is.
7. Commit and push to the same branch. Do not open a new PR:
   `git add patterns/solar-system.html && git commit -m "Fix doubled percent signs in Saturn's ring (refs #5)" && git push origin claude/orbit-patterns`

## Checks

- Step 2 printed `2`, step 4 printed `0`, step 5 printed both lines. Paste the three outputs.
- `npm run patterns` may still fail on the stale theme pin. That is task 003 and is not this task's failure. Say so in the report, and paste the output.

## Done when

- The commit is pushed to `claude/orbit-patterns`.
- PR #4's body has a section `Task 002` with the three pasted outputs and the commit SHA.
- The report ends with `Give to: Hub`.

## Notes

- Do not change any other line. Do not reformat the file.
- Do not touch the atom glow box-shadow.
- Task order on this branch: 002, then 003, then 004.
