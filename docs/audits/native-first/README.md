# Native-HTML audits (rule: PRODUCT-LINE.md section 4, rule 13)

**What this is for:** each component is checked once against the browser's own HTML (elements, attributes, APIs). The audit says which of our JS pieces native HTML could replace, what JS stays and why. Audits change no code. Marcos OKs the list of changes before any change is made.

**Rule status:** the rule is on master (PR #1064; the MDN reference is PR #1069). Audits run in the order below, one issue each.

**How it runs:**
1. One audit task per component, in `docs/tasks/marccent-theme/`, written from `docs/tasks/templates/native-audit.md`.
2. Tasks run in order: the pilot first, then the others one at a time. A task's `Blocked by:` line names the task before it.
3. Each audit is a PR with one file, `docs/audits/native-first/<component-slug>.md`. Code writes it; Hub reads it.
4. Hub sends Marcos the "Changes" list of each audit. Marcos OKs or refuses each change. An OK becomes a `code` issue in marccent-theme, with its own task. Core first, then adapters (AGENTS.md, "work flows downstream").
5. No audit is merged while a question for Marcos is open in it (the `support: unclear` rows).

## Status

Order: by the JS each component has. Form, then the dialog (Modal), then the components with the most JS in their own file, then the ones that are already native or share a file. Each task is blocked by the one before it.

| Component | Task | Audit file | Status |
|---|---|---|---|
| Form (pilot) | 178 | `docs/audits/native-first/form.md` | Open: issue #1497 (no blocker) |
| Modal | 180 | `docs/audits/native-first/<slug>.md` | Issue #1507, blocked by the row above |
| DataTable | 181 | `docs/audits/native-first/<slug>.md` | Issue #1508, blocked by the row above |
| Calendar | 182 | `docs/audits/native-first/<slug>.md` | Issue #1510, blocked by the row above |
| Map | 183 | `docs/audits/native-first/<slug>.md` | Issue #1511, blocked by the row above |
| Toast (and Alert) | 184 | `docs/audits/native-first/<slug>.md` | Issue #1513, blocked by the row above |
| TagInput | 185 | `docs/audits/native-first/<slug>.md` | Issue #1515, blocked by the row above |
| FileDrop | 186 | `docs/audits/native-first/<slug>.md` | Issue #1516, blocked by the row above |
| Counter | 187 | `docs/audits/native-first/<slug>.md` | Issue #1518, blocked by the row above |
| SliderPager | 188 | `docs/audits/native-first/<slug>.md` | Issue #1519, blocked by the row above |
| Typeset | 189 | `docs/audits/native-first/<slug>.md` | Issue #1521, blocked by the row above |
| Field | 190 | `docs/audits/native-first/<slug>.md` | Issue #1522, blocked by the row above |
| Rating (no JS left) | 191 | `docs/audits/native-first/<slug>.md` | Issue #1524, blocked by the row above |
| Accordion (no JS left) | 192 | `docs/audits/native-first/<slug>.md` | Issue #1525, blocked by the row above |
| Drawer | 193 | `docs/audits/native-first/<slug>.md` | Issue #1526, blocked by the row above |
| Popover | 194 | `docs/audits/native-first/<slug>.md` | Issue #1527, blocked by the row above |
| Tooltip | 195 | `docs/audits/native-first/<slug>.md` | Issue #1528, blocked by the row above |

The 'no JS left' rows (Rating, Accordion) confirm that nothing is left in JS. Components that are not listed are added after these are reviewed.
