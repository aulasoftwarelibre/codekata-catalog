---
practices: tdd
---

# Números romanos

Escribe una función que reciba un número entero entre 1 y 3999 y lo devuelva en números romanos.

## Reglas

| Símbolo | Valor |
| ------- | ----- |
| I       | 1     |
| V       | 5     |
| X       | 10    |
| L       | 50    |
| C       | 100   |
| D       | 500   |
| M       | 1000  |

- Los símbolos se escriben de mayor a menor y sus valores se suman: `XVI` es 16.
- I, X, C y M se pueden repetir hasta tres veces seguidas. V, L y D nunca se repiten.
- Para no repetir cuatro veces, se pone un símbolo menor delante de uno mayor y se resta. Solo hay seis casos: `IV`, `IX`, `XL`, `XC`, `CD` y `CM`.

## Ejemplos

| Entrada | Salida     |
| ------- | ---------- |
| 1       | `"I"`      |
| 4       | `"IV"`     |
| 7       | `"VII"`    |
| 10      | `"X"`      |
| 49      | `"XLIX"`   |
| 944     | `"CMXLIV"` |
| 2026    | `"MMXXVI"` |

## Segunda parte

Escribe la función inversa, que recibe un número romano y devuelve el entero. Puedes suponer que el número romano es válido.

## Origen

Adaptación de [Roman Numerals](https://codingdojo.org/kata/RomanNumerals/) de Coding Dojo, que atribuye su primera presentación a Kent Beck en XP2001.
