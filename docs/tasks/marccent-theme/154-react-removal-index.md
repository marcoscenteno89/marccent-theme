# Task 154: Map of unticketed React items to their tasks (index)
Status: open (index only, no code)
Repo: marccent-theme
Issue: #221

This index says which task removes each React file that had no task, so nothing is left without an owner before 1.0.

| Component | React file | Removed by |
|---|---|---|
| Accordion, AccordionItem | components/ui/accordion.js | task 141 |
| Alert | components/ui/alert.js | task 142 |
| Board | components/ui/board.js | task 143 (decision first) |
| Button, ButtonIcon | components/ui/button.js | task 021 (and 046 for lib helpers) |
| Icon | components/ui/icon.js | task 144 (blocked by 021, 146, 164, 149, 166) |
| Contact | components/ui/contact.js | task 166 (twin on master: core/contact.js) |
| Loading | components/ui/loading.js | task 145 |
| Rating, Stars | components/ui/rating.js | task 146 |
| Marquee | components/widgets/marquee.js | task 147 |
| CardFan | components/widgets/card-fan.js | task 148 |
| HexGrid, HexFlip, Timeline, TimelineItem | components/widgets/layout.js | task 149 (then task 150 deletes the empty file) |
| Card, Grid | components/widgets/layout.js (exports already gone on master); section.js deleted in #973 | task 150 (file deletion only) |
| Dock, DockItem | components/widgets/nav.js | task 151, then task 131 |
| Pagination | components/ui/pagination.js | task 152 (after PR #620) |
| DateTime | components/ui/date-time.js | task 152 (after PR #641) |
| Goo | components/ui/goo.js | task 152 (decision) |
| LinkPreview | components/ui/popover.js | task 153 |
| Compare, TagInput | components/ui/compare.js, tag-input.js | tasks 139 (PR #948) and 028 |
| Toast | components/ui/toast.js | task 164 (task 043 adds the cases first) |
| MiniThemeEditor | components/theme/mini-editor.js | task 098 (blocked) |
| Stars (Rating file) | components/ui/rating.js | task 146 |
| Animation | components/visuals/animations.js | task 019 |
| Field, Form, StepForm, Step | components/ui/field.js, form.js | task 129 |
| Section, Divider | components/widgets/section.js, divider.js | task 128 |

Not yet mapped and not a React file: Stars has no own settings entry (it is the Rating file's second export), and Timeline, HexGrid and HexFlip are covered in task 149.

## Removal process (every task above)
Before deleting: list every use (imports, markup, cases, tests, CSS, docs, tasks, issues, PRs). After deleting: scan again for orphans. Done only when the scan is clean and merged.
