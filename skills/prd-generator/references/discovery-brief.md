# Discovery brief template

One page, about 400 words. It should let a team start finding out on Monday.

```markdown
# Discovery brief: <the problem, not the feature>

**Owner:** <name> | **Last updated:** <date> | **Status:** Draft

**Decision this informs:** <what someone will decide with the answers, and by when>

**How sure we need to be:** <Fairly sure / Confident / Very sure>. <What we lose if we're wrong, and whether we can undo it>

**Time limit:** <hours, days or weeks>. Stop sooner if <the result that would settle it>

## What we believe
<Who has the problem, when, what it costs them, and why we think it happens. Two or three sentences.>

## What we know
- F1: <finding> (Validated: <source>)
- F2: <finding> (Assumed: <why we think so>)

**Evidence against:** <what points the other way, or "nobody has looked yet">

## What we need to find out
| | Riskiest first | How we'll find out | Time | Carry on if | Stop or rethink if |
|---|---|---|---|---|---|
| A1 | <what must be true> | <smallest useful test, what AI does, what a person does> | <hours or days> | <result> | <result> |

## Ideas we're holding back
<Solutions already suggested. We're not choosing between them yet.>

## If we do nothing
<What happens over the next six months>

## Next step
<Who does what, by when>
```

## Making it useful

- **Three to five assumptions at most.** Put first the one that would sink the idea and that we know least about.
- **Start with why the problem happens.** Teams often test the solution before they understand the cause.
- **Prefer what people do** over what they say they would do. Existing tickets, calls and usage data are often the fastest source.
- **Set "carry on" and "stop" results before testing.** Otherwise any result can look like a yes. Suggest numbers, mark them as suggestions, and let the user decide.
- **Do the quickest test that could settle it first.** If the riskiest assumption fails, the rest may not matter.
- **Stop when you're sure enough.** Choose the level from the table in `evidence-check.md`. More discovery after that is delay.

## Where AI saves time

Suggest AI wherever it would shorten the work, and say what a person still has to do:

| AI can | A person still has to |
|---|---|
| Sort hundreds of tickets, reviews or survey answers by reason | Read a sample of about 30 and correct the categories if they're wrong |
| Draft interview questions, and find themes across transcripts | Talk to the customers, and check the quotes |
| Search competitors' sites and published research | Check the sources that matter |
| Build a rough prototype to test | Watch real customers use it |

- **AI is not a customer.** Answers from made-up customers never count as evidence.
- **Protect customer data.** Check that the company allows the tool to be used with it, and remove personal details first.
- **Allow time for checking.** Sorting may take minutes, but a wrong category can point the whole project in the wrong direction.

When the findings come in, keep the `F` and `A` numbers and carry them into the PRD. Say what each result was, including the ones that went against the idea.
