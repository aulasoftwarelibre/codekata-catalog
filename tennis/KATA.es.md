---
practices: tdd, modelado de estados
---

# Tennis

Lleva el marcador de un solo juego de tenis entre dos jugadores.

## Reglas

- Los puntos de cada jugador se llaman _love_, 15, 30 y 40, según haya ganado cero, uno, dos o tres.
- Gana el juego quien consigue al menos cuatro puntos y dos más que el rival.
- Si los dos han ganado al menos tres puntos y van empatados, hay iguales (_deuce_).
- Si los dos han ganado al menos tres puntos y uno va por delante por un punto, tiene ventaja (_advantage_). Si gana el siguiente, gana el juego; si lo pierde, vuelve a haber iguales.

La clase `Game` tiene dos métodos:

- El que registra un punto recibe el jugador que lo ha ganado, 1 o 2: `point_won_by(player)` en Python y `pointWonBy(player)` en TypeScript.
- `score()` devuelve el marcador actual como texto, con el jugador 1 primero.

Puedes suponer que no se juegan más puntos cuando acaba el juego.

## Ejemplos

| Puntos ganados por     | Marcador        |
| ---------------------- | --------------- |
| Ninguno                | `"love-love"`   |
| 1                      | `"15-love"`     |
| 1, 2, 2                | `"15-30"`       |
| 1, 1, 1, 2, 2, 2       | `"deuce"`       |
| 1, 1, 1, 2, 2, 2, 1    | `"advantage 1"` |
| 1, 1, 1, 2, 2, 2, 1, 2 | `"deuce"`       |
| 1, 1, 1, 1             | `"game 1"`      |
| 1, 1, 1, 2, 2, 2, 2, 2 | `"game 2"`      |

## Origen

Adaptación de [Tennis](https://codingdojo.org/kata/Tennis/) de Coding Dojo.
