# B530 · El intercambio de manos de la Échancrée se localiza sin leer las manos

29 de diciembre de 2026 · [Programa](da4Gesto.js) · [Resultados y alternativas](da4Gesto.json) · [Bastón](bastonGesto.md)

**Hay un control fuera de H, P y Q, en la tablilla D.** Lastilla, Ravanelli, Valério y Ferrara ya propusieron que dos secuencias de Da4 eran variaciones de una misma construcción en su [estudio con modelo 3D, 2022](https://doi.org/10.1093/llc/fqab045). Aquí se comprueba si ese intervalo se puede ubicar en las matrices sin usar ninguna de las manos para elegirlo y cuánto depende de la laguna.

## Recuperar los intervalos con las manos ocultas

Buscar en cada línea un 073 seguido en los cuatro componentes siguientes por 590 y 052 contiguos, en ese orden. No se pide ningún valor al componente que sigue a 073. Tampoco se pide que el intervalo termine en una persona. Los únicos dos aciertos del corpus en ambas ediciones son Da4 G8 y G12. El criterio se formuló a la vista del estudio publicado. Identifica una repetición local, sin estimar la probabilidad de que sea fortuita.

| Posición | D1 y D2 | Edición de Lastilla y colaboradores |
|---|---|---|
| Da4 G8–10 | 073.064 – 052.590.052 – incógnita | 073.064 – 052x.590.052x – (006x.)206s |
| Da4 G12–14 | 073.006 – 590.052 – 204 | 073.006 – 590.052.s – 204 |

Fuente de la tercera columna en [fig. 16 y transcripción, pp. 508–509](https://cris.unibo.it/retrieve/693a1397-b798-41be-916a-67c2c791f435/Ferrara_Modelling_%20the_Rongorongo.pdf#page=12). [Discusión, p. 512, §4.3](https://cris.unibo.it/retrieve/693a1397-b798-41be-916a-67c2c791f435/Ferrara_Modelling_%20the_Rongorongo.pdf#page=16). Es la interpretación del equipo que estudió la madera. No se inspeccionó directamente su modelo 3D ni se modificaron los ceros del corpus.

## Qué depende de la restauración

1. Incluso conservando la laguna, 073 aparece con dos manos delante del mismo par 590.052 en la misma línea.
2. Si se acepta 206s en Da4.10, el primer tramo tiene la bifurcada en 073 y la extendida en la persona. El segundo las invierte. Se consideran solo las dos posiciones comparables por tramo. El posible 006x adicional está entre paréntesis y no se incluye en la suma.
3. El JSON enumera los 16 repartos binarios de esas cuatro posiciones. Entre los cuatro en que cambian ambas manos, dos intercambian los tipos entre los dos cuerpos. Eso ilustra la diferencia entre alternancia y simple repetición. No constituye una prueba estadística. Si se retirara 206, ya no se sabría si hubo intercambio completo.

El cambio de la mano no requiere cambiar de tablilla. No son dos frases idénticas con una única diferencia. Cambian también el comienzo y los elementos asociados a 590. Así, una función semántica de la mano sigue siendo posible.

## Una discrepancia de Barthel

El único 700 seguido directamente de 073 en las dos matrices es Da4 G7–8. En [la transcripción impresa](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=63) es 700 – **073.064**. En la [nota 4 de la p. 289](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=31) Barthel lo cita con **073.006** al proponer una expresión de tocar el tambor. Puede ser una normalización o un error de referencia. No es otra observación del objeto. Metoro no dejó una recitación de D.

Repetir con `node cotejo/da4Gesto.js --verificar`. La lectura de la tabla publicada se especifica a mano y se mantiene separada de las búsquedas sobre el corpus.
