---
level: 3
practices: tdd, design, incremental requirements
constraints: no-if, no-else, short-methods, no-primitives, no-getters, object-calisthenics, tdd-as-if-you-meant-it
---

# RPG Combat

Build the combat rules of a role-playing game. There is no map and no other skills: characters can only deal damage and heal.

Do the iterations in order and **don't read the next one until you finish the current one**: part of the exercise is seeing how your design copes with the changes. You can change the methods of the skeleton whenever you need to.

## Iteration 1

- A character starts alive, with 1000 health and at level 1.
- Characters can deal damage to other characters. The damage is subtracted from the target's health.
- If the damage is greater than or equal to the remaining health, health drops to 0 and the character dies.
- Characters can heal other characters, but not the dead ones.
- Health never goes above 1000.

## Iteration 2

- A character cannot deal damage to itself.
- A character can only heal itself.
- If the target is 5 or more levels above the attacker, damage is reduced by 50%.
- If the target is 5 or more levels below the attacker, damage is increased by 50%.

## Iteration 3

- Characters have a maximum attack range: 2 metres for melee fighters and 20 for ranged fighters.
- To deal damage, the target must be in range.

## Pause

Before going on, discuss it with your partner or the group:

- Has any iteration been hard to fit in? Why?
- Does your design make changes easier or get in their way?
- Is everything tested?

## Iteration 4

- Characters can belong to one or more factions. New ones belong to none.
- A character can join and leave factions.
- Two characters that share a faction are allies.
- Allies cannot deal damage to each other.
- Allies can heal each other.

## Iteration 5

- Characters can also damage things, such as a tree with 2000 health.
- Things cannot be healed or deal damage.
- Things don't belong to factions: they are neutral.
- When their health drops to 0, they are destroyed.

## Origin

Adapted from the [RPG Combat Kata](https://www.slideshare.net/DanielOjedaLoisel/rpg-combat-kata) by Daniel Ojeda Loisel, based on the [version by Steve Smith](https://github.com/ardalis/kata-catalog/blob/main/katas/RPG%20Combat.md).
