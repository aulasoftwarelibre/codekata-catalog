---
practices: refactorización, tests de caracterización
---

# Gilded Rose

Te damos la bienvenida al equipo de Gilded Rose, una pequeña posada bien situada en una gran ciudad y regentada por la amable Allison. También compramos y vendemos artículos de los mejores proveedores. Por desgracia, van perdiendo calidad a medida que se acerca su fecha límite de venta.

Un programa nos actualiza el inventario. Lo escribió Leeroy pero hace tiempo que nos dejó y ahora está en busca de nuevas aventuras. Te toca a ti ampliarlo para que podamos vender un nuevo tipo de artículo.

## Cómo funciona

- Cada artículo tiene un plazo de venta (`sell in`): los días que quedan para venderlo.
- También tiene una calidad (`quality`), que indica lo valioso que es.
- Al final de cada día, el programa resta 1 a los dos valores.

Fácil, ¿no? Pues ahora viene lo interesante:

- Una vez vencido el plazo, la calidad baja el doble de rápido.
- La calidad nunca es negativa.
- **Aged Brie** gana calidad cuanto más envejece.
- La calidad nunca pasa de 50.
- **Sulfuras** es un artículo legendario: ni hay que venderlo ni pierde calidad.
- **Backstage passes**, como el Aged Brie, gana calidad a medida que se acerca el concierto: 2 al día cuando quedan 10 días o menos y 3 cuando quedan 5 o menos. Después del concierto, su calidad cae a 0.

Una aclaración: aunque ningún artículo puede subir de 50, Sulfuras es legendario y su calidad es siempre 80.

## Tu tarea

Acabamos de fichar a un proveedor de artículos conjurados, así que hay que actualizar el programa:

- Los artículos **Conjured** pierden calidad el doble de rápido que los normales.

Cambia lo que quieras en `UpdateQuality` y añade el código que necesites, siempre que todo siga funcionando. Eso sí, no toques la clase `Item` ni la propiedad `items`: son del duende del rincón, que no cree en eso de compartir el código y te fulminaría de un solo golpe en un ataque de ira. Si quieres hacer estáticos el método y la propiedad `items`, adelante: nosotros te cubrimos.

El programa no tiene tests. Antes de añadir nada, protege con ellos lo que ya hace y refactoriza hasta que el cambio sea fácil.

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

Kata de Terry Hughes. El enunciado y el código son una adaptación de [GildedRose-Refactoring-Kata](https://github.com/emilybache/GildedRose-Refactoring-Kata) de Emily Bache, con [licencia MIT](https://github.com/emilybache/GildedRose-Refactoring-Kata/blob/main/license.txt) (en `LICENSES/`).
