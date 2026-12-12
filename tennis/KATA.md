---
level: 2
practices: tdd, modelling states
constraints: no-if, no-else, short-methods, no-primitives, object-calisthenics, tdd-as-if-you-meant-it
---

# Tennis

Keep the score of a single tennis game between two players.

## Rules

- Each player's points are called love, 15, 30 and 40, for zero, one, two and three points won.
- A player wins the game with at least four points and at least two more than the opponent.
- If both have won at least three points and are tied, the score is deuce.
- If both have won at least three points and one is ahead by one, that player has the advantage. If they win the next point, they win the game; if they lose it, it is deuce again.

The `Game` class has two methods:

- The one that records a point takes the player who won it, 1 or 2: `point_won_by(player)` in Python and `pointWonBy(player)` in TypeScript.
- `score()` returns the current score as a string, with player 1 first.

You can assume that no more points are played once the game is over.

## Examples

| Points won by          | Score           |
| ---------------------- | --------------- |
| None                   | `"love-love"`   |
| 1                      | `"15-love"`     |
| 1, 2, 2                | `"15-30"`       |
| 1, 1, 1, 2, 2, 2       | `"deuce"`       |
| 1, 1, 1, 2, 2, 2, 1    | `"advantage 1"` |
| 1, 1, 1, 2, 2, 2, 1, 2 | `"deuce"`       |
| 1, 1, 1, 1             | `"game 1"`      |
| 1, 1, 1, 2, 2, 2, 2, 2 | `"game 2"`      |

## Origin

Adapted from [Tennis](https://codingdojo.org/kata/Tennis/) at Coding Dojo.
