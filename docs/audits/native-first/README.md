# Native-HTML audits (rule: PRODUCT-LINE.md section 4, rule 13)

**What this is for:** each component is checked once against the browser's own HTML (elements, attributes, APIs). The audit says which of our JS pieces native HTML could replace, what JS stays and why. Audits change no code. Marcos OKs the list of changes before any change is made.

**Rule status:** the rule text is not yet approved by Marcos. Audits start only after the rule's PR merges (see the decision line in PRODUCT-LINE.md section 9, dated 2026-12-16).

**How it runs:**
1. One audit task per component, in `docs/tasks/marccent-theme/`, written from `docs/tasks/templates/native-audit.md`.
2. Tasks run in order: the pilot first, then the others one at a time. A task's `Blocked by:` line names the task before it.
3. Each audit is a PR with one file, `docs/audits/native-first/<component-slug>.md`. Code writes it; Hub reads it.
4. Hub sends Marcos the "Changes" list of each audit. Marcos OKs or refuses each change. An OK becomes a `code` issue in marccent-theme, in the 1.0 milestone, with its own task. Core first, then adapters (AGENTS.md, "work flows downstream").
5. No audit is merged while a question for Marcos is open in it (the `support: unclear` rows).

## Status

| Component | Task | Audit file | Status |
|---|---|---|---|
| Form (pilot) | 178 | `docs/audits/native-first/form.md` | Blocked until the rule PR merges |

The other components are not listed yet. The list is written after the pilot is reviewed, so the rule can change first.
