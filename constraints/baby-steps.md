---
general: true
---

## Constraint: baby steps

Set a two-minute timer and repeat this cycle:

1. Write a failing test and make it pass.
2. If all the tests pass before the timer goes off, commit.
3. If it goes off and any test fails, discard your changes with `git restore .` and start again with a smaller step.

Refactor in two-minute cycles too, always with the tests passing.

**Why:** it teaches you to split the problem into small steps and not to be afraid of throwing code away.

**Hints:** if you lose your changes twice in a row, the step is too big. What simpler test could you write?
