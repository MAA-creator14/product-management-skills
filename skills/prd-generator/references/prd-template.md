# PRD template

One document in two parts. Part 1 is for the people deciding, and should be one to two pages. Part 2 is for the people building and launching, and is as long as it needs to be.

Keep the labels marked * exactly as written, leave out the asterisk, and fill them in. They are the minimum for a complete PRD, and other tools look for them.

## Part 1

```markdown
# PRD: <feature>

**Driver:** <one name> | **Approver:** <one name> | **Last updated:** <date>
**Part 1:** Draft, not yet approved / Approved by <name, date> | **Part 2:** Not started / Draft / Approved by <name, date>

# Part 1: Should we do this?

**Decision needed:** <what, from whom, by when>

**In short:** <the problem, the proposal and the expected result, in two or three sentences>

## Problem
<Who has it, when, what they do today and what it costs them. No solution.>

## Evidence
- F1: <finding> (Validated: <source>)

**Evidence against:** <what points the other way, and how we've allowed for it>

**Cost of waiting:** <what happens if we don't do this now, or "little" if that's true>

## Goal and success
**Goal this supports:** <OKR or KPI, and whether it is a product or market goal>
**Success metric:** * <customer behaviour or business result, today's value, target>
**Check date:** * <YYYY-MM-DD>
**Must not get worse:** <metric, and today's value>
**Would make us stop:** <result>

<The sum that shows the target is realistic>

## Options
| Option | For | Against | Outcome |
|---|---|---|---|
| Do nothing | | | |
| <option> | | | **Recommended** |

**What we're giving up:** <the downsides of this option>

**What we won't do instead:** <the work this team would pause or delay>

## Riskiest assumptions
**Riskiest assumption:** * A1: <what must be true>
**Pass if:** * <a number, set before testing>

- A2: <assumption, the evidence so far, and how we'll test it>

## Non-goals *
- <what someone might expect to be included, and why it isn't>
```

## Part 2

```markdown
# Part 2: How will we build and launch it?
<If Part 1 isn't approved: "This part depends on Part 1 being approved.">

## Story map
<See story-map.md>

## Acceptance criteria
### Slice 1: <outcome> (AC-1, AC-2)
- AC-1: <a result someone can check, yes or no> (F1)
- AC-2: <what happens when it goes wrong> (A2)

### Applies to every slice
- AC-3: <access, privacy, accessibility>

## Failure map *
| How it could go wrong | Who is harmed | How we'd notice | Covered by |
|---|---|---|---|

## Dependencies
- <what we need, from whom, by when>

## Data and privacy
<What personal data is used, where it goes, who can see it>
**AI feature:** * <yes or no>

## Release and go-to-market
| Date | Stage | Who gets it | Move on if |
|---|---|---|---|

- <go-to-market or support activity: the goal it supports, the effect expected, and when>

**Rollback:** <how we'd undo it>

## Designs
<Links, or [GAP: designs]>

## Open questions
- <question, who answers it, by when>
```

## Writing it well

**Cost of waiting and what we won't do.** These are different questions. The first is about the problem getting worse. The second is about what else the same people could be doing. If waiting costs little, say so, because it helps the reader decide.

**Options.** Use at least two real ones besides doing nothing, if there are any. If only one was considered, say so. Don't invent weak ones to make the favourite look good.

**Acceptance criteria.**
Weak: "Customers can easily track their claim."
Better: "The claim shows its current status and the date it last changed."

Say what must be true, not how to build it. A limit such as a time or size needs a source, or an ASSUMPTION marker.

**Release stages.** These are ways of releasing a slice, such as staff only, half of customers, then everyone. They are not slices. Give each stage a "move on if" rule, and check that:

- the group is big enough to show the expected change
- the stage is long enough to see it
- the next slice doesn't start until this one has been judged

**Short PRD.** For small or regulatory work, use: decision needed, problem or rule, success metric, check date, riskiest assumption, pass if, non-goals, acceptance criteria, failure map and AI feature.
