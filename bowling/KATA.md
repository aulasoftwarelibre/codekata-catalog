---
nivel: 2
practica: tdd, diseño
---

# Bowling

Calcula la puntuación de una partida de bolos de un solo jugador.

## Reglas

- La partida tiene 10 turnos. En cada uno hay hasta dos tiradas para derribar 10 bolos.
- **Turno normal:** si quedan bolos en pie, suma los derribados.
- **Semipleno** (_spare_): si caen los 10 en dos tiradas, suma 10 más los bolos de la siguiente tirada.
- **Pleno** (_strike_): si caen los 10 en la primera tirada, acaba el turno y suma 10 más los bolos de las dos tiradas siguientes.
- **Décimo turno:** un semipleno da derecho a una tirada extra y un pleno, a dos. Solo sirven para calcular la bonificación.

La clase `Game` tiene dos métodos:

- `roll(pins)` registra los bolos derribados en una tirada.
- `score()` devuelve la puntuación total. Solo se llama al acabar la partida.

Puedes suponer que todas las tiradas son válidas.

## Ejemplos

| Partida               | Puntuación |
| --------------------- | ---------- |
| 20 tiradas de 0       | 0          |
| 20 tiradas de 1       | 20         |
| 6, 4, 3 y el resto 0  | 16         |
| 10, 2, 5 y el resto 0 | 24         |
| 21 tiradas de 5       | 150        |
| 12 plenos             | 300        |

## Origen

Adaptación de [The Bowling Game Kata](http://butunclebob.com/ArticleS.UncleBob.TheBowlingGameKata) de Robert C. Martin.
