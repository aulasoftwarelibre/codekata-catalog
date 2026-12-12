---
level: 2
practices: tdd, design
constraints: no-if, no-loops, one-indentation-level, short-methods, no-primitives, object-calisthenics, tdd-as-if-you-meant-it
---

# Game of Life

Write a function that takes a grid of cells and returns the next generation of Conway's Game of Life.

## Rules

Each cell is alive or dead and has up to eight neighbours, counting diagonals. All cells change at the same time:

- A live cell with fewer than two live neighbours dies.
- A live cell with two or three live neighbours stays alive.
- A live cell with more than three live neighbours dies.
- A dead cell with exactly three live neighbours comes to life.

The grid is finite: there is no life beyond its edges.

## Format

The grid is a list of strings, one per row, all of the same length. `*` is a live cell and `.` a dead one.

## Example

Before:

```text
.....
..*..
..*..
..*..
.....
```

After:

```text
.....
.....
.***.
.....
.....
```

Don't forget the cells on the edges and in the corners.

## Part two

The grid is now infinite. What would you have to change in your design?

## Origin

The game is by John Conway. Adapted from [Game of Life](https://codingdojo.org/kata/GameOfLife/) at Coding Dojo, presented by Emmanuel Gaillot at XP2005. Part two is ours.
