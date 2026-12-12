---
practices: tdd, pasos pequeños
---

# Diamond

Escribe una función que reciba una letra mayúscula y devuelva un rombo que empiece por `A` y tenga esa letra en su punto más ancho.

Con `C`:

```text
  A
 B B
C   C
 B B
  A
```

Con `A`, el rombo es solo `A`.

Las líneas se separan con un salto de línea. No hay espacios al final de las líneas ni salto de línea al final del texto.

## La dificultad

Los tests de `A` y `B` pasan con muy poco código, pero el de `C` parece exigir la solución completa de golpe. Busca tests que te permitan avanzar en pasos más pequeños: la secuencia de letras, el sangrado, los espacios interiores, la simetría...

## Origen

Adaptación del ejercicio Print Diamond de Seb Rose. En [Recycling tests in TDD](https://claysnow.co.uk/recycling-tests-in-tdd/) explica una forma de resolverlo: léelo al terminar.
