# Fix route

For bugs, dependency updates and copy changes that add **no new behaviour**. One gate: Verify.

1. `aipdlc new fix <name> --title "..."`, then `git switch -c fix/<name>`
2. Find the cause before changing anything. For a bug, write a test that fails first.
3. Make the smallest change that works. Commit, then `aipdlc run`.
4. Follow [verify.md](verify.md), with slice 1. Use one row, `AC-1`, for "the problem is gone". Tell the reviewer it's a fix and what was broken, because there's no spec.
5. If merging goes straight to production, say so on the gate card. A fix has no separate Release gate.
6. After the user merges, run `aipdlc close <name>`.

The check refuses fixes that touch sign-in, payments, personal data or the database. Start a feature item for those. If it's a false alarm, the user can change `sensitivePaths` in the config.

**Urgent production problem?** Tell the user the fastest safe option, usually a rollback, and let them decide.
