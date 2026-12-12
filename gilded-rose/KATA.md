---
level: 3
practices: refactoring, characterization tests
constraints: no-if, no-else, one-indentation-level, short-methods
---

# Gilded Rose Requirements Specification

Hi and welcome to team Gilded Rose. As you know, we are a small inn with a prime location in a prominent city ran by a friendly innkeeper named Allison. We also buy and sell only the finest goods. Unfortunately, our goods are constantly degrading in `Quality` as they approach their sell by date.

We have a system in place that updates our inventory for us. It was developed by a no-nonsense type named Leeroy, who has moved on to new adventures. Your task is to add the new feature to our system so that we can begin selling a new category of items. First an introduction to our system:

- All `items` have a `SellIn` value which denotes the number of days we have to sell the `items`
- All `items` have a `Quality` value which denotes how valuable the item is
- At the end of each day our system lowers both values for every item

Pretty simple, right? Well this is where it gets interesting:

- Once the sell by date has passed, `Quality` degrades twice as fast
- The `Quality` of an item is never negative
- **"Aged Brie"** actually increases in `Quality` the older it gets
- The `Quality` of an item is never more than `50`
- **"Sulfuras"**, being a legendary item, never has to be sold or decreases in `Quality`
- **"Backstage passes"**, like aged brie, increases in `Quality` as its `SellIn` value approaches;
  - `Quality` increases by `2` when there are `10` days or less and by `3` when there are `5` days or less but
  - `Quality` drops to `0` after the concert

We have recently signed a supplier of conjured items. This requires an update to our system:

- **"Conjured"** items degrade in `Quality` twice as fast as normal items

Feel free to make any changes to the `UpdateQuality` method and add any new code as long as everything still works correctly. However, do not alter the `Item` class or `Items` property as those belong to the goblin in the corner who will insta-rage and one-shot you as he doesn't believe in shared code ownership (you can make the `UpdateQuality` method and `Items` property static if you like, we'll cover for you).

Just for clarification, an item can never have its `Quality` increase above `50`, however **"Sulfuras"** is a legendary item and as such its `Quality` is `80` and it never alters.

## Before you start

The program has no tests. Before adding anything, cover what it already does with tests and refactor until the change is easy.

## How to protect the code

Choose one of these techniques:

- **Characterization tests:** write a test for each rule, based on what the code does now.
- **Golden master:** save the full output of the program and check that it doesn't change.

Either way, use coverage to see whether any branch is never executed.

### Golden master

Write a function `simulate` that creates several items, lets the days go by and returns the state of each day as text. Decide which items and how many days you need.

The test saves the output the first time and compares it from then on. Commit the file it generates.

In Python:

```python
from pathlib import Path

APPROVED = Path(__file__).parent / "golden_master.txt"


def test_output_does_not_change() -> None:
    output = simulate()
    if not APPROVED.exists():
        APPROVED.write_text(output, encoding="utf-8")
    assert output == APPROVED.read_text(encoding="utf-8")
```

In TypeScript:

```ts
it('does not change the output', () => {
  expect(simulate()).toMatchSnapshot()
})
```

If you include a conjured item, the output will change when you add the new rule. Review the differences and, if they are what you expected, approve the new output: in Python, delete the file and run the test again; in TypeScript, run `pnpm vitest run -u`.

## When you finish

Delete the comment at the top of the file that disables linter rules, and fix whatever comes up.

## Origin

Kata by Terry Hughes. The requirements are the original text from Emily Bache's [GildedRose-Refactoring-Kata](https://github.com/emilybache/GildedRose-Refactoring-Kata) and the code is adapted from it, both under the [MIT license](https://github.com/emilybache/GildedRose-Refactoring-Kata/blob/main/license.txt) (in `LICENSES/`). The sections from "Before you start" onwards are ours.
