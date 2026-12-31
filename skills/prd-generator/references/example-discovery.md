# Example, part A: from rough outline to discovery brief

The company, people and figures are made up. `example-prd.md` continues the story.

## The rough outline

```text
Claims tracker for the insurance app
- customers keep calling to ask where their claim is, super frustrating for them
- support says approx 35% of tickets are about claim status
- want a tracker in the app: real-time status, expected date, progress bar
- our main competitor launched one last year
- Marta (head of claims) is really keen
- some people claim by phone, not sure what we do about them
- target: cut those tickets by 40% in 3 months
- would like it live before summer
```

## What Claude says first

> It's too early for a PRD, so I'd write a discovery brief. Here's how I judged it:
>
> | Question | Answer | Why |
> |---|---|---|
> | 1. Who has it, and how many? | No | 35% is support's estimate, and nobody has checked it |
> | 2. Why does it happen? | No | Nobody has looked at why they call. If they want to challenge a decision, a tracker won't help |
> | 3. What does it cost? | No | "Super frustrating" has no size yet |
> | 4. Would a tracker help? | No | A competitor and a keen colleague are reasons to look, not evidence |
>
> Is there anything I've missed, or any evidence that points the other way? Three questions:
>
> 1. How many support tickets do you get a month?
> 2. Has anyone read the claim status tickets to see what people ask for?
> 3. What happens if you don't build this?

The user answers: "About 4,000 a month. No, nobody has. We'd probably need to hire in support."

## The brief

# Discovery brief: customers contact us to ask about their claim

**Owner:** [GAP: owner] | **Last updated:** 4 March 2030 | **Status:** Draft

**Decision this informs:** whether to invest in fixing this before summer, and how. Marta decides.

**How sure we need to be:** Confident. If we're wrong, we lose a month or two of engineering time [ASSUMPTION: no estimate yet], but we could switch it off. It isn't small, because it would show personal data.

**Time limit:** one week. Stop sooner if A1 fails.

## What we believe
Customers with an open claim contact support because they can't tell what is happening. It frustrates them, and makes up about a third of support's tickets.

## What we know
- F1: About 35% of 4,000 monthly tickets are about claim status, or 1,400 (Assumed: support's estimate, not yet checked)
- F2: Some customers claim by phone (Validated: known, but the share isn't)

**Evidence against:** nobody has looked yet. Some callers may want to challenge a decision, not see a status.

## What we need to find out

| | Riskiest first | How we'll find out | Time | Carry on if | Stop or rethink if |
|---|---|---|---|---|---|
| A1 | Most callers only want to know the status | AI sorts 200 claim status tickets by reason, with personal details removed. We read 30 to check it | Half a day | At least half only want the status | Fewer than a quarter do |
| A2 | The status in our systems is right | The claims team checks 50 open claims | Half a day | At least 45 are right | Fewer than 40 are right |
| A3 | Customers would look in the app before calling | We interview 10 customers who called recently, and ask what they did first. AI drafts the questions and finds the themes | 3-4 days | At least 6 had opened the app | Fewer than 3 had |
| A4 | Enough claimants use the app or website | Pull last quarter's claims data | An hour | More than half | Fewer than a third |

The numbers are suggestions. Agree them before starting.

## Ideas we're holding back
A tracker in the app. Status emails.

## If we do nothing
Support probably needs to hire. [GAP: cost, support lead]

## Next step
Sort the 200 tickets first, and start inviting customers to interviews the same day. If A1 fails, stop: the other three don't matter.
