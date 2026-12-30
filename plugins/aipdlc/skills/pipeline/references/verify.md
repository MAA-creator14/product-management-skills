# 7 Verify

**Aim:** evidence that it's safe to merge, from someone other than the builder.

1. Commit everything and run `aipdlc run`.
2. Save the change for the reviewer: `git diff <main>...HEAD > .aipdlc/items/<item>/change.diff`
3. Start the `aipdlc:reviewer` agent. Give it the item name, the slice number and its criteria, and paths to `spec.md`, `plan.md` and `change.diff`. Don't describe how the build went or what you think of the code.
4. Fix blocking findings, commit, run the checks and review again. At most 2 rounds, then take what's left to the user.
5. Write `verify-<slice>.md`, one row for each criterion in this slice:

```markdown
| Criterion | Result | Evidence |
|---|---|---|
| AC-1 | Met | Uploaded a 3-page PDF in the browser, total matched |
| AC-2 | Not checked | Needs a real phone |
```

Results are `Met`, `Not met` or `Not checked`. "Tests pass" isn't evidence unless you name the test and what it shows.

6. Open the gate. In plain English, cover what now works, what the reviewer found, what was fixed, and what's still open.
7. After approval, run `gh pr ready <number>` and give the user the link. **They do the merge.** If merging deploys to production automatically, say so before asking: go through Release first, then have them merge.

Any code change after approval reopens this gate.
