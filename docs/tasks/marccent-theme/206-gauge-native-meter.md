# Task 206: decide whether the gauge's native meter replaces its role=meter div (after task 135)

Status: blocked
Repo: marccent-theme
Issue: none
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 135 (Gauge speedometer settings, PR #1090, issue #1089, in progress). Do not edit task 135.
Needs Marcos: Does the native `<meter>` element replace the gauge's `role="meter"` div markup once task 135 has merged? Option A: yes, use `<meter value min max low high optimum>` and drop the aria-value attributes the div carries. Option B: no, keep the div (decision D-030 keeps master's role=meter div).
Decision: D-030 (Gauge keeps master's role=meter div). This task would reverse it only if Marcos answers yes.

## Goal
The gauge renders `<div data-component="gauge" role="meter" aria-valuenow aria-valuemin aria-valuemax>`. A native `<meter>` gives the same role and values without the aria attributes, and adds `low`, `high` and `optimum`. The ring and speedometer drawing would stay as CSS, and the element's styling is limited, so the drawing needs a check first.

## Notes
- Found 2026-12-17 in the optimization audit (docs PR #1091, thread "Plan marccent-theme code optimization").
- MDN page to read and quote: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meter . The coordinator read it on 2026-12-17: `meter` is a scalar in a known range, with attributes value, min, max, low, high, optimum, display only.
- Do nothing until Marcos answers, and until task 135 is merged.
