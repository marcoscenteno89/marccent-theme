# Cases page audit (master at 3195119, 2026-12-08)

Read-only audit: every public component from `scripts/public-coverage.mjs` against the cases page. On page: yes means at least one case in `markup/cases.json` with a test file. Spinner means the case renders the loading state.

Totals: 85 rows. Yes: 65. No: 18. Spinner: 2.

| Component | On page | Reason | Covered by |
|---|---|---|---|
| accordion | yes | 1 case(s), test file | - |
| alert | yes | 1 case(s), test file | - |
| animation | yes | 2 case(s), test file | - |
| animations | no | React import; visuals port | task 019 |
| blur | yes | 1 case(s), test file | - |
| board | yes | 1 case(s), test file | - |
| button | yes | 6 case(s), test file | - |
| calendar | yes | 1 case(s), test file | - |
| canvas | no | canvas: moved to 019 by Marcos 2026-12-08 | task 019 (decision on #565) |
| canvas-scanner | no | React import; visuals port | task 019 |
| card | yes | 3 case(s), test file | - |
| card-button | yes | 2 case(s), test file | - |
| card-fan | yes | 1 case(s), test file | - |
| carousel | yes | 1 case(s), test file | - |
| clock | yes | 3 case(s), test file | - |
| code | yes | 1 case(s), test file | - |
| code-tabs | yes | 1 case(s), test file | - |
| compare | yes | 1 case(s), test file | - |
| consent | yes | 1 case(s), test file | - |
| contact | yes | 3 case(s), test file | - |
| core | no | helper, not a component (Marcos 2026-12-08) | task 035 ruling |
| count-up | yes | 2 case(s), test file | - |
| countdown | yes | 1 case(s), test file | - |
| counter | yes | 2 case(s), test file | - |
| data-table | yes | 1 case(s), test file | - |
| date-time | yes | 5 case(s), test file | - |
| designs | no | helper, not a component (Marcos 2026-12-08) | task 035 ruling |
| divider | yes | 2 case(s), test file | - |
| dock | yes | 1 case(s), test file | - |
| drawer | yes | 1 case(s), test file | - |
| editor | no | React only; theme must load (spinner) | task 018 (port) and 037 (default theme) |
| effects | no | no render case; task 020 made the setup, nothing adds a case | NONE: new task 043 |
| expand-button | yes | 1 case(s), test file | - |
| field | yes | 2 case(s), test file | - |
| file-drop | yes | 1 case(s), test file | - |
| form | yes | 1 case(s), test file | - |
| gauge | yes | 2 case(s), test file | - |
| goo | yes | 1 case(s), test file | - |
| graph | no | graph: moved to 019 by Marcos 2026-12-08 | task 019 (decision on #565) |
| grid | yes | 5 case(s), test file | - |
| hex-flip | yes | 1 case(s), test file | - |
| hex-grid | yes | 1 case(s), test file | - |
| hoc | no | helper, not a component (Marcos 2026-12-08) | task 035 ruling |
| icon | yes | 2 case(s), test file | - |
| layout | no | React state; case is on PR #381, not master | tasks 029 and 039 (PR #381) |
| link-preview | yes | 1 case(s), test file | - |
| loading | yes | 1 case(s), test file | - |
| map | yes | 3 case(s), test file | - |
| marquee | yes | 2 case(s), test file | - |
| menu | yes | 4 case(s), test file | - |
| mini-editor | no | React only; theme must load (spinner) | task 018 and 037 |
| mini-theme-editor | spinner | cases exist but render a loading spinner (theme not loaded) | task 037 |
| modal | yes | 2 case(s), test file | - |
| nav | yes | 1 case(s), test file | - |
| orbit | yes | 5 case(s), test file | - |
| pagination | yes | 1 case(s), test file | - |
| palette-cards | no | theme-editor family; case is on PR #306, not master | PR #306: tasks 008, 040; spinner fix 037 |
| palette-swatches | no | theme-editor family; case is on PR #306, not master | PR #306: tasks 008, 040; spinner fix 037 |
| parallax | yes | 1 case(s), test file | - |
| pause-offscreen | no | helper, not a component (Marcos 2026-12-08) | task 035 ruling; allowlist change by Code in 035 |
| popover | yes | 1 case(s), test file | - |
| price | yes | 2 case(s), test file | - |
| radar | yes | 1 case(s), test file | - |
| radial-menu | yes | 1 case(s), test file | - |
| rating | yes | 1 case(s), test file | - |
| scenery | yes | 1 case(s), test file | - |
| scenery-paths | no | no render function | NONE: Marcos decides (new issue) |
| section | yes | 4 case(s), test file | - |
| sidebar | yes | 2 case(s), test file | - |
| slider-pager | no | case is on PR #321, not master | task 038 (PR #321) |
| solar-system | yes | 1 case(s), test file | - |
| stars | yes | 2 case(s), test file | - |
| stat-card | yes | 1 case(s), test file | - |
| step-bar | yes | 1 case(s), test file | - |
| step-form | yes | 1 case(s), test file | - |
| tab-bar | yes | 1 case(s), test file | - |
| tag-input | yes | 1 case(s), test file | - |
| theme-editor | spinner | cases exist but render a loading spinner (theme not loaded) | task 037 |
| timeline | yes | 1 case(s), test file | - |
| toast | no | no render case; task 015 made the setup, nothing adds a case | NONE: new task 043 |
| toggle-button | yes | 2 case(s), test file | - |
| toggles | no | theme-editor family; case is on PR #306, not master | PR #306: tasks 008, 040; spinner fix 037 |
| tooltip | yes | 1 case(s), test file | - |
| trace | yes | 1 case(s), test file | - |
| typeset | yes | 1 case(s), test file | - |
