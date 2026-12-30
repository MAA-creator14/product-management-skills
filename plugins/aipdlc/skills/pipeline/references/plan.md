# 5 Plan

**Aim:** an approach the user can judge without reading code.

1. Enter plan mode. Read the approved spec, the prototype results and the existing code.
2. Write the plan from [the template](../templates/plan.md). It must include the tag, slices and a rollback.
3. Each slice is something a user could try, in one PR. Every acceptance criterion belongs to a slice.
4. Put the riskiest slice first, not the easiest.
5. Use ExitPlanMode. That approval is the gate, so don't ask again. The hook saves it as `plan.md`.

Explain technical choices by their effect: cost, speed, privacy, and what gets harder later. Flag anything that needs an account, payment or permission from the user.

If plan mode isn't available, say so and stop. The gate can't be recorded without it.
