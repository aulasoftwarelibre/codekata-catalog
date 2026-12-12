---
level: 1
practices: tdd
constraints: no-if, no-loops
---

# Roman Numerals

Write a function that takes an integer between 1 and 3999 and returns it as a Roman numeral.

## Rules

| Symbol | Value |
| ------ | ----- |
| I      | 1     |
| V      | 5     |
| X      | 10    |
| L      | 50    |
| C      | 100   |
| D      | 500   |
| M      | 1000  |

- Symbols are written from largest to smallest and their values are added: `XVI` is 16.
- I, X, C and M can be repeated up to three times in a row. V, L and D are never repeated.
- To avoid four in a row, a smaller symbol goes before a larger one and is subtracted. There are only six cases: `IV`, `IX`, `XL`, `XC`, `CD` and `CM`.

## Examples

| Input | Output     |
| ----- | ---------- |
| 1     | `"I"`      |
| 4     | `"IV"`     |
| 7     | `"VII"`    |
| 10    | `"X"`      |
| 49    | `"XLIX"`   |
| 944   | `"CMXLIV"` |
| 2026  | `"MMXXVI"` |

## Part two

Write the inverse function, which takes a Roman numeral and returns the integer. You can assume that the numeral is valid.

## Origin

Adapted from [Roman Numerals](https://codingdojo.org/kata/RomanNumerals/) at Coding Dojo, which attributes its first performance to Kent Beck at XP2001.
