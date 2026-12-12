# codekata-catalog

[English](README.md)

Empieza una kata con un solo comando, en Python o TypeScript, y hazla más difícil con restricciones elegidas para cada una. Los enunciados están en inglés y en español.

Es un catálogo del [Aula de Software Libre de la Universidad de Córdoba](https://www.uco.es/aulasoftwarelibre/). Contiene los enunciados y los esqueletos; se trabaja sobre los templates de [Python](https://github.com/aulasoftwarelibre/codekata-template-python) y [TypeScript](https://github.com/aulasoftwarelibre/codekata-template-typescript).

## Uso

Desde un repo creado a partir de uno de los templates:

    mise run kata                        # menú
    mise run kata fizzbuzz               # una kata
    mise run kata bowling baby-steps     # una kata con restricciones

El comando crea una rama `kata/...` desde `main`, con el enunciado en `KATA.md` y el esqueleto listo para empezar.

Los textos salen en español si tu sistema está en español y en inglés en el resto de casos. Para elegir, usa `CODEKATA_LANG` con `en` o `es`:

    CODEKATA_LANG=es mise run kata

## Katas

| Kata | Nivel | Practica |
| --- | --- | --- |
| [fizzbuzz](fizzbuzz/KATA.es.md) | 1 | tdd |
| [string-calculator](string-calculator/KATA.es.md) | 1 | tdd, requisitos incrementales |
| [bowling](bowling/KATA.es.md) | 2 | tdd, diseño |
| [gilded-rose](gilded-rose/KATA.es.md) | 3 | refactorización, tests de caracterización |

## Restricciones

El menú ofrece las recomendadas para cada kata. Por línea de comandos puedes usar cualquiera. Nadie comprueba que se cumplan: se comentan en la puesta en común.

| Restricción | Tipo |
| --- | --- |
| [no-if](constraints/no-if.es.md) | código |
| [no-else](constraints/no-else.es.md) | código |
| [one-indentation-level](constraints/one-indentation-level.es.md) | código |
| [no-loops](constraints/no-loops.es.md) | código |
| [short-methods](constraints/short-methods.es.md) | código |
| [no-primitives](constraints/no-primitives.es.md) | código |
| [no-getters](constraints/no-getters.es.md) | código |
| [object-calisthenics](constraints/object-calisthenics.es.md) | código |
| [baby-steps](constraints/baby-steps.es.md) | proceso |
| [tcr](constraints/tcr.es.md) | proceso |
| [tdd-as-if-you-meant-it](constraints/tdd-as-if-you-meant-it.es.md) | proceso |
| [ping-pong](constraints/ping-pong.es.md) | proceso |
| [mute-ping-pong](constraints/mute-ping-pong.es.md) | proceso |
| [no-mouse](constraints/no-mouse.es.md) | proceso |

## Añadir una kata

Basta con el inglés: si falta la traducción, se usa el texto en inglés.

1. Crea `<kata>/KATA.md` con `level` (1 a 3), `practices` y `constraints` (las recomendadas, separadas por comas) en la cabecera. Cita el origen y revisa su licencia antes de copiar nada.
2. Si puedes, añade la traducción al español en `<kata>/KATA.es.md`, solo con `practices` en la cabecera.
3. Añade el esqueleto en `<kata>/python/` y `<kata>/typescript/`, con las mismas rutas que en el template. Incluye un test en verde que importe el código.
4. Añádela a la tabla de `README.md` y `README.es.md`.
5. Comprueba que pasa el linter y los tests de cada template:

       bin/check python
       bin/check typescript

Para añadir una restricción, crea `constraints/<nombre>.md` y, si puedes, `constraints/<nombre>.es.md`. Después, añádela a la tabla de los dos README y a la cabecera de las katas en las que encaje.

Para probar el catálogo local desde un template:

    CODEKATA_CATALOG=../codekata-catalog mise run kata fizzbuzz
