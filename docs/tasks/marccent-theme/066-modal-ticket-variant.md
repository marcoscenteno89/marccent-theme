# Task 066: Modal's ticket look onto the ticket variant
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#733
Branch base: master
Give to: Code in marccent-theme

## Goal

Modal's ticket look is a second copy of the ticket design. The ticket design is one variant (`markup/variants.json`, `variant-ticket` in `styles/variants.css`), and Card is the only item that declares it (`"on": ["Card"]`). Move Modal onto the variant: add Modal to the `on` list, and remove the duplicate look. Behavior and tests stay the same.

Marcos, 2026-12-10: ticket is a design utility; most items should be able to use it, and more variants will be added later. Keep it as one design, not a shape.

## Why blocked

It is a post-1.0 change (`after 1.0` label on issue #733). The two looks are built differently, so the Modal's look will change on screen: its notched edges are two boxes (`.notch-bottom` and `.notch-top` in `styles/utilities.css`) with a band in the theme gradient, while the variant is one masked box with a stub (`styles/variants.css`). Pick one construction and check it in Chrome before the switch. Do not start until the freeze ends.

## Files

- `markup/variants.json`: add `"Modal"` to `on`.
- `styles/variants.css`: only if the Modal needs a rule the variant lacks (the band, the title size). Use the existing tokens.
- `styles/components/modal.css`: remove `.modal.ticket` (line ~30 to ~40) once the variant covers it.
- `styles/tokens/defaults.css`: `--modal-ticket-width` moves to the variant or stays with a note.
- `components/ui/modal.js`: the `variant === 'ticket'` branches (lines ~11 to ~68) switch to the variant class.
- `markup/reference.json`, `markup/cases.json`: the ticket case for Modal (lines ~439 and ~468) keeps its name.

## Exact steps

1. Read `components/ui/modal.js`, `styles/components/modal.css`, `styles/variants.css` and `markup/variants.json`.
2. Write the Modal's ticket look with the variant, in one PR. Keep the Modal's behavior: focus, the close button and the dialog's events do not change.
3. Remove `.modal.ticket` and the duplicate tokens in the same PR.
4. Run `npm test`. It must end with exit code 0. Paste the last 5 lines in the PR body.
5. Run `git grep -n "\.modal\.ticket\|modal-ticket-width"` and paste the output. The old names must be gone, except the token if you keep it.
6. Hub writes the Chrome task for the cases page (Modal, ticket case, at 375, 768 and 1280 px, light and dark). Code does not run Chrome.
7. PR body: the task path, the outputs of steps 4 and 5, and `Give to: Hub`. The PR uses `Closes #733`.

## Checks

- `npm test` exits 0.
- `git grep` shows no `.modal.ticket` rule left.
- Chrome PASS on the head commit (Hub runs it).

## Done when

Modal takes `variant="ticket"` through the variant, the duplicate look is gone, tests pass, and Chrome passes on the head.

## Notes

- Decision source: task 060, "2026-12-10, ticket" note and D2.
- Not a rule change. Not a shape change: `.shape-ticket` stays.
