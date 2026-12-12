---
level: 1
practices: tdd
constraints: no-if, no-else, baby-steps, ping-pong, mute-ping-pong, no-mouse
---

# FizzBuzz

Write a function that takes a positive integer and returns a string:

- `"Fizz"` if the number is a multiple of 3.
- `"Buzz"` if it is a multiple of 5.
- `"FizzBuzz"` if it is a multiple of both 3 and 5.
- The number itself, as a string, in any other case.

## Examples

| Input | Output       |
| ----- | ------------ |
| 1     | `"1"`        |
| 3     | `"Fizz"`     |
| 5     | `"Buzz"`     |
| 15    | `"FizzBuzz"` |

## Part two

Once you finish the first part, the rules change:

- A number that contains a 3, such as 13, is also `"Fizz"`.
- A number that contains a 5, such as 52, is also `"Buzz"`.
- If it meets at least one rule of each kind, such as 51 or 53, it is `"FizzBuzz"`.

## Origin

A children's game for practising division, popular as a kata. More information at [Coding Dojo](https://codingdojo.org/kata/FizzBuzz/).
