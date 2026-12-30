# 6 Build

**Aim:** one slice, working and committed. There's no gate, because nothing has been proven yet.

1. Create a branch from the main branch: `feature/<item>` for slice 1, `feature/<item>-2` for slice 2, and so on.
2. Build this slice only. Write tests for each of its acceptance criteria, including the failure cases.
3. Use it as a user would. Tests passing isn't the same as working.
4. Commit, then run `aipdlc run`. Fix failures, for at most 2 rounds, then stop and explain.
5. Push the branch and open a **draft** PR. If the repo doesn't allow drafts, wait until Verify is approved.

If you find the plan is wrong, stop and tell the user. A small deviation gets an `aipdlc note`. A change of approach means going back to Plan.

Never put real customer data or secrets in tests, prototypes or records.
