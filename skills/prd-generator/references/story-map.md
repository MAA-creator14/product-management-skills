# Story map

Story mapping comes from Jeff Patton. It lays out what a user does from left to right, then cuts that journey into releases from top to bottom. In this PRD, the map replaces separate lists of user flows, user stories and milestones.

## When to use it

Use it when the user goes through three or more steps, or when there will be more than one release. For a smaller change, skip the map and list the criteria under one slice.

If there are several types of user with different journeys, or more than about four slices, the map won't fit in a PRD. Map one user here, and suggest a story mapping session for the rest.

## Build it

1. **Write the steps** the user goes through, in order, in their words: "Find my claim", not "Dashboard". Three to six is enough.
2. **Under each step, list what they could do,** most essential first. Include what happens when things go wrong.
3. **Cut the first slice.** Take the least from each step that still lets someone get from start to finish. A slice that perfects one step and skips the others isn't usable.
4. **Check that slice 1 tests the riskiest assumption.** If it doesn't, change it. The easiest work isn't always the right work to do first.
5. **Cut the next slices** by the outcome each one adds. Keep the number small, because later slices will change once you learn from the first.
6. **Link every cell to its acceptance criteria.**

## Format

```markdown
| Slice | <Step 1> | <Step 2> | <Step 3> |
|---|---|---|---|
| **1. <outcome for the user>** | <what they can do> (AC-1) | <what they can do> (AC-2) | <what they can do> (AC-4) |
| **2. <outcome for the user>** | ... | ... | ... |

**Slice 1**
- **Outcome:** <what is different for the user>
- **Should move:** <the metric or early signal>
- **Tests:** <assumption>
```

Leave a cell as "No change" if a later slice adds nothing to that step.

## Name slices by outcome

Weak: "Basic tracker", "Tracker v2"
Better: "Customers don't need to call for a status"

An outcome lets the team drop work that doesn't help. A feature name doesn't.

## Tell the user it's a draft

The value of a story map is the conversation it starts. Suggest that they walk through it with design and engineering, and ask: "What's missing? What could we leave out of slice 1?"
