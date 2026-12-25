# Downstream flow: the steps

**Purpose.** The commands and the order of work after a change to marccent-theme, so every project that uses it gets the update.

**Rules.** The downstream rule, the sort of dependents (active, inactive, not affected), the order (core, adapters, sites) and the "one issue, not a fix" handoff are in [AGENTS.md](../AGENTS.md), section "Downstream". This file gives only the commands.

## Who does each step

Hub runs the commands and writes the issues and the report. Code in each active dependent does the bump or fix from its issue. Marcos decides when an inactive project moves.

## Trigger

A merge to marccent-theme master changes a component, token, utility class, setting, markup reference, or the docs that projects read. Also a tag cut ([release-and-tagging.md](release-and-tagging.md)).

## Steps

1. **Name the change**: repo, merged PR, the files, and the parts of the theme touched (components, markup, settings, tokens, utilities, docs).
2. **Find the dependents.** In `~/app/marccent-theme`:
   ```
   npm run affected
   ```
   It reads `docs/projects.json`. If it cannot run, read each project's `uses` and `via` fields by hand and say so.
3. **Check the pins.**
   ```
   npm run status
   ```
   It reads each project's pin from its checkout and lists what changed in the theme since.
4. **Sort each dependent** with AGENTS "Downstream" step 4.
5. **Tickets.** If the change ships a `ticket` issue, each waiting project gets an issue to remove its stopgap, and the ticket gets a "Waiting on this" line.
6. **Report the full list** to Marcos: each dependent, its stage, its pin, its issue or the reason for none.

## Where it waits, and why

- **Marcos's go** for inactive projects and for any bump that is not a plain pin move.
- **Each active dependent's own gate** (its CI and checks).
- **Pin move to a tag.** Dependents pin by tag, so the tag cut is the start. Until the tag exists, downstream waits.

## Handoff text

```
Give to: Code in marccent-blocks. Bump the theme pin to v<version> and run the repo checks. Issue #<N>.
Inactive, checked, no issue: marccent-site-x (stage inactive, pin unchanged).
```

## Measured or known cost

Not measured. `npm run affected` and `npm run status` are local scripts in marccent-theme. They read the workspace checkouts next to it, so they need those checkouts.

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing" (items 6 and the task 032 note).
