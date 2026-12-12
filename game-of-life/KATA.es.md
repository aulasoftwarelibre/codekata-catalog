---
practices: tdd, diseño
---

# Juego de la vida

Escribe una función que reciba una cuadrícula de células y devuelva la siguiente generación del juego de la vida de Conway.

## Reglas

Cada célula está viva o muerta y tiene hasta ocho vecinas, contando las diagonales. Todas cambian a la vez:

- Una célula viva con menos de dos vecinas vivas muere.
- Una célula viva con dos o tres vecinas vivas sigue viva.
- Una célula viva con más de tres vecinas vivas muere.
- Una célula muerta con exactamente tres vecinas vivas nace.

La cuadrícula es finita: no hay vida más allá de los bordes.

## Formato

La cuadrícula es una lista de textos, uno por fila, todos de la misma longitud. `*` es una célula viva y `.` una muerta.

## Ejemplo

Antes:

```text
.....
..*..
..*..
..*..
.....
```

Después:

```text
.....
.....
.***.
.....
.....
```

No te olvides de las células de los bordes y las esquinas.

## Segunda parte

Ahora la cuadrícula es infinita. ¿Qué tendrías que cambiar en tu diseño?

## Origen

El juego es de John Conway. Adaptación de [Game of Life](https://codingdojo.org/kata/GameOfLife/) de Coding Dojo, presentada por Emmanuel Gaillot en XP2005. La segunda parte es nuestra.
