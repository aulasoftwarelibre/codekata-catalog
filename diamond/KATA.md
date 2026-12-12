---
level: 2
practices: tdd, small steps
constraints: no-if, no-loops, short-methods, tdd-as-if-you-meant-it
---

# Diamond

Write a function that takes an uppercase letter and returns a diamond that starts with `A` and has that letter at its widest point.

For `C`:

```text
  A
 B B
C   C
 B B
  A
```

For `A`, the diamond is just `A`.

Lines are separated by a newline. There are no spaces at the end of the lines and no newline at the end of the text.

## The difficulty

The tests for `A` and `B` pass with very little code, but the one for `C` seems to require the whole solution at once. Look for tests that let you move forward in smaller steps: the sequence of letters, the indentation, the inner spaces, the symmetry...

## Origin

Adapted from the Print Diamond exercise by Seb Rose. In [Recycling tests in TDD](https://claysnow.co.uk/recycling-tests-in-tdd/) he explains one way to solve it: read it when you finish.
