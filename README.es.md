# codekata-catalog

[English](README.md)

Empieza una kata con un solo comando, en Python o TypeScript, y hazla más difícil con restricciones elegidas para cada una. Los enunciados están en inglés y en español.

Es un catálogo del [Aula de Software Libre de la Universidad de Córdoba](https://www.uco.es/aulasoftwarelibre/). Contiene los enunciados y los esqueletos; se trabaja sobre los templates de [Python](https://github.com/aulasoftwarelibre/codekata-template-python) y [TypeScript](https://github.com/aulasoftwarelibre/codekata-template-typescript).

## Crea tu repo

Necesitas [mise](https://mise.jdx.dev/getting-started.html), instalado y activado en tu shell. Se encarga de instalar todo lo demás.

**Desde la línea de comandos**, con [gh](https://cli.github.com/):

    gh repo create mi-kata --clone --private --template aulasoftwarelibre/codekata-template-typescript
    cd mi-kata

Para Python, usa `codekata-template-python`.

**Desde la web**, crea el repo a partir del template de [TypeScript](https://github.com/new?template_owner=aulasoftwarelibre&template_name=codekata-template-typescript) o de [Python](https://github.com/new?template_owner=aulasoftwarelibre&template_name=codekata-template-python); después, clónalo y entra en su carpeta.

En ambos casos, instala las dependencias:

    mise trust
    mise install
    pnpm install      # TypeScript
    mise run setup    # Python

## Empieza una kata

Desde tu repo:

    mise run kata                        # menú
    mise run kata fizzbuzz               # una kata
    mise run kata gilded-rose tcr        # una kata con restricciones

El comando crea una rama `kata/...` desde `main`, con el enunciado en `KATA.md` y el esqueleto listo para empezar.

Con la restricción [tcr](constraints/tcr.es.md) (`test && commit || revert`, de Kent Beck) se añade también su tarea:

    mise run tcr

Los textos salen en español si tu sistema está en español y en inglés en el resto de casos. Para elegir, usa `CODEKATA_LANG` con `en` o `es`:

    CODEKATA_LANG=es mise run kata

## Katas

| Kata | Nivel | Practica |
| --- | --- | --- |
| [fizzbuzz](fizzbuzz/KATA.es.md) | 1 | tdd |
| [prime-factors](prime-factors/KATA.es.md) | 1 | tdd |
| [roman-numerals](roman-numerals/KATA.es.md) | 1 | tdd |
| [string-calculator](string-calculator/KATA.es.md) | 1 | tdd, requisitos incrementales |
| [bowling](bowling/KATA.es.md) | 2 | tdd, diseño |
| [checkout](checkout/KATA.es.md) | 2 | tdd, diseño, desacoplamiento |
| [diamond](diamond/KATA.es.md) | 2 | tdd, pasos pequeños |
| [game-of-life](game-of-life/KATA.es.md) | 2 | tdd, diseño |
| [mars-rover](mars-rover/KATA.es.md) | 2 | tdd, diseño, requisitos incrementales |
| [tennis](tennis/KATA.es.md) | 2 | tdd, modelado de estados |
| [gilded-rose](gilded-rose/KATA.es.md) | 3 | refactorización, tests de caracterización |
| [rpg-combat](rpg-combat/KATA.es.md) | 3 | tdd, diseño, requisitos incrementales |
| [theatrical-players](theatrical-players/KATA.es.md) | 3 | refactorización, separar cálculo y presentación |

## Restricciones

El menú ofrece las recomendadas para cada kata y las generales, que valen para todas. Por línea de comandos puedes usar cualquiera. Nadie comprueba que se cumplan: se comentan en la puesta en común.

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
| [baby-steps](constraints/baby-steps.es.md) | proceso, general |
| [tcr](constraints/tcr.es.md) | proceso, general |
| [tdd-as-if-you-meant-it](constraints/tdd-as-if-you-meant-it.es.md) | proceso |
| [ping-pong](constraints/ping-pong.es.md) | proceso, general |
| [mute-ping-pong](constraints/mute-ping-pong.es.md) | proceso, general |
| [no-mouse](constraints/no-mouse.es.md) | proceso, general |

## Añadir una kata

Basta con el inglés: si falta la traducción, se usa el texto en inglés.

1. Crea `<kata>/KATA.md` con `level` (1 a 3), `practices` y `constraints` (las recomendadas, separadas por comas, sin las generales) en la cabecera. Cita el origen y revisa su licencia antes de copiar nada.
2. Si puedes, añade la traducción al español en `<kata>/KATA.es.md`, solo con `practices` en la cabecera.
3. Añade el esqueleto en `<kata>/python/` y `<kata>/typescript/`, con las mismas rutas que en el template. Incluye un test en verde que importe el código.
4. Añádela a la tabla de `README.md` y `README.es.md`.
5. Comprueba que pasa el linter y los tests de cada template:

       bin/check python
       bin/check typescript

Para añadir una restricción, crea `constraints/<nombre>.md` y, si puedes, `constraints/<nombre>.es.md`. Después, añádela a la tabla de los dos README y a la cabecera de las katas en las que encaje. Si vale para todas, pon `general: true` en la cabecera de `constraints/<nombre>.md` en su lugar. Si necesita ficheros, como una tarea de mise, ponlos en `constraints/<nombre>/python/` y `constraints/<nombre>/typescript/`: se copian junto con el esqueleto.

Para probar el catálogo local desde un template:

    CODEKATA_CATALOG=../codekata-catalog mise run kata fizzbuzz
