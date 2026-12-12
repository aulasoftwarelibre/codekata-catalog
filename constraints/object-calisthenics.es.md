## Restricción: calistenia de objetos

Cumple a la vez estas nueve reglas de Jeff Bay:

1. Un solo nivel de indentación por método.
2. No uses `else`.
3. Envuelve los primitivos y los textos en clases propias.
4. Una clase que contiene una colección no tiene ningún otro atributo.
5. Un solo punto por línea, sin contar `self` o `this`: no encadenes llamadas a otros objetos.
6. No abrevies los nombres.
7. Clases pequeñas: 50 líneas como máximo.
8. Dos atributos por clase como máximo.
9. Sin getters, setters ni atributos públicos.

La interfaz que pide el enunciado queda fuera de las reglas.

**Para qué sirve:** lleva la orientación a objetos al extremo para descubrir diseños que no probarías de otra forma.

**Pistas:** consigue primero que pase el test y aplica las reglas al refactorizar. Si una clase necesita tres atributos, ¿hay dos que vayan siempre juntos?
