# Downstream flow

**Purpose.** After a change to marccent-theme (or any shared piece), make sure every project that uses it gets the update, in order, with one issue or one report line per project.

**Sources.** `docs/AGENTS.md` ("Downstream", rules 5 to 7), `docs/projects.json`, `docs/handoffs/hub.md`, `docs/RELEASES.md`, `scripts/affected.mjs`, `scripts/status.mjs`.

## Who does each step

- **Hub**: runs the two commands, sorts the dependents, writes issues, reports.
- **Code in each active dependent**: does the bump or fix from its issue.
- **Marcos**: decides when a frozen project moves; gives each issue to Code.

## Trigger

A merge to marccent-theme master changes a component, token, utility class, setting, markup reference, or the docs that projects read. Also a tag cut ([release-and-tagging.md](release-and-tagging.md)).

## Steps

1. **Name the change**: repo, merged PR, the files, the parts of the theme touched (components, markup, settings, tokens, utilities, docs).
2. **Find the dependents.** In `~/app/marccent-theme`:
   ```
   npm run affected
   ```
   It reads `docs/projects.json` (the script's own rule). If it cannot run, read each project's `uses` and `via` in `docs/projects.json` by hand and say so.
3. **Check the pins.**
   ```
   npm run status
   ```
   It reads each project's pin from its checkout and lists what changed in the theme since.
4. **Sort each dependent**:
   - Active and behind, or broken by the change: one issue in that repo, `project: <repo>`, saying what to bump and what to fix. `Give to: Code in <repo>`.
   - Frozen (`stage` in `docs/projects.json`): one line in the report, no issue.
   - Not affected: one line, with the reason.
5. **Tickets.** If the change ships a `ticket` issue, each waiting project gets an issue to remove its stopgap, and the ticket gets a "Waiting on this" line.
6. **Report the full list** to Marcos: each dependent, its stage, its pin, its issue or the reason for none.

## Order

Core first, then adapters (blocks, content, wp, patterns, kits), then sites (AGENTS downstream rule 7). Do not start downstream work while related core work is open. Hub marks the downstream task `blocked` while a related core task is open.

## Where it waits, and why

- **Marcos's go** for frozen projects and for any bump that is not a plain pin move.
- **Each active dependent's own gate** (its CI and checks).
- **Pin move to a tag.** Dependents pin by tag, so the tag cut is the start. Until the tag exists, downstream waits.

## Handoff text

```
Give to: Code in marccent-blocks. Bump the theme pin to v<version> and run the repo checks. Issue #<N>.
Frozen, checked, no issue: marccent-site-x (stage frozen, pin unchanged).
```

## Measured or known cost

Not measured. Known: `npm run affected` and `npm run status` are local scripts in marccent-theme; they read the workspace checkouts next to it, so they need those checkouts.

## Contradictions in this process

- `docs/WORKING.md` rule 9, `docs/PRODUCT-LINE.md` section 3.5 and `docs/projects.json` disagree on which projects are active (AGENTS open question 1). Step 4 depends on the stage field, so the answer matters here.
- `docs/AGENTS.md` downstream step 2 says `npm run affected` "reads `docs/projects.json`". Task 032 (still `Status: open` on master) adds `npm run affected` to patterns and kits, so it is not there yet.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 12 and 13.
