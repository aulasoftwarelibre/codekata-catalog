---
nivel: 3
practica: refactorización, tests de caracterización
---

# Gilded Rose

Gilded Rose es una posada que compra y vende artículos. Un programa actualiza el inventario al final de cada día: funciona, pero nadie se atreve a tocarlo y no tiene tests.

Tienes que añadir un tipo de artículo nuevo. Hazlo en este orden:

1. Protege con tests el comportamiento actual.
2. Refactoriza hasta que el cambio sea fácil.
3. Añade los artículos conjurados.

## Reglas actuales

Cada artículo tiene un plazo de venta en días (`sell_in` en Python, `sellIn` en TypeScript) y una calidad (`quality`). Cada día bajan los dos en 1, con estas reglas:

- Cuando vence el plazo, la calidad baja el doble de rápido.
- La calidad nunca es negativa ni sube de 50.
- **Aged Brie** gana 1 de calidad al día, y 2 cuando vence el plazo.
- **Sulfuras** es legendario: su calidad es siempre 80 y su plazo no cambia.
- **Backstage passes** gana 1 de calidad al día, 2 si quedan 10 días o menos y 3 si quedan 5 o menos. Después del concierto vale 0.

Los nombres completos de los artículos están en el código.

## Artículo nuevo

Los artículos conjurados, como `Conjured Mana Cake`, pierden calidad el doble de rápido que los normales: 2 al día, y 4 cuando vence el plazo.

Puedes cambiar todo el código menos la clase `Item`: es del duende del rincón, que no cree en la propiedad compartida del código.

## Cómo proteger el código

Elige una de estas técnicas:

- **Tests de caracterización:** escribe un test para cada regla, con lo que el código hace ahora.
- **Golden master:** guarda la salida completa del programa y comprueba que no cambia.

En los dos casos, usa la cobertura para ver si queda alguna rama sin ejecutar.

### Golden master

Escribe una función `simulate` que cree varios artículos, deje pasar los días y devuelva el estado de cada día como texto. Decide tú qué artículos y cuántos días hacen falta.

El test guarda la salida la primera vez y la compara en las siguientes. Sube al repo el fichero que genera.

En Python:

```python
from pathlib import Path

APPROVED = Path(__file__).parent / "golden_master.txt"


def test_output_does_not_change() -> None:
    output = simulate()
    if not APPROVED.exists():
        APPROVED.write_text(output, encoding="utf-8")
    assert output == APPROVED.read_text(encoding="utf-8")
```

En TypeScript:

```ts
it('does not change the output', () => {
  expect(simulate()).toMatchSnapshot()
})
```

Si incluyes un artículo conjurado, la salida cambiará al añadir la regla nueva. Revisa las diferencias y, si son las esperadas, aprueba la nueva salida: en Python, borra el fichero y repite el test; en TypeScript, ejecuta `pnpm vitest run -u`.

## Al terminar

Borra el comentario del principio del fichero que desactiva reglas del linter y corrige lo que aparezca.

## Origen

Kata de Terry Hughes. El código es una adaptación de [GildedRose-Refactoring-Kata](https://github.com/emilybache/GildedRose-Refactoring-Kata) de Emily Bache, con licencia MIT (en `LICENSES/`).
