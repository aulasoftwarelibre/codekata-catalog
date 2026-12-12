## Restricción: TCR (`test && commit || revert`)

Cada vez que ejecutes los tests, usa este comando:

    git add . && { mise run test:ci && git commit --no-verify -m tcr || git reset --hard; }

En TypeScript, cambia `mise run test:ci` por `pnpm run test:ci`. Si los tests pasan, hace commit. Si alguno falla, **pierdes todo lo que hayas escrito desde el último commit**, también el test.

**Para qué sirve:** enseña a avanzar con cambios muy pequeños y a no salir nunca del verde.

**Pistas:** antes de añadir un caso nuevo, ¿puedes refactorizar para que sea trivial? Escribe el test y el código que lo hace pasar antes de ejecutar el comando.
