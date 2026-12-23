# R130 · El punto de incertidumbre queda en W43

[Predicción de R129](interiorAa8.md) · [Código](controlRei.js) · [Las 16 configuraciones](controlRei.json)

Se conservaron las nueve posibilidades de R129 sin volver a seleccionar los lugares. Se optimizó la suma de pesos positivos sin que dos componentes pudieran utilizar la misma aparición de una palabra. Se añadió un segundo límite de una sola palabra por grupo. Cada prueba se hizo con y sin los diez índices de control fijados antes, manteniendo siempre ocultos *rere* y *toki*.

| Puntuación | Configuraciones | Resultado |
|---|---:|---|
| Una palabra por componente, sin reutilización | 8 | El primer grupo recoge W43 y W44 |
| Una palabra por grupo | 8 | Empatan el doble uso del primer grupo y dejar W43 libre |

En ambos casos se cruzaron dos ediciones, dos rótulos para el componente discutido y dos filtros. Son versiones del cálculo sobre una sola línea. No constituyen dieciséis validaciones independientes.

## Qué comparten todos los ganadores

| Voz | Contenido destacado | Correspondencia posicional candidata |
|---|---|---|
| W43 | *e tau vero hia* | Primer grupo o sin asignar |
| W44 | *Rei* | 010.007.734b en el archivo, 010.007.V737 en Barthel |
| W45 | *toki*, *rere*, *henua* | 011t |
| W46 | *moa* | 431 |
| W47 | *moe* | 748a |

Las letras siguen la [edición de Aa8](https://www.kohaumotu.org/Rongorongo/A/Aa08.html). Un rótulo de posición baja como *t* no es una indicación de significado. Este resultado favorece separar la mención de Rei de la expresión con *rere*. No demuestra que el 011t escriba la acción. Al mantener fijos los grupos, el modelo obliga a que los tres primeros componentes compartan una unidad.

## Control de esa restricción

Permitir que las seis partes 010, 007, 734 o 737, 011, 431 y 748 se repartan en cinco segmentos sin uniones obligatorias. Enumerar las cinco fusiones posibles de dos componentes contiguos y luego todas las particiones en bloques consecutivos de entre uno y tres componentes frente a uno o dos segmentos, sin saltos. No reutilizar palabras. Medir por separado qué componente puntúa gracias a *Rei* y cuál gracias a *henua*. Comprobar si el componente disputado puede quedar asociado a W45 con el mismo máximo. Si puede, distinguir proximidad de contenido recuperado.
