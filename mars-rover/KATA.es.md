---
practices: tdd, diseño, requisitos incrementales
---

# Mars Rover

Escribe una función `execute` que mueva un róver por Marte. Recibe la posición inicial y un texto con órdenes, y devuelve la posición final.

Una posición es un texto con las coordenadas x e y y la dirección a la que mira el róver: `N` (norte), `E` (este), `S` (sur) o `W` (oeste). Hacia el norte aumenta la y, y hacia el este, la x.

Haz los pasos en orden y **no leas el siguiente hasta terminar el actual**.

## Paso 1

`l` gira el róver 90° a la izquierda y `r`, a la derecha, sin moverlo.

| Entrada             | Salida    |
| ------------------- | --------- |
| `"0 0 N"`, `"r"`    | `"0 0 E"` |
| `"0 0 N"`, `"l"`    | `"0 0 W"` |
| `"0 0 N"`, `"rrrr"` | `"0 0 N"` |

## Paso 2

`f` mueve el róver una casilla hacia delante y `b`, una hacia atrás, sin girarlo.

| Entrada              | Salida    |
| -------------------- | --------- |
| `"0 0 N"`, `"f"`     | `"0 1 N"` |
| `"1 1 E"`, `"b"`     | `"0 1 E"` |
| `"0 0 N"`, `"ffrff"` | `"2 2 E"` |

## Paso 3

Marte es una cuadrícula de 10 por 10 casillas, con coordenadas de 0 a 9. Al salir por un borde, el róver aparece por el opuesto.

| Entrada          | Salida    |
| ---------------- | --------- |
| `"0 9 N"`, `"f"` | `"0 0 N"` |
| `"0 0 W"`, `"f"` | `"9 0 W"` |

## Paso 4

Hay obstáculos en algunas casillas. La función recibe sus posiciones como tercer argumento, en el formato que prefieras.

Si hay un obstáculo en la casilla siguiente, el róver se queda donde está, ignora las órdenes restantes y avisa. Con un obstáculo en (0, 3), `"0 0 N"` y `"ffffrf"` devuelven `"0 2 N obstacle"`.

## Origen

Kata popular cuya autoría original no hemos podido confirmar. Adaptación de la versión de [Kata-Log](https://kata-log.rocks/mars-rover-kata), que cita a Victor Farcic. El formato de los textos y el tamaño de la cuadrícula son nuestros.
