---
level: 2
practices: tdd, design
constraints: no-if, no-loops, no-primitives, no-getters, object-calisthenics, baby-steps, tcr, tdd-as-if-you-meant-it, ping-pong, mute-ping-pong, no-mouse
---

# Bowling

Calculate the score of a single-player bowling game.

## Rules

- A game has 10 frames. In each one there are up to two rolls to knock down 10 pins.
- **Open frame:** if any pins are left standing, it scores the pins knocked down.
- **Spare:** if all 10 fall in two rolls, it scores 10 plus the pins of the next roll.
- **Strike:** if all 10 fall on the first roll, the frame ends and it scores 10 plus the pins of the next two rolls.
- **Tenth frame:** a spare earns one extra roll and a strike, two. They only count towards the bonus.

The `Game` class has two methods:

- `roll(pins)` records the pins knocked down in a roll.
- `score()` returns the total score. It is only called at the end of the game.

You can assume that all rolls are valid.

## Examples

| Game                    | Score |
| ----------------------- | ----- |
| 20 rolls of 0           | 0     |
| 20 rolls of 1           | 20    |
| 6, 4, 3 and the rest 0  | 16    |
| 10, 2, 5 and the rest 0 | 24    |
| 21 rolls of 5           | 150   |
| 12 strikes              | 300   |

## Origin

Adapted from [The Bowling Game Kata](http://butunclebob.com/ArticleS.UncleBob.TheBowlingGameKata) by Robert C. Martin.
