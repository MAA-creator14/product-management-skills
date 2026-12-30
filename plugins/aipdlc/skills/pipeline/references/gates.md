# Gates

## The gate card

Save as `gate-<stage>.md`, or `gate-<stage>-<slice>.md` for Verify and Release. The plan gate doesn't need one.

```markdown
**Decision:** what the user is deciding, in one sentence
**Evidence:** the strongest facts, with file names or links
**Still unproven:** what nobody has checked yet
**Strongest reason to say no:** the best honest case against
**What approval sets in motion:** what happens next, and what becomes hard to undo
```

"None" is rarely true for "Still unproven". A weak "reason to say no" makes the gate pointless, so write the one a sceptical colleague would raise.

## Opening a gate

1. Run `aipdlc check <stage>`. It prints a tag such as `[aipdlc csv-export/spec]`.
2. Show the card in your message, with any warnings (`!` lines) the check printed.
3. Ask **one** question with AskUserQuestion, in the same turn:
   - The question states the decision, the strongest reason to say no, and ends with the tag. The user may only see the question box, so it has to make sense by itself.
   - Options: `Approve`, `Request changes`, `Stop`. Never mark one as recommended.
   - Describe what each option leads to.

Variations:

| Gate | Options |
|---|---|
| direction | One per direction, such as `Approve A: Share link`, plus `Request changes`. With more than 3 directions, put the rest in the question and let the user type. |
| prototype | `Approve`, `Revise spec`, `Stop` |
| learn | `Approve: keep`, `Approve: change`, `Request changes`, `Stop` |

`Revise <stage>` sends the item back to that stage. It works for any stage from research to plan.

## After the answer

The hook tells you what was recorded. If it recorded nothing, the gate is still open.

- **Typed answers are always feedback, never approval.** Act on them, then open the gate again.
- **Changes requested:** make them, check again, reopen the gate.
- **Stop:** the item ends. Say what was learned.

## Skipping

Only when the user asks, without being prompted. Explain in one sentence what risk goes unchecked. Then ask one question ending `[aipdlc <item>/skip/<stage>]`, telling them to choose Other and type `skip: <reason>`. Clicking an option can't skip a stage. This is also how to override a failing Verify.

## If the question tool isn't available

Print the card and numbered options, then stop and wait. Say that hooks can't record this answer, and don't write to the records yourself.
