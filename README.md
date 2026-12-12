# codekata-catalog

Catálogo de katas del [Aula de Software Libre de la Universidad de Córdoba](https://www.uco.es/aulasoftwarelibre/). Contiene los enunciados y los esqueletos; se trabaja sobre los templates de [Python](https://github.com/aulasoftwarelibre/codekata-template-python) y [TypeScript](https://github.com/aulasoftwarelibre/codekata-template-typescript).

## Uso

Desde un repo creado a partir de uno de los templates:

    mise run kata                        # menú
    mise run kata fizzbuzz               # una kata
    mise run kata bowling baby-steps     # una kata con restricciones

El comando crea una rama `kata/...` desde `main`, con el enunciado en `KATA.md` y el esqueleto listo para empezar.

## Katas

| Kata | Nivel | Practica |
| --- | --- | --- |
| [fizzbuzz](fizzbuzz/KATA.md) | 1 | tdd |
| [string-calculator](string-calculator/KATA.md) | 1 | tdd, requisitos incrementales |
| [bowling](bowling/KATA.md) | 2 | tdd, diseño |
| [gilded-rose](gilded-rose/KATA.md) | 3 | refactorización, tests de caracterización |

## Restricciones

Se pueden combinar con cualquier kata. Nadie comprueba que se cumplan: se comentan en la puesta en común.

| Restricción                               | Tipo    |
| ----------------------------------------- | ------- |
| [sin-if](restricciones/sin-if.md)         | código  |
| [baby-steps](restricciones/baby-steps.md) | proceso |

## Añadir una kata

1. Crea `<kata>/KATA.md` con `nivel` (1 a 3) y `practica` en la cabecera. Cita el origen y revisa su licencia antes de copiar nada.
2. Añade el esqueleto en `<kata>/python/` y `<kata>/typescript/`, con las mismas rutas que en el template. Incluye un test en verde que importe el código.
3. Añádela a la tabla de este README.
4. Comprueba que pasa el linter y los tests de cada template:

       bin/check python
       bin/check typescript

Para añadir una restricción, crea `restricciones/<nombre>.md` y añádela a su tabla.

Para probar el catálogo local desde un template:

    CODEKATA_CATALOG=../codekata-catalog mise run kata fizzbuzz
