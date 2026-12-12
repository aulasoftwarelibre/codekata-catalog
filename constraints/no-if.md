## Constraint: no `if`

You can't use `if`, `else`, the ternary operator, `match` or `switch`. Hiding the condition in a `while` or an `and`/`&&` doesn't count either.

**Why:** it pushes you to look for alternatives to conditionals, such as polymorphism or dictionaries.

**Hints:** can you turn each case into a class? Or into a dictionary entry?
