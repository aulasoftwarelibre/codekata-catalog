## Constraint: no `else`

You can use `if`, but not `else`, `elif`, `else if`, the ternary operator, `match` or `switch`.

**Why:** it teaches you to separate special cases from the general one and to write code that reads from top to bottom.

**Hints:** can you leave early with a `return`? What value works as a default?
