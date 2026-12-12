---
practices: refactorización, separar cálculo y presentación
---

# Theatrical Players

Una compañía de teatro representa obras en los eventos de sus clientes. La función `statement` recibe una factura y la lista de obras, y devuelve la cuenta como texto: el precio de cada representación, el total y los créditos obtenidos para futuros descuentos.

El código funciona, pero está todo en una sola función: calcula los precios y los créditos a la vez que compone el texto.

## Tu tarea

La compañía necesita dos cambios. Antes de cada uno, refactoriza hasta que sea fácil hacerlo, sin alterar la salida.

1. **Cuenta en HTML:** además del texto plano, quiere la misma cuenta en HTML. No dupliques los cálculos.
2. **Nuevos tipos de obra:** también va a representar obras históricas (`history`) y pastorales (`pastoral`).

| Tipo | Precio base | Suplemento por público | Créditos |
| --- | --- | --- | --- |
| Histórica | 350 $ | 8 $ por cada persona por encima de 25 | Los de una tragedia |
| Pastoral | 250 $ | 4 $ por persona, desde la primera | Los de una comedia |

## Antes de empezar

Ya hay dos tests, pero no lo cubren todo. Revisa qué casos faltan, sobre todo en torno a los límites de público, y añádelos antes de tocar el código.

## Origen

Ejemplo del primer capítulo de _Refactoring_ (2.ª edición) de Martin Fowler. El código y los tests son una adaptación de [Theatrical-Players-Refactoring-Kata](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata) de Emily Bache, con [licencia MIT](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata/blob/main/license.txt) (en `LICENSES/`). Los precios de los nuevos tipos de obra son nuestros.
