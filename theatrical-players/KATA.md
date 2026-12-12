---
level: 3
practices: refactoring, separating calculation from presentation
constraints: no-if, no-loops, one-indentation-level, short-methods
---

# Theatrical Players

A theatre company performs plays at its customers' events. The `statement` function takes an invoice and the list of plays, and returns the bill as text: the price of each performance, the total and the credits earned for future discounts.

The code works, but everything is in a single function: it calculates the prices and credits and builds the text at the same time.

## Your task

The company needs two changes. Before each one, refactor until it is easy to make, without changing the output.

1. **HTML statement:** besides the plain text, it wants the same bill in HTML. Don't duplicate the calculations.
2. **New types of play:** it will also perform histories (`history`) and pastorals (`pastoral`).

| Type | Base price | Audience surcharge | Credits |
| --- | --- | --- | --- |
| History | $350 | $8 for each person above 25 | Those of a tragedy |
| Pastoral | $250 | $4 for each person, from the first | Those of a comedy |

## Before you start

There are already two tests, but they don't cover everything. Review which cases are missing, especially around the audience limits, and add them before touching the code.

## Origin

Example from the first chapter of _Refactoring_ (2nd edition) by Martin Fowler. The code and the tests are adapted from Emily Bache's [Theatrical-Players-Refactoring-Kata](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata), under the [MIT license](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata/blob/main/license.txt) (in `LICENSES/`). The prices of the new types of play are ours.
