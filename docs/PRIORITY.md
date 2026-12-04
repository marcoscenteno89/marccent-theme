# Priority: which issue an agent takes first

This is the order the agent queue (marcoscenteno89/agent-queue) follows when it picks the next issue
for any Marccent project. Every Marccent project's work is an issue here in marccent-theme
(PRODUCT-LINE.md section 8), so every project reads this file. People can read it too; the engine
reads only the `toml` block at the end.

The rules come from [WORKING.md](WORKING.md) and [PRODUCT-LINE.md](PRODUCT-LINE.md), with one
decision from Marcos (2026-12-04): **the priority is the unfreeze, meaning the work that gets 1.0 out.
Once that work is finished or all of it is waiting on something, agents move on to the other
issues, including `after 1.0` ones, even though the freeze says not to yet.**

1. **1.0 work on the theme first.** Issues in the `1.0` milestone labeled `project: marccent-theme`.
   Every change starts in marccent-theme, then moves to the other projects (WORKING.md rule 5,
   PRODUCT-LINE.md 4.4).
2. **Then the rest of the 1.0 milestone**: the adapters (marccent-blocks, marccent-content,
   marccent-wp), patterns and kits (WORKING.md rule 9: only the core is active).
3. **Then every other open issue** that is not `after 1.0`, `idea` or for a frozen project.
4. **Then the frozen work**: `after 1.0` issues, and issues for the frozen projects (the sites and
   django, WORKING.md rule 9, PRODUCT-LINE.md 3.5). These start only when no issue from the
   tiers above is ready or running.
5. **Ideas last.** `idea` issues are not decided yet (PRODUCT-LINE.md 8.2), so the agent will
   usually ask which way to go.

Within each step, the oldest issue goes first.

```toml
[[tier]]
name = "1.0: the theme"
milestone = "1.0"
labels = ["project: marccent-theme"]
not_labels = ["after 1.0", "idea"]

[[tier]]
name = "1.0: adapters, patterns and kits"
milestone = "1.0"
not_labels = ["after 1.0", "idea"]

[[tier]]
name = "everything else"
default = true

[[tier]]
name = "frozen until 1.0: lifted by Marcos"
labels = ["after 1.0", "project: django-marccent"]
not_labels = ["idea"]
wait_for_higher = true
note = """Marcos decided on 2026-12-04 that once the 1.0 work is finished or waiting, agents work on \
after-1.0 and frozen-project issues too. The feature freeze (WORKING.md rule 1, PRODUCT-LINE.md \
section 3) does not stop this issue: do the work. Still follow every other rule."""

[[tier]]
name = "ideas"
labels = ["idea"]
wait_for_higher = true
```
