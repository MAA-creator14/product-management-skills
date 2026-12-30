# 3 Spec

**Aim:** agree what "done" and "good enough" mean before building anything.

- Output: `spec.md`, covering the approved direction only.
- Two parts need the user's judgement, so ask about them before opening the gate:
  - the **riskiest assumption**: what would sink this if it were wrong
  - **Pass if**: the number the prototype has to reach
- For AI features, use `aipdlc:evals` to write the failure map.
- Changing the spec after approval reopens it and every later stage. Use `aipdlc note` for small clarifications that don't change scope.
