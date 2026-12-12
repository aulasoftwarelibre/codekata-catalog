---
nivel: 1
practica: tdd, requisitos incrementales
---

# String Calculator

Escribe una función `add` que reciba un texto con números y devuelva su suma.

Haz los pasos en orden y **no leas el siguiente hasta terminar el actual**: parte del ejercicio consiste en adaptar el código a requisitos que no esperabas.

## Paso 1

Admite cero, uno o dos números separados por comas. El texto vacío suma 0.

| Entrada | Salida |
| ------- | ------ |
| `""`    | 0      |
| `"4"`   | 4      |
| `"4,7"` | 11     |

## Paso 2

Admite cualquier cantidad de números.

## Paso 3

El salto de línea también vale como separador: `"2\n3,4"` suma 9.

## Paso 4

Se puede elegir otro separador en una primera línea opcional que empieza por `//`: `"//;\n2;5"` suma 7.

## Paso 5

Los números negativos no están permitidos. Si hay alguno, lanza un error cuyo mensaje los incluya todos: con `"3,-1,-6"` deben aparecer el -1 y el -6.

## Paso 6

Ignora los números mayores que 1000: `"2,1001"` suma 2, pero `"2,1000"` suma 1002.

## Origen

Adaptación de la [String Calculator Kata](https://osherove.com/tdd-kata-1/) de Roy Osherove.
