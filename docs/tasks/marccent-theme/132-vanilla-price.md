# Task 132: vanilla JS for Price (formatting the amount, the old price and the period)
Status: open
Repo: marccent-theme
Issue: none yet (the queue opens one from this task; label code)
Blocked by: none for the vanilla setup. Task 073 (#759) must merge before the React file is deleted (task 125 or 129 covers that; this task does not delete it).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal

Give components/ui/price.js a plain-JS setup in `core/`, registered with `define('price', ...)`, that renders the same markup as today (`markup/reference.json`, case `price`) and keeps the same settings (`markup/settings.json`, component `Price`). No behavior change. Do not delete components/ui/price.js: task 125 or 129 does that after 073.

## What the React file does (read it, then match it)

- `amount` (number), `currency` (default 'USD'), `locale` (default 'en-US'), `per` (text after a slash), `was` (old price, struck through), `className`.
- Formats with `new Intl.NumberFormat(locale, { style: 'currency', currency })`. Whole amounts show no cents (`minimumFractionDigits: 0` when `Number.isInteger`).
- Splits each amount with `formatToParts`: the cents (`fraction`) and the currency sign (`currency`) are small (`fs-50`); a currency sign after the amount sits on the line (`self-end`); the decimal separator is dropped.
- Screen readers get one `visually-hidden` sentence: "$19.99, per mo, was $29".
- Classes: outer `data-component="price"` with `d-inline-grid auto-cols gap-x-sm items-end nums-tabular`; the old price is an `<s>` with `aria-hidden`.

## Steps

1. Read components/ui/price.js and markup/reference.json (case `price`). Write the same DOM in `core/price.js`: the same classes, the same `aria-hidden` and `visually-hidden` parts, the same text order.
2. Use the same Intl logic. Do not change the locale or currency defaults.
3. Add `define('price', ...)` to core/components.js.
4. Check that `npm run markup -- --check` still passes (the cases page output must not change).
5. Run `npm test`. Paste the output tail in the PR body.
6. Report: the PR body names the task and the file. If the output differs from markup/reference.json, stop and report the diff; do not change the reference.

## Not in this task

- Deleting components/ui/price.js: task 125 (after 073) or task 129 for the remaining files.
- Changing the Price settings or its markup: no.
