# 8 Release

**Aim:** go live knowing how to get back.

Write `release-<slice>.md`:

```markdown
**Preview checked:** what was tried on the preview, and the link
**Rollback:** the exact steps, who does them, and how long it takes
**Watch after release:** what to look at, for how long, and what would trigger a rollback
```

- Check settings that differ between preview and production: keys, database changes, email and payment modes.
- The gate comes **before** production. If nothing goes live in this slice, say so on the card.
- After release, check what you said you'd watch and report back.
- If something breaks, say what you see and propose a fix or rollback. Don't act on production without a yes.
- When the slice is live, start the next one. After the last slice, tell the user the Learn date.
