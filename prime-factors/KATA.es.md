---
practices: tdd
---

# Prime Factors

Escribe una función que reciba un número entero positivo y devuelva la lista de sus factores primos, de menor a mayor. Si un factor se repite, aparece tantas veces como divida al número.

## Ejemplos

| Entrada | Salida               |
| ------- | -------------------- |
| 1       | `[]`                 |
| 2       | `[2]`                |
| 4       | `[2, 2]`             |
| 12      | `[2, 2, 3]`          |
| 97      | `[97]`               |
| 360     | `[2, 2, 2, 3, 3, 5]` |

Añade los tests de uno en uno, empezando por el número más pequeño, y escribe solo el código que pida cada uno. Fíjate en cómo el algoritmo se simplifica a medida que se generaliza.

## Origen

Adaptación de [The Prime Factors Kata](http://butunclebob.com/ArticleS.UncleBob.ThePrimeFactorsKata) de Robert C. Martin.
