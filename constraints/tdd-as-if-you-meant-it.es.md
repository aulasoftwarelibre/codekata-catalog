## Restricción: TDD estricto

Conocida como _TDD as if you meant it_, de Keith Braithwaite. No toques el esqueleto hasta el final y sigue este ciclo:

1. Escribe el test más pequeño que se te ocurra y comprueba que falla.
2. Haz que pase escribiendo el código **dentro del propio test**.
3. Refactoriza. Solo puedes crear una función extrayendo código que ya exista en los tests, y una clase para mover a ella funciones ya extraídas.

Cuando el diseño esté claro, llévalo al esqueleto.

**Para qué sirve:** evita diseñar por adelantado y deja que el diseño salga del código.

**Pistas:** espera a ver duplicación antes de extraer nada.
