---
practices: tdd, diseño, requisitos incrementales
---

# RPG Combat

Programa las reglas de combate de un juego de rol. No hay mapa ni otras habilidades: los personajes solo pueden hacer daño y curar.

Haz las iteraciones en orden y **no leas la siguiente hasta terminar la actual**: parte del ejercicio consiste en ver cómo aguanta tu diseño los cambios. Puedes cambiar los métodos del esqueleto cuando lo necesites.

## Iteración 1

- Un personaje empieza vivo, con 1000 de salud y en el nivel 1.
- Los personajes pueden hacer daño a otros. El daño se resta de la salud del objetivo.
- Si el daño es mayor o igual que la salud restante, la salud baja a 0 y el personaje muere.
- Los personajes pueden curar a otros, pero no a los muertos.
- La salud nunca pasa de 1000.

## Iteración 2

- Un personaje no puede hacerse daño a sí mismo.
- Un personaje solo puede curarse a sí mismo.
- Si el objetivo está 5 o más niveles por encima del atacante, el daño se reduce un 50 %.
- Si el objetivo está 5 o más niveles por debajo del atacante, el daño aumenta un 50 %.

## Iteración 3

- Los personajes tienen un alcance máximo de ataque: 2 metros en la lucha cuerpo a cuerpo y 20 a distancia.
- Para hacer daño, el objetivo tiene que estar dentro del alcance.

## Pausa

Antes de seguir, coméntalo con tu pareja o con el grupo:

- ¿Os ha costado encajar alguna iteración? ¿Por qué?
- ¿Vuestro diseño facilita los cambios o los estorba?
- ¿Está todo probado?

## Iteración 4

- Los personajes pueden pertenecer a una o más facciones. Los nuevos no pertenecen a ninguna.
- Un personaje puede unirse a facciones y abandonarlas.
- Dos personajes que comparten alguna facción son aliados.
- Los aliados no pueden hacerse daño entre sí.
- Los aliados pueden curarse entre sí.

## Iteración 5

- Los personajes también pueden dañar cosas, como un árbol con 2000 de salud.
- Las cosas no se pueden curar ni hacen daño.
- Las cosas no pertenecen a facciones: son neutrales.
- Cuando su salud baja a 0, quedan destruidas.

## Origen

Adaptación de la [RPG Combat Kata](https://www.slideshare.net/DanielOjedaLoisel/rpg-combat-kata) de Daniel Ojeda Loisel, a partir de la [versión de Steve Smith](https://github.com/ardalis/kata-catalog/blob/main/katas/RPG%20Combat.md).
