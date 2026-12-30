# 4 Prototype

**Aim:** test the riskiest assumption as cheaply as possible.

| If the risk is... | Use |
|---|---|
| The rules, data or states don't hold up | `aipdlc:prototype-logic` |
| People won't understand or want this shape | `aipdlc:prototype-ui` |
| The AI won't be accurate enough | `aipdlc:evals` on a small test set |
| People won't use or pay for it | A test with real users. You prepare it and the user runs it. |

Use more than one only if the spec names more than one risk. Put prototypes in `prototypes/<item>/`, or a route containing `/prototype/`.

Output, `prototype.md`:

```markdown
**Pass if:** copied exactly from the approved spec
**Result:** what was measured, on how many cases, and whether the data was real or invented
**Outcome:** pass, revise or stop, judged against the number
## What we learned
- what broke, where people got stuck, or what the spec missed
## Limits
- what this doesn't prove
```

- Never adjust "Pass if" after seeing results. If the bar was wrong, use `Revise spec`.
- Your own opinion of a UI isn't a user test. Say who judged it.
- After approval, delete prototype code. Keep the write-up.
