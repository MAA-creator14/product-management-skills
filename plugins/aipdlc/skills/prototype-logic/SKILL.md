---
name: prototype-logic
description: Turn product rules into promises that must always hold, have the user settle tricky examples, then try to break those promises with thousands of generated situations. Use when the user asks "does this logic work", "what are the edge cases", "could this ever go wrong", or wants to de-risk pricing, permissions, calculations, statuses or other rules before building. For screens and flows, use prototype-ui.
---

# Prototype the logic

Rules usually fail in two ways: people never agreed what should happen, or a sequence nobody pictured breaks them. This skill deals with the first by asking, and the second by attacking. Before creating a high fidelity, visually engaging prototype we first need to test whether the data and business logic holds for the user. This skill is designed to do just that.

## 1. Write the promises

Turn the rules into 3 to 7 short statements that must be true **whatever happens**. A product manager should be able to agree or disagree with each one.

- "A receipt is never counted twice."
- "The total always equals the sum of the items shown."
- "Nobody sees another person's receipts, even after an account is merged."

Promises must cover both business rules and data integrity. Consider what happens throughout the lifecycle of important records: creation, updates, deletion, duplication, merging and ownership changes.

Check that related records and calculated values remain consistent when underlying data changes.

Name who gets hurt if each one breaks. Those that lose money, data or trust come first.

## 2. Let the user play the system

Give the user 5 to 8 short situations where the rules could be read in two ways, and ask what **should** happen. Ask before showing any results, and don't offer your own answer first.

> Anna sends the same receipt twice, but the second photo is clearer. What should she see?

Where they hesitate, the rule isn't finished. Record the answer as a decision, or as an open question for the spec. If the user isn't available, choose an answer, mark it assumed, and list it for them.

## 3. Build the smallest working model

Use the product's own code if it exists. Otherwise write only the rules, with no screens, database or styling, in `prototypes/<item>/`. The user's answers from step 2 are its first tests.

Alongside the user's answers from step 2, write example-based tests with predefined inputs and expected outcomes.

Use Given / When / Then:

- Given: Starting data and conditions.
- When: A user action or system event occurs.
- Then: The exact expected outcome.

Include calculations, data relationships and business rules. These tests establish what correct behaviour looks like before attempting to break the model.

## 4. Try to break it

Write a script that makes up random situations and long sequences of actions, and checks **every promise after every step**. Run thousands. Mix in repeats, things arriving out of order, cancellations halfway through, and the extremes of each value. Use a fixed random seed, so that results can be repeated.

Don't rely on random testing alone. Explicitly generate and test:

- Boundary cases: Minimum and maximum values, zero, negative numbers, missing fields and unusually large values.
- Invalid cases: Incorrect formats, incomplete data, duplicate identifiers and unsupported operations.
- Conflicting cases: Simultaneous updates, competing transactions and actions arriving out of order.

Run these alongside random sequences, checking every promise and expected outcome after each step.

When a promise breaks, cut the sequence down to the fewest steps that still break it.

First, break a rule on purpose to check the script notices. If it doesn't, its "all clear" means nothing.

## 5. Tell it as stories

Write each failure as something that happens to a person:

> **Ben is charged twice.** He cancels, then reopens the email and taps Confirm. Two steps. Breaks promise 1.

For each, say whether to fix the rule, change the promise, or accept the risk. The user decides.

## Report

- **Promises:** held or broken, and how many situations were tried
- **Stories:** the shortest version of each failure, worst first
- **Decisions:** what the user settled in step 2, and what's still open
- **Not tried:** anything the model leaves out, such as real services or real data
- **Data integrity:** whether records, relationships and calculated values remained correct across all tests

"Held in 10,000 tries" isn't proof, so don't call it that. Judge the result against the pass mark in the spec.

If it would help the user, add a simple page where they can change the inputs and watch the promises hold or break.

In the pipeline, put this in `prototype.md`, with the stories under "What we learned".
