---
level: 2
practices: tdd, design, incremental requirements
constraints: no-if, no-else, no-primitives, no-getters, object-calisthenics, tdd-as-if-you-meant-it
---

# Mars Rover

Write a function `execute` that moves a rover across Mars. It takes the starting position and a string of commands, and returns the final position.

A position is a string with the x and y coordinates and the direction the rover is facing: `N`, `E`, `S` or `W`. Moving north increases y and moving east increases x.

Do the steps in order and **don't read the next one until you finish the current one**.

## Step 1

`l` turns the rover 90° to the left and `r` to the right, without moving it.

| Input               | Output    |
| ------------------- | --------- |
| `"0 0 N"`, `"r"`    | `"0 0 E"` |
| `"0 0 N"`, `"l"`    | `"0 0 W"` |
| `"0 0 N"`, `"rrrr"` | `"0 0 N"` |

## Step 2

`f` moves the rover one square forward and `b` one square backward, without turning it.

| Input                | Output    |
| -------------------- | --------- |
| `"0 0 N"`, `"f"`     | `"0 1 N"` |
| `"1 1 E"`, `"b"`     | `"0 1 E"` |
| `"0 0 N"`, `"ffrff"` | `"2 2 E"` |

## Step 3

Mars is a grid of 10 by 10 squares, with coordinates from 0 to 9. On leaving by one edge, the rover appears on the opposite one.

| Input            | Output    |
| ---------------- | --------- |
| `"0 9 N"`, `"f"` | `"0 0 N"` |
| `"0 0 W"`, `"f"` | `"9 0 W"` |

## Step 4

There are obstacles on some squares. The function takes their positions as a third argument, in the format you prefer.

If the next square has an obstacle, the rover stays where it is, ignores the remaining commands and reports it. With an obstacle at (0, 3), `"0 0 N"` and `"ffffrf"` return `"0 2 N obstacle"`.

## Origin

A popular kata whose original author we haven't been able to confirm. Adapted from the [Kata-Log](https://kata-log.rocks/mars-rover-kata) version, which credits Victor Farcic. The text format and the size of the grid are ours.
