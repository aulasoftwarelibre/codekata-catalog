---
general: true
---

## Constraint: TCR (`test && commit || revert`)

Every time you run the tests, use this command:

    git add . && { mise run test:ci && git commit --no-verify -m tcr || git reset --hard; }

In TypeScript, replace `mise run test:ci` with `pnpm run test:ci`. If the tests pass, it commits. If any test fails, **you lose everything you have written since the last commit**, including the test.

**Why:** it teaches you to move forward in very small changes and never leave green.

**Hints:** before adding a new case, can you refactor to make it trivial? Write both the test and the code that makes it pass before running the command.
