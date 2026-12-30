---
name: spec
description: Write a product spec (PRD) with user stories, numbered acceptance criteria, non-goals, a failure map, a success metric and the riskiest assumption with a pass mark. Use when the user asks for a PRD, spec, requirements, user stories or acceptance criteria, or wants to turn an idea into something buildable.
allowed-tools: Read(/${CLAUDE_PLUGIN_ROOT}/**)
---

# Spec

One document that says what will be true when this is done, and how we'll know it was worth it. Requirements and stories live together so they can't drift apart.

## Before writing

Read the problem, chosen direction, research and `.aipdlc/context.md` if they exist. If the problem or user is unclear, ask, in one go, at most four questions. Mark anything you assume.

## Writing it

- **Scope:** the smallest version that solves the problem for one group. Everything else is a non-goal, with a reason.
- **Stories:** `As <specific person>, I want <action>, so that <outcome>`. If you can't finish "so that", drop the story.
- **Acceptance criteria:** numbered `AC-1`, `AC-2` and so on across the whole spec, never renumbered. Each one describes something a person can check, with a clear yes or no.
  - Weak: "Upload is fast and easy"
  - Better: "A 5 MB photo shows its total within 10 seconds on a phone"
- **Cover the unhappy paths:** empty, wrong, too big, twice, offline, not allowed. Include accessibility and what happens to personal data.
- **Failure map:** how could this be wrong while looking right? Put the most harmful first. For AI features, use `aipdlc:evals`.
- **Success metric:** one number about user behaviour, with today's value, the target and a check date. "Shipped" isn't a metric.
- **Riskiest assumption:** what would sink this if it were wrong, and is least proven.
- **Pass if:** a number the prototype must reach, set before testing. The user decides it, so suggest one and explain the trade-off.

Don't choose technology here unless it's a real constraint.

## Output

Follow [template.md](template.md). Save as `spec.md` in the item folder, or where the user asks. Then reread it as an engineer who wasn't in the room, and fix whatever they'd have to ask about.
