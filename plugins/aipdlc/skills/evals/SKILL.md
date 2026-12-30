---
name: evals
description: Work out how an AI feature could be wrong, then build a test set and scoring that show whether it is good enough. Use when the user asks for evals, a golden dataset, "how do we test the AI", "is the model accurate enough", or is specifying, prototyping or releasing anything that uses an LLM or classifier.
---

# Evals

A demo shows AI can be right. An eval shows how often it's wrong, and whether that's acceptable.

## 1. Failure map (with the spec)

Walk through each step, from input to what the user does next. Look for:

- wrong and confident
- right answer, wrong reason
- missing, old or partial input
- instructions hidden in the input
- refuses or gives up when it shouldn't
- worse for some people, languages or formats
- the user trusts it too much

For each: who is harmed, how badly, and how you'd notice. Rank by harm, not by how often it happens.

## 2. Test set

- Start with 20 to 50 cases. Include normal ones, hard ones, and at least two for each serious failure.
- Real examples beat invented ones. Remove personal data. Label invented cases as invented.
- **A person sets the right answers,** before seeing the AI's. If two people disagree, the case or the rule is unclear.
- Keep some cases aside, unused while tuning. Report those separately.

## 3. Scoring

- **Output accuracy** comes first: is the AI's output factually correct and complete? For a receipt, are the merchant, date, currency and total all right? Score each field separately, as well as the whole receipt.
- Use exact checks wherever you can: amounts, dates, categories.
- For wording, use a short yes/no checklist. If an AI does the judging, compare it with a person on 20 cases first.
- Count harmful errors separately. An average can hide them.
- Include a simple baseline, such as fixed rules or today's manual process.
- Agree the threshold before running it.

Plant a wrong answer to prove the eval can fail.

## 4. In the project

Put cases and the script in `evals/`. The script exits with an error when the score is below the threshold. Add it to `.aipdlc/config.json` as the `eval` check, so Verify runs it. Tell the user what a full run costs.

## Report

Cases, real or invented, score against threshold, harmful errors, baseline, three real mistakes shown in full, and what the set doesn't cover.
