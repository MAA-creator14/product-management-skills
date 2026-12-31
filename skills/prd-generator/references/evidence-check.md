# Evidence check

The four questions and what to write are in `SKILL.md`. This file helps when an answer is hard to call.

## How sure do we need to be?

Discovery costs time too. Do enough to make a safe decision, then stop. Start with what happens if we're wrong:

| If we're wrong | How sure to be | How much discovery | What the four questions need |
|---|---|---|---|
| Small, and easy to undo | **Fairly sure** | Hours. Use data you already have, then release and measure | "Partly yes" is enough |
| We lose weeks of work, but can undo it | **Confident** | Up to about a week. Data, plus talking to customers | A clear yes to 1, 2 and 3. For 4, see the table in `SKILL.md` |
| Hard to undo, or could harm customers | **Very sure** | Longer. Test with real customers before committing | A clear yes to all four, with 4 based on a test with real customers |

- **The times are a guide.** Discovery should cost much less than the mistake it prevents.
- **People tend to call their own ideas low risk.** Anything that touches payments, personal data, sign-in or regulation is never "small".
- **Between two levels?** Choose the higher one if a wrong idea would harm customers, and the lower one if it would only cost us time.
- **Being wrong about the idea isn't the same as building it badly.** A data leak is a build risk, so it belongs in the PRD's failure map. It doesn't mean more discovery.
- **Don't score confidence as a number.** Say how sure we are and what that rests on.

Matching effort to confidence comes from Itamar Gilad's [Confidence Meter](https://itamargilad.com/the-tool-that-will-help-you-choose-better-product-ideas/), which is worth reading if you want a finer scale.

## Mark each finding

- **Validated:** seen in behaviour or data, or raised independently by several people.
- **Assumed:** everything else, including anything you inferred.

## Look for evidence against

Ask what points the other way before choosing an output. If the user has only evidence in favour, say so. It often means nobody looked. If the decision to build seems already made, say that plainly and ask what could still change it.

## Hard calls

**1. Who and how many.** A number from someone's memory is a no until it's checked. "Every customer" is a no. A small, exact number is a yes.

**2. Why it happens.** Knowing that something happens is not knowing why. "Customers call about claims" is a no. "Most of the calls we read only asked for the status" is a yes. This is the question teams skip most often.

**3. What it costs.** A yes needs a rough size, not a full business case. If the cost is mostly frustration, look for what it leads to, such as complaints, repeat work or people leaving.

**4. Would this solution help.** Judge it separately from the problem, because a real problem can still have the wrong solution. "They said they'd use it" is a no. Watching people use a prototype, or already look for the feature, is a yes. Tests show it helps in principle, so keep the riskiest assumption in the PRD.

**Partly yes?** That's enough for a small idea that's easy to undo. Otherwise treat it as a no, and say what would make it a yes. If the missing piece takes less than a day to find, suggest finding it now instead of writing a brief.

## Exceptions

**Regulatory or contractual work.** The requirement replaces the evidence for the problem. Name the rule and the deadline, and leave its interpretation to a legal or compliance expert. How to meet it may still need discovery.

**Small fixes.** A large or risky change isn't a small fix, whatever the user calls it. Payments, personal data and sign-in are never small.

## Check the target

Work out how much of the problem the solution can reach, then compare that with the target.

> 1,400 tickets a month x 62% that a tracker could answer x 70% from customers who use the app = about 600. A target of 560 fewer would mean removing nearly all of them.

Show this sum in the document. A target that fails it should be changed or explained.
