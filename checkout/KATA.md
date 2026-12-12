---
level: 2
practices: tdd, design, decoupling
constraints: no-if, no-primitives, no-getters, object-calisthenics, tdd-as-if-you-meant-it
---

# Checkout

Write a supermarket checkout that calculates the total price of the items scanned.

## Rules

Each item is identified by a letter and has a unit price. Some also have a special price when you buy several. This week's prices, in cents, are:

| Item | Price | Special price |
| ---- | ----- | ------------- |
| A    | 50    | 3 for 130     |
| B    | 30    | 2 for 45      |
| C    | 20    |               |
| D    | 15    |               |

- Items can be scanned in any order: with B, A and B, the two Bs get the special price.
- The special price applies as many times as possible. The remaining items are charged at the unit price.
- Prices change often, so the checkout receives the pricing rules when it is created. You choose their format.

The `Checkout` class has two methods:

- `scan(item)` adds an item.
- `total()` returns the price of what has been scanned so far. It can be called at any time.

## Examples

| Items            | Total |
| ---------------- | ----- |
| None             | 0     |
| A                | 50    |
| C, D, B, A       | 115   |
| A, A, A          | 130   |
| A, A, A, A       | 180   |
| B, A, B          | 95    |
| D, A, B, A, B, A | 190   |

## Part two

Add a new type of offer, such as "buy two, get one free" or a price by weight. If you have to change `Checkout`, look for a design where it doesn't know how each offer works.

## Origin

Adapted from [Kata09: Back to the Checkout](http://codekata.com/kata/kata09-back-to-the-checkout/) by Dave Thomas. Part two is ours, based on the questions he raises at the end.
