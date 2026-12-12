## Restricción: baby steps

Pon un temporizador de dos minutos y repite este ciclo:

1. Escribe un test que falle y haz que pase.
2. Si todos los tests pasan antes de que suene, haz commit.
3. Si suena y alguno falla, descarta los cambios con `git restore .` y empieza el ciclo con un paso más pequeño.

Refactoriza también en ciclos de dos minutos, siempre con los tests en verde.

**Para qué sirve:** enseña a dividir el problema en pasos pequeños y a no tener miedo de tirar código.

**Pistas:** si pierdes los cambios dos veces seguidas, el paso es demasiado grande. ¿Qué test más sencillo podrías escribir?

**Encaja bien con:** String Calculator y Bowling.
