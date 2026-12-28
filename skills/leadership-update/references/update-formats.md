# Update formats

Keep one set of facts and change the emphasis for each reader. The figures and statuses must match across versions that cover the same date.

| | Manager | CPO |
|---|---|---|
| How often | Weekly | Every two to four weeks |
| Comes first | Early signals, because they can act on them now | Results, with signals as evidence of what comes next |
| Compares with | Last week | The last CPO update |
| Decisions | Those the manager can unblock | Major ones, or those that cross teams |
| Length | About 200 words | About 150 words |

A portfolio can add up to 100 words. These are limits, not targets.

**If it's too long, cut in this order:**

1. release news that doesn't explain a goal
2. detail on goals that are on track
3. background the reader already knows
4. the third expanded goal, then the second, leaving one line for each

Never cut a status, a gap, what is still uncovered, a request or a `[GAP: ...]` marker. If the update still doesn't fit, tell the user what is making it long.

## Manager

```markdown
**<Product or area>: update for <date>**

**In short:** <overall status, and whether we'll hit the target at this pace>

**What we're doing about it:** <main action for each goal that is behind, and whether it closes the gap>

**Need from you:** <request, recommendation and date, or "Nothing this week">

**<Goal>: <status>**
- Early signal: <value>, <change since last week>, against <expected> by now
- Result: <value>, against <expected> by now
- Why: <known cause, or "we think...">
- Closing the gap: <action, date, expected effect, and what is still uncovered>

**Other goals**
- <Goal>: <status>. <one line>

**Delivery:** <one line per release, tied to a goal>

**Since last week:** <earlier requests and risks, including any still unanswered>
```

## CPO

```markdown
**<Product or area>: <period>**

**In short:** <overall status and trend, whether we'll hit the target at this pace, and the company or department goal this supports>

**What we're doing about it:** <the plan in one line per goal at most, and whether it closes the gap>

**Need from you:** <decision, recommendation and date, or "Nothing this time">

**<Goal>: <status>**
- Result: <value>, against <expected> by now, <change since the last update>
- Early signal: <value and direction>. <the link, and when the result should respond>
- Closing the gap: <main action, and what is still uncovered>

**Other goals**
- <Goal>: <status>. <one line>

**Trade-off:** <what we are putting first, and what waits>
```

A CPO update is not several weekly updates joined together. Look across them for the trend, and leave out problems that came and went.

If nothing is behind, leave out "What we're doing about it".

"Closing the gap" can include product, go-to-market and commercial work. Each action needs a date and an expected effect, or a plain "no estimate yet".

## Portfolio view

Use this for several products, or one product in several markets.

**Choose one way to split it:**

- the same product in several markets: one line per market, using the same KPI
- several products: one line per product, each with its own KPI
- both: follow the goals. Use one line per market for market goals, and one per product for product goals

Don't report every product in every market. That is a dashboard.

**Put these lines after "Need from you":**

```markdown
**Across the portfolio:** <total if the KPIs match, or how many goals are on track>
- <Market or product> (<launching, growing or mature>): <status>. <value> against <expected>
```

Then expand only the lines that need attention, using the format for the reader. For the manager, the portfolio lines already hold each result, so don't repeat it in the detail.

**Watch for:**

- **Totals that hide problems.** Say when one market's gain covers another's gap.
- **Adding unlike things.** Only add up the same KPI in the same currency. Never invent a combined score.
- **Unfair comparisons.** A new market and a mature one need different expectations.
- **Repetition.** If one cause affects several markets, explain it once.

**Always include the trade-off** when more than one goal is behind: what gets the people or money first, why, and what waits. The numbers may already be on a dashboard. This judgement isn't.

## Two lines to add when they apply

- **Fixed commitments:** regulatory or contractual deadlines, with their status. They matter even if no KPI moves.
- **Work outside our goals:** significant work that supports none of the goals, and why it is being done.
