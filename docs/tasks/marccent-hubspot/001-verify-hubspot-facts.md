# Task 001: Verify the HubSpot CLI and module facts
Status: blocked
Repo: marccent-hubspot
Issue: none
Branch base: master
Give to: Code in marccent-hubspot
Blocked by: none (blocked by the marccent-theme 1.0 release, see Notes)
Needs Marcos: H1 and H3 in docs/adapters/hubspot.md section 5 (adapter kind and repo name)

## Goal
Check every item marked [verify] in docs/adapters/hubspot.md section 1, and write the answers into one fact file. No build code.

## Files
- Create: docs/facts.md in marccent-hubspot.

## Exact steps
1. Clone or open marccent-hubspot on branch `issue-none-hubspot-facts` (create it from master).
2. Open https://developers.hubspot.com/docs/cms/building-blocks/modules and the HubSpot CMS boilerplate repository (github.com, HubSpot/cms-theme-boilerplate).
3. For each [verify] item, write one line in docs/facts.md: the item, the answer, the URL where you read it.
4. If a fact is not found, write "NOT FOUND" and the URL you checked. Do not guess.
5. Commit with message "Add HubSpot fact file". Push with `git push -u origin issue-none-hubspot-facts`. Open a PR.

## Checks
- `git diff --stat master` shows only docs/facts.md.
- Every [verify] item in docs/adapters/hubspot.md section 1 has a line in docs/facts.md.

## Done when
The PR is open with docs/facts.md complete. Hub merges it after review.

## Notes
Blocked until the marccent-theme 1.0 release and the answers to H1 and H3. Do not start before that.
