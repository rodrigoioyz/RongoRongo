# R236 · Qué confirma la réplica de Keiti

24 de diciembre de 2026 · Auditoría de resultados recibidos. [Análisis previo](keiti430.md) · [Recuento independiente](revisionKeiti.js) · [Inventario corregido](cotejo.md)

**Se conserva la asociación local.** El patrón con dos *hokohuki* admite palabras distintas en los huecos. Hay diez casos cerca de pares completos. Solo siete contienen *kiore* en ambos huecos. La proximidad entre dos secuencias permite situar pasajes, pero no determina qué palabra acompañaba a cada figura ni si Metoro nombraba, recordaba o leía.

## Tres preguntas con denominadores diferentes

| Pregunta | D1 | D2 |
|---|---:|---:|
| Pares consecutivos 004.X y 022.Y con ambas figuras identificadas en Er | 15 | 14 |
| Con *hokohuki* en los lugares primero y tercero | 10 | 10 |
| También con *kiore* en el segundo y el cuarto | 7 | 7 |
| Con los cuatro términos y el par exacto 004.430 022.380 | 6 | 6 |
| Expresiones orales X Y X Y con X ≠ Y, al menos cuatro veces en el corpus | 91 | 91 |
| Pares gráficos exactos al menos cuatro veces en el corpus | 50 | 51 |
| p del par exacto frente al máximo de la búsqueda externa | 0,9926 | 0,9942 |

Una de las siete expresiones de [R234](../iteraciones/hitos.md#r234) está junto a 004.431 022.380 en Er7. El barrido de pares exactos separa 431 de 430. El número de pares escritos indicado en el resumen externo, 49, difiere de ambas salidas. Los porcentajes 0,144 % y 0,185 % de R234 corresponden a desplazamientos de una expresión y una familia ya elegidas. El nuevo contraste compara seis aciertos, frente a 1,80 esperados, con el máximo estandarizado de todas las combinaciones de la tabla. No estima la probabilidad de que Metoro leyera la tablilla. Tampoco corrige la búsqueda de todas las familias posibles.

## Los tres casos que distinguen el marco de la repetición

| Línea | G inicial D1 / D2 | Figuras X e Y | Segmentos W | Huecos con *kiore* |
|---|---|---|---|---|
| Er4 | 22 / 23 | 430 y 380 | 29–32 | Primero |
| Er8 | 31 / 30 | 670 y 380 | 40–43 | Segundo |
| Er9 | 23 / 23 | 670 y 430 | 22–25 | Ninguno |

En [Barthel (1958), Keiti IX](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=29) la ventana de Er9 contiene *hokohuki – ku hakarava – hokohuki – koia kua moe*. La atribución a *tamaiti* no corresponde a esa ventana. Er4 también es un contraejemplo útil. Allí se conserva el par 430 y 380 pero el último hueco contiene *koia ra*.

Se excluye una fila con una figura desconocida en cada edición, Er2 G12 en D1 y Er5 G32 en D2. La ventana se elige por cercanía del centro, dentro de tres segmentos. No equivale a cuatro asignaciones individuales. De los tres finales 022.430, dos están en Er1 y uno en Er9. Con tan pocas líneas no se puede atribuir a 430 la pérdida de la repetición.

## Controles del informe recibido

En A, B y C hay 82 segmentos con *hokohuki*. Entre 142 códigos en D1 y 141 en D2, los dos primeros por asociación son 022 (p corregida 0,0050 y 0,0012) y 004 (0,0358 y 0,0412), con un margen de 1,5 segmentos por componente. Para *kiore* frente a 380, las correlaciones entre totales por línea son 0,86 en C (28 líneas) y 0,99 en Ev (8 líneas). Esas correlaciones no localizan palabras dentro de la línea. D1 y D2 comparten fuentes.

El inventario corregido coincide con [R223](../iteraciones/hitos.md#r223), con 151 y 176 códigos comparables. Las cifras 603 y 599 dependen de aceptar las fusiones propuestas. No son un recuento demostrado de signos funcionalmente distintos.

## Trazabilidad

Se ejecutaron los dos programas recibidos y se compararon los JSON como estructuras de datos. Ambas salidas coinciden con los resultados suministrados. Para el inventario se usaron las dos funciones auxiliares reconstruidas en la réplica. Se cotejó también la copia `resultados_inventario(2).json`. Identificadores SHA-256 de los programas ensayados en esta revisión.

| Programa | SHA-256 |
|---|---|
| formula_keiti.py | `132b50ea7c7ad5edf53725e79c32233b61da41642fb4a4b844c0ab77740d250c` |
| inventario_signos.py | `0e9aa68cb668537ea568f9c8c32608971f08d3280aea22f3e155aace2863fc18` |

Desde la raíz, `node inventario/revisionKeiti.js` reconstruye los recuentos y posiciones usando la [matriz del repositorio](../experimentos/Viento_lluvia.js). El modo `--verificar` comprueba esos resultados. Las p y las correlaciones proceden de la ejecución externa reproducida con NumPy 2.3.5, semilla [12, índice de edición desde cero] y 5.000 sorteos por contraste. El comprobador público se limita a los recuentos deterministas. En el barrido externo se desplazan los centros orales originales por línea y se descartan los que cruzan el borde. Se compara el máximo de cada simulación usando una desviación mínima de 0,5.

**Decisión.** Cerrar la búsqueda de una lectura de cada figura con estos tres finales. Retomar el calendario de Mamari a partir de la transcripción gráfica y de listas de nombres, con los [criterios fijados antes del cómputo externo](../mamari/planRongoCa8.md).
