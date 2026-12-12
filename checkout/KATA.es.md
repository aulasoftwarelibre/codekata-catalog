---
practices: tdd, diseño, desacoplamiento
---

# Checkout

Escribe la caja de un supermercado, que calcule el precio total de los artículos escaneados.

## Reglas

Cada artículo se identifica con una letra y tiene un precio por unidad. Algunos tienen además un precio especial al comprar varios. Los de esta semana, en céntimos, son:

| Artículo | Precio | Precio especial |
| -------- | ------ | --------------- |
| A        | 50     | 3 por 130       |
| B        | 30     | 2 por 45        |
| C        | 20     |                 |
| D        | 15     |                 |

- Los artículos se pueden escanear en cualquier orden: con B, A y B, se aplica el precio especial a las dos B.
- El precio especial se aplica tantas veces como sea posible. Los artículos restantes se cobran a su precio por unidad.
- Los precios cambian a menudo, así que la caja recibe las reglas de precios al crearse. Tú eliges su formato.

La clase `Checkout` tiene dos métodos:

- `scan(item)` añade un artículo.
- `total()` devuelve el precio de lo escaneado hasta el momento. Se puede llamar en cualquier momento.

## Ejemplos

| Artículos        | Total |
| ---------------- | ----- |
| Ninguno          | 0     |
| A                | 50    |
| C, D, B, A       | 115   |
| A, A, A          | 130   |
| A, A, A, A       | 180   |
| B, A, B          | 95    |
| D, A, B, A, B, A | 190   |

## Segunda parte

Añade un nuevo tipo de oferta, como «compra dos y llévate otro gratis» o un precio al peso. Si tienes que cambiar `Checkout`, busca un diseño en el que no sepa cómo funciona cada oferta.

## Origen

Adaptación de [Kata09: Back to the Checkout](http://codekata.com/kata/kata09-back-to-the-checkout/) de Dave Thomas. La segunda parte es nuestra, a partir de las preguntas que plantea al final.
