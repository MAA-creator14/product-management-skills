---
name: solution-directions
description: Trace how a problem unfolds step by step, find the points where it could be interrupted, and turn those into at least three competing bets with a quick test for each. Use when the user asks "what are our options", "how could we solve this", "what could we build", or is about to commit to the first idea. For comparing screens for a chosen solution, use prototype-ui instead.
---

# Solution directions

A problem is a chain of events. Most first ideas fix the last link, because that's where the pain shows. This skill looks at the whole chain, then frames each option as a bet the user can accept or refuse.

You need an agreed problem. If there isn't one, use `aipdlc:frame-problem` first.

## 1. Trace the chain

Write 4 to 7 steps, from what starts the problem to what it finally costs. Use one real example from the research and mark any step you're guessing.

> Buys supplies → gets a paper receipt → puts it in a pocket → forgets it → can't find it in January → pays more tax

## 2. Break it in different places

For each step, ask: **what if this step never happened, or no longer mattered?** Write down every answer, including dull ones, such as a phone call, a changed deadline or a policy.

Pick three to five that break the chain at **different steps**. Two ideas that break the same step compete with each other, so keep the stronger one and note the other.

## 3. Write each one as a bet

Say what we'd have to believe, what we'd lose if we're wrong, and what we could learn within a week without building the product.

## 4. Add "do nothing"

Describe what happens over the next six months if nobody acts. If that's bearable, say so. It isn't one of the three.

## Output

Save as `direction.md` in the item folder, or where the user asks.

```markdown
# Directions: <problem>

**The chain:** <step> → <step> → <step> → <cost>
**Guessed steps:** <which ones, or none>

## Direction A: <plain name>
**How it works:** <what changes for the person, one or two sentences>
**Breaks the chain at:** <step>
**We're betting that:** <belief>
**Reasons to believe it:** <finding, Validated or Assumed, or "none yet">
**Reasons to doubt it:** <the best argument against>
**If we're wrong, we lose:** <time, money, trust>
**One-week test:** <what to do, and the result that would change our mind>

## If we do nothing
<The next six months>

## How to choose
- Choose A if you believe <...>
- Choose B if you believe <...>
- Choose C if you believe <...>
```

"How to choose" should let two sensible people pick differently. If every line points to the same direction, the others are too weak, so go back to step 2.

Don't say which one you'd pick in the document. If asked, answer in conversation and say which belief it rests on.
