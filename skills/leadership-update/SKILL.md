---
name: leadership-update
description: Writes a short, regular update from a product manager to their manager (weekly) or CPO (every two to four weeks), built around progress against OKRs and KPIs. Covers one product or a portfolio of products and markets, and pairs each result with the early signals the team can influence. Use when the user asks for a weekly update, CPO update, update for my manager, director or VP of product, OKR or KPI progress update or portfolio update, or says "turn these notes into an update for my boss". Not for customer messages, team announcements or updates to peers.
---

# Leadership update

Help product managers show their leaders the progress they are making against their goals, where the gaps are, and what is being done to close them. The usual failure is a list of finished work that leaves the reader to work out whether any of it mattered in terms of business and customer impact.

## The questions every update answers

For each goal, whoever the reader is:

1. Where are we, against where we should be by now, and will we hit the target at this pace?
2. What changed for customers and the business since the last update, and why?
3. What is the gap?
4. What are we doing about it, and will that be enough?
5. What do we need from the reader? "Nothing" is a valid answer.

Projects and releases support these answers. They get one line each.

Treat go-to-market work like any other action: name the goal it supports, the effect you expect on awareness or adoption, and when.

## Workflow

1. **Settle the reader and the period.** Manager or CPO? What dates does it cover? Ask if it isn't clear.
2. **Gather the material.** Read the user's notes and metrics, `pm-context.md` if it is in the working folder or in `~/.claude/`, and the last update sent to this reader. For a CPO update, also read the manager updates sent since then. If there is a decision log, take major decisions from it.
3. **Set out the goals.** Read `references/goals-and-signals.md`. Label each goal as product or market, pair its result with one or two early signals, and work out the pace, the status and the gap.
4. **Ask up to three questions, once.** Start with whatever would most change the message. This is usually a missing expected value, how much of the gap an action will close, or what the user needs from the reader.
5. **Choose what to expand.** Every goal gets one line. Give detail only on the one to three that are behind, have changed most, or need a decision.
6. **Write the update.** Read `references/update-formats.md` and follow the format for this reader. Use its portfolio view if the user covers several products or markets. `references/example.md` shows one set of notes written for both readers.
7. **Check and cut.** Go through the list below, then count the words. If the update is over its limit, cut it before you deliver, using the order in `references/update-formats.md`. Don't leave the cutting to the user.
8. **Deliver** as `update-<reader>-<yyyy-mm-dd>.md`. Draft only. Never send or post it unless the user asks you to.

## Rules

- **No invented figures or causes.** Mark what is missing as `[GAP: ...]`. Never carry an old figure over as if it were current.
- **Shipping is not impact.** If a metric moved after a release, write "we think" until there is evidence that the release caused it.
- **The plan has to add up.** Say how much of the gap each action should close, and what remains uncovered.
- **Leave normal movement alone.** If a change is within the metric's usual range, say so and don't look for a story.
- **Bad news goes first, in plain words.** Don't place it between two pieces of good news.
- **Write for any channel.** Use short lines and no tables, so the update survives being pasted into Slack, email or Confluence.

## Check before delivering

- Could the reader stop after the opening lines and still know the position, what you're doing about it and what you need from them?
- Does every status match its figures?
- Do the totals, gaps and projections add up?
- If you propose a new target date, does the current pace support it? If not, does the update say what has to speed up?
- Is it within the word limit?
- Is every request specific, with a recommendation and a date?
- Has anything from the last update disappeared without an explanation, including requests nobody answered?

## Tell the user, outside the update

Keep this short, and include only what applies:

- the question the reader is most likely to ask, and whether the update answers it
- a market goal that is behind, so they can tell the market lead before the update goes out
- anything in a CPO update that their manager may not have seen
- news that shouldn't wait for the next scheduled update
