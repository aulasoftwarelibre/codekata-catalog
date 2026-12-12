---
level: 1
practices: tdd, incremental requirements
constraints: no-loops, one-indentation-level, short-methods, baby-steps, tcr, tdd-as-if-you-meant-it, ping-pong, mute-ping-pong, no-mouse
---

# String Calculator

Write a function `add` that takes a string of numbers and returns their sum.

Do the steps in order and **don't read the next one until you finish the current one**: part of the exercise is adapting your code to requirements you didn't expect.

## Step 1

Accept zero, one or two numbers separated by commas. The empty string adds up to 0.

| Input   | Output |
| ------- | ------ |
| `""`    | 0      |
| `"4"`   | 4      |
| `"4,7"` | 11     |

## Step 2

Accept any amount of numbers.

## Step 3

A newline also works as a separator: `"2\n3,4"` adds up to 9.

## Step 4

A different separator can be chosen in an optional first line that starts with `//`: `"//;\n2;5"` adds up to 7.

## Step 5

Negative numbers are not allowed. If there are any, throw an error whose message includes all of them: for `"3,-1,-6"`, both -1 and -6 must appear.

## Step 6

Ignore numbers greater than 1000: `"2,1001"` adds up to 2, but `"2,1000"` adds up to 1002.

## Origin

Adapted from the [String Calculator Kata](https://osherove.com/tdd-kata-1/) by Roy Osherove.
