# codekata-catalog

[Español](README.es.md)

Start a code kata with a single command, in Python or TypeScript, and make it harder with constraints chosen for each kata. Instructions come in English and Spanish.

A catalog by [Aula de Software Libre de la Universidad de Córdoba](https://www.uco.es/aulasoftwarelibre/). It holds the instructions and the skeletons; you work on top of the [Python](https://github.com/aulasoftwarelibre/codekata-template-python) and [TypeScript](https://github.com/aulasoftwarelibre/codekata-template-typescript) templates.

## Create your repo

You need [mise](https://mise.jdx.dev/getting-started.html), installed and activated in your shell. It installs everything else.

**From the command line**, with [gh](https://cli.github.com/):

    gh repo create my-kata --clone --private --template aulasoftwarelibre/codekata-template-typescript
    cd my-kata

For Python, use `codekata-template-python`.

**From the web**, create the repo from the [TypeScript](https://github.com/new?template_owner=aulasoftwarelibre&template_name=codekata-template-typescript) or [Python](https://github.com/new?template_owner=aulasoftwarelibre&template_name=codekata-template-python) template, then clone it and enter its folder.

Either way, install the dependencies:

    mise trust
    mise install
    pnpm install      # TypeScript
    mise run setup    # Python

## Start a kata

From your repo:

    mise run kata                        # menu
    mise run kata fizzbuzz               # a kata
    mise run kata gilded-rose tcr        # a kata with constraints

The command creates a `kata/...` branch from `main`, with the instructions in `KATA.md` and the skeleton ready to start.

With the [tcr](constraints/tcr.md) constraint (`test && commit || revert`, by Kent Beck), you also get its task:

    mise run tcr

The texts are in Spanish if your system is, and in English otherwise. Set `CODEKATA_LANG` to `en` or `es` to choose:

    CODEKATA_LANG=es mise run kata

## Katas

| Kata | Level | Practises |
| --- | --- | --- |
| [fizzbuzz](fizzbuzz/KATA.md) | 1 | tdd |
| [prime-factors](prime-factors/KATA.md) | 1 | tdd |
| [roman-numerals](roman-numerals/KATA.md) | 1 | tdd |
| [string-calculator](string-calculator/KATA.md) | 1 | tdd, incremental requirements |
| [bowling](bowling/KATA.md) | 2 | tdd, design |
| [checkout](checkout/KATA.md) | 2 | tdd, design, decoupling |
| [diamond](diamond/KATA.md) | 2 | tdd, small steps |
| [game-of-life](game-of-life/KATA.md) | 2 | tdd, design |
| [mars-rover](mars-rover/KATA.md) | 2 | tdd, design, incremental requirements |
| [tennis](tennis/KATA.md) | 2 | tdd, modelling states |
| [gilded-rose](gilded-rose/KATA.md) | 3 | refactoring, characterization tests |
| [rpg-combat](rpg-combat/KATA.md) | 3 | tdd, design, incremental requirements |
| [theatrical-players](theatrical-players/KATA.md) | 3 | refactoring, separating calculation from presentation |

## Constraints

The menu offers the ones recommended for each kata and the general ones, which suit any of them. On the command line you can use any constraint. Nobody checks that you follow them: discuss them when you share your solutions.

| Constraint | Type |
| --- | --- |
| [no-if](constraints/no-if.md) | code |
| [no-else](constraints/no-else.md) | code |
| [one-indentation-level](constraints/one-indentation-level.md) | code |
| [no-loops](constraints/no-loops.md) | code |
| [short-methods](constraints/short-methods.md) | code |
| [no-primitives](constraints/no-primitives.md) | code |
| [no-getters](constraints/no-getters.md) | code |
| [object-calisthenics](constraints/object-calisthenics.md) | code |
| [baby-steps](constraints/baby-steps.md) | process, general |
| [tcr](constraints/tcr.md) | process, general |
| [tdd-as-if-you-meant-it](constraints/tdd-as-if-you-meant-it.md) | process |
| [ping-pong](constraints/ping-pong.md) | process, general |
| [mute-ping-pong](constraints/mute-ping-pong.md) | process, general |
| [no-mouse](constraints/no-mouse.md) | process, general |

## Adding a kata

Contributions in English are enough: if a translation is missing, the English text is used.

1. Create `<kata>/KATA.md` with `level` (1 to 3), `practices` and `constraints` (the recommended ones, separated by commas, without the general ones) in the front matter. Credit the origin and check its license before copying anything.
2. If you can, add the Spanish translation in `<kata>/KATA.es.md`, with only `practices` in the front matter.
3. Add the skeleton in `<kata>/python/` and `<kata>/typescript/`, with the same paths as in the template. Include a passing test that imports the code.
4. Add it to the table in `README.md` and `README.es.md`.
5. Check that it passes the linter and the tests of each template:

       bin/check python
       bin/check typescript

To add a constraint, create `constraints/<name>.md` and, if you can, `constraints/<name>.es.md`. Then add it to the table in both READMEs and to the front matter of the katas it suits. If it suits any kata, put `general: true` in its own front matter instead. If it needs files, such as a mise task, put them in `constraints/<name>/python/` and `constraints/<name>/typescript/`: they are copied along with the skeleton.

To try your local catalog from a template:

    CODEKATA_CATALOG=../codekata-catalog mise run kata fizzbuzz
