---
name: portfolio
description: Show every AI PDLC feature and fix across projects on one board, and help decide what needs attention. Use when the user asks "what should I work on next", "show the board", "what's waiting on me", or wants to prioritise, park or compare items. To move one item forward, use pipeline instead.
---

# AI PDLC portfolio

Claude can work on several items at once, but the user can only make one decision at a time. The board exists to protect that attention. Finishing beats starting.

The script is `node "${CLAUDE_PLUGIN_ROOT}/scripts/aipdlc.mjs"`, written below as `aipdlc`.

1. Run `aipdlc board`. Stage, idle time and flags are calculated from the records, so don't adjust them. Add `--offline` to skip GitHub.
2. Show it in this order: needs attention, active items, then parked and done in one line.
3. **Merged without an approved Verify** comes first. Offer to check that work now.
4. Suggest an order, with a one-line reason each:
   - priority tier first
   - then items closest to finished
   - then the longest idle
   - no more than one item in Build per project, unless they use separate worktrees
5. Ask which to work on, including "nothing right now". Never start an item because it came top.

**Changing priorities.** The user sets tiers. Don't guess them.
`aipdlc register <item> --tier P1 --why "..."`, run inside that project. Use `--status parked` or `--status active` to pause and resume.

**Gate usefulness.** The board shows how often each gate changed the work. If one is always approved, ask whether its evidence is useful or it has become a habit.

**Working on an item in another project** needs a session in that folder. Then use `aipdlc:pipeline`.

**In Claude chat** there's no script. Ask the user to paste the output of `aipdlc board`, and work from that.
