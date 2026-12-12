---
level: 1
practices: tdd
constraints: no-loops
---

# Prime Factors

Write a function that takes a positive integer and returns the list of its prime factors, from smallest to largest. If a factor is repeated, it appears as many times as it divides the number.

## Examples

| Input | Output               |
| ----- | -------------------- |
| 1     | `[]`                 |
| 2     | `[2]`                |
| 4     | `[2, 2]`             |
| 12    | `[2, 2, 3]`          |
| 97    | `[97]`               |
| 360   | `[2, 2, 2, 3, 3, 5]` |

Add the tests one at a time, from the smallest number up, and write only the code each one needs. Watch how the algorithm gets simpler as it becomes more general.

## Origin

Adapted from [The Prime Factors Kata](http://butunclebob.com/ArticleS.UncleBob.ThePrimeFactorsKata) by Robert C. Martin.
