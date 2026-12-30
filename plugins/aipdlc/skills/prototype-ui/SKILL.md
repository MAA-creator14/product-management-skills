---
name: prototype-ui
description: Prepare a small task test with real people, using the roughest prototype that can answer the question and comparing two or three ways of sharing the work between person and product. Use when the user asks "what should this look like", "will people understand this", wants UI options, or needs to test a design before building. For testing rules or calculations, use prototype-logic.
---

# Prototype the UI

The result of this skill is what happened when people tried it, not a set of screens. Screens are only the equipment.

## 1. Write the task before the design

- **Situation:** who the person is, what just happened, and what they want. Don't use any words that will appear on screen.
- **Done means:** what they'd have at the end, that an observer could confirm.
- **Eval 1: Task success** - Can the user achieve the intended outcome? For example: can the user successfully save the receipt with the correct total?
- **Eval 2: Error recovery** - Can the user identify and correct mistakes without starting again? If the AI extracts the wrong amount, can the user correct it and successfully save the receipt? Count everyone who was shown a mistake, including those who didn't notice it.
- **The question:** the one thing you need to learn, and the pass mark from the spec. If there isn't one, agree it with the user now. Set a pass mark for each eval too, before the first session.

> You bought paint for a job this morning. Make sure you'll be able to claim for it. *Done means the receipt is saved with the right total.*

**Does the product use AI output?** These sessions show whether people can use it and catch its mistakes, not how often it's right. Measure output accuracy separately with `aipdlc:evals`, on real examples run through the actual model. Never report a good session as proof of accuracy.

## 2. Write it as a conversation

Before any layout, write the task as a dialogue between the person and the product. Write two or three versions with a different **split of the work**:

- **Person leads:** they decide each step, and the product responds
- **Product asks:** it leads with one question at a time
- **Product acts:** it does the job, then shows the result to check or undo

Go through them with the user and drop any that sound wrong. This is the cheapest point to change your mind, and one version is enough if only one makes sense.

## 3. Use the roughest version that answers the question

| Question | Enough |
|---|---|
| Do they understand the words and the idea? | The dialogue, or a sketch |
| Can they find their way through? | Linked screens with fixed content |
| Do they trust or correct what the product produces? | A working version with believable data, including one mistake |

Build only what the task touches, in `prototypes/<item>/` or a route containing `/prototype/`. Try it yourself first, including at phone size, using only the keyboard, and with large text.

## 4. Prepare the session

Give the user a one-page kit:

- **The task card** to read out, word for word
- **What not to say:** no hints, and no explaining the design. If someone asks, reply "What would you expect?"
- **A sheet per person:** finished or not, time, first thing they tapped, where they stopped, exact words
- **Order:** swap which version goes first from one person to the next. If the test hides something, such as a planted mistake, show each person only one version, because they'll look for it the second time.

Aim for five people like the real user, or five per version if each person sees only one. Colleagues who know the product don't count. **The user runs the sessions. You can't stand in for a participant,** and neither can another AI.

## 5. Read the results

Put what people did ahead of what they said. Look for the same stumble in different people. Then compare with the pass mark.

## Report

```markdown
**Question:** <what we needed to learn>
**Who tried it:** <how many, and who they were>

| Version | Finished without help | Where they got stuck | Said, word for word |
|---|---|---|---|

| Eval | Result | Pass mark | Met, missed or not tested |
|---|---|---|---|
| Task success | <4 of 5 people> | <agreed before testing> | |
| Error recovery | <3 of the 5 shown a mistake noticed and fixed it> | <agreed before testing> | |

**Output accuracy:** <link to the evals result, "not measured yet", or "no AI output">
**Against the spec's pass mark:** <met, missed or not tested>
**Keep:** <what worked, from any version>
**Still unknown:** <what this didn't test>
```

With no sessions yet, write "not tested with people". The user can still pick the version they prefer, but record that as a preference, not a pass.

In the pipeline, put this in `prototype.md`. Delete the prototype code after the gate, and keep the report and the kit.
