# Contributing

## Adding a skill

**First, check it's needed.** Add a skill when real work showed a gap, not because a topic seems missing. Similar skills compete, and Claude may pick the wrong one. Improving an existing skill is often better.

### 1. Write it

Create `skills/<name>/SKILL.md`:

```markdown
---
name: pricing-check
description: <What it does.> Use when the user <asks for this, in their own words>. For <similar task>, use <other skill> instead.
---

# Pricing check

<The mistake this skill prevents, in one or two sentences.>

<Steps>

## Output
<A short template, and where to save it>
```

- Keep it under about 100 lines. Put long templates in a separate file.
- It must work without the pipeline.
- It must not approve anything, change records or move an item forward.
- Write it yourself, or check that the licence lets you share it, and give credit.

### 2. Connect it to a stage (optional)

In a project's `.aipdlc/config.json`:

```json
{
  "stages": {
    "research": { "extraSkills": [{ "skill": "aipdlc:pricing-check", "when": "the feature affects price or packaging" }] },
    "spec": { "skill": "acme:company-prd" }
  }
}
```

`extraSkills` adds to a stage. `skill` replaces the default. Either way, the stage's output still has to pass the same check.

### 3. Test it

- It starts from a normal request that doesn't name it.
- It doesn't start for the similar tasks you named.
- The output passes the stage check.
- Add a case under `evals/`.

## Adding a stage

This is a bigger change. Update the stage list and `check` in `scripts/core.mjs`, the guide in `skills/pipeline/references/`, and the tests, together. Ask first whether an extra skill in an existing stage would do.

## Tests

```
node --test tests/*.test.mjs
claude plugin validate .
claude plugin eval . --scaffold --runs 1 --ablation none --allow-tools Write Edit Bash
```

The last one runs real Claude sessions and uses your account.
