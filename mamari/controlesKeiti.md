# R216 · El lugar del traslado y el orden de los signos

24 de diciembre de 2026 · [Planteamiento histórico y modelo](keitiGuy.md) · [Programa](transposicionKeiti.js) · [Resultados](keitiResultados.json)

**Con seis grupos y en el sentido escrito, la mejor solución une el final escrito de Ev1 con el final del recitado de Ev2 en ambas ediciones.** Al aplicar la misma operación en los otros seis pares consecutivos de esa cara, todos empeoran. La posición resulta mucho más informativa que el orden interno.

## ¿Dónde cortar y dónde insertar?

Guy (1999, pp. 127–128) propuso de antemano el par Ev1–Ev2, el tamaño y el sentido. Fijados estos tres elementos, se ensayaron todos los bloques contiguos de seis y todos los huecos de Ev2, incluidos ambos extremos. En D1 son 38 × 30 posibilidades y en D2, 35 × 29. En el archivo se numera desde cero. El inicio 0 de Ev1 en la matriz oral corresponde al final escrito. El último hueco de Ev2 tiene índice 29 en D1 y 28 en D2.

| Control | D1 | D2 |
|---|---:|---:|
| Rango de la posición de Guy, sentido escrito | 1 de 1.140 | 1 de 1.015 |
| Rango de esa posición con el bloque inverso | 9 de 1.140 | 1 de 1.015 |
| Rango al insertar seis casillas vacías | 2 de 1.140 | 2 de 1.015 |
| Ajuste en el mejor lugar, sentido escrito | 0,244142 | 0,118505 |
| Segundo lugar, sentido escrito | 0,230500 | 0,113912 |

Los rangos se calculan por separado para cada condición. Ningún otro corte e inserción empata el máximo en sentido escrito. Las posiciones vecinas comparten casi todos los signos. Los rangos no son probabilidades de azar. El entrenamiento excluye E, pero la elección de los dos renglones procede de una inspección histórica de esa misma tablilla.

## ¿Se gana siempre al trasladar un final?

Se toman los primeros seis grupos de cada línea en el orden oral, se invierten y se agregan al recitado de la siguiente como en R215. Se vuelve siempre a los datos originales. Cada celda es el cambio en nats por unidad oral de las dos líneas juntas.

| Par de Ev | D1 | D2 |
|---|---:|---:|
| 1 → 2 | **+0,3669** | **+0,1017** |
| 2 → 3 | −0,2846 | −0,2447 |
| 3 → 4 | −0,3768 | −0,2630 |
| 4 → 5 | −0,2564 | −0,2543 |
| 5 → 6 | −0,3838 | −0,3803 |
| 6 → 7 | −0,2491 | −0,3737 |
| 7 → 8 | −0,2690 | −0,3452 |

El único cambio favorable es el descrito por Guy. Los pares consecutivos se solapan. Tampoco las dos ediciones constituyen testimonios independientes.

## ¿Cuánto aporta el contenido del bloque?

Se mantiene el corte propuesto y se altera únicamente lo que se añade al final de Ev2. En ambas ediciones quedan dos grupos vacíos tras retirar los ceros gráficos, de modo que las seis posiciones admiten 6! / 2! = 360 órdenes distintos.

| Ajuste, salvo los dos recuentos finales | D1 | D2 |
|---|---:|---:|
| Líneas sin traslado | −0,122754 | 0,016793 |
| Traslado en sentido escrito | 0,244142 | 0,118505 |
| Seis casillas vacías en el destino | 0,210569 | 0,112237 |
| Ocultando solo 009, 050 y 005 en el bloque | 0,196559 | 0,099516 |
| Media de los 360 órdenes | 0,224435 | 0,114625 |
| Peor orden | 0,180308 | 0,090022 |
| Mejor orden | 0,248610 | 0,127730 |
| Órdenes que mejoran respecto de la base | 360 | 360 |
| Órdenes que igualan o superan el sentido escrito | 48 | 134 |

Quitar seis grupos de Ev1 y reservar seis espacios en Ev2 cambia la correspondencia proporcional de las dos líneas enteras. Incluso con los espacios vacíos queda gran parte de la mejora. Cuando una ventana queda vacía el modelo recurre a la línea completa, de modo que este ensayo tampoco aísla limpiamente el efecto del espaciado. Con las casillas vacías la mejor inserción se desplaza siete huecos hacia atrás en ambas ediciones.

El JSON incluye otro ensayo ilustrativo, `signosGuy`. Imponer los seis códigos completos de la figura 2 en lugar de las seis casillas retiradas daría 0,244134 y 0,147555. La sustitución supone una identidad física aún pendiente de cotejo y no corrige D1 ni D2.

**Alcance.** La anomalía se concentra en la frontera Ev1–Ev2. Una redistribución de posiciones explica buena parte del resultado. El modelo deja abiertos el número exacto, la orientación interna y la lectura lingüística. Tampoco permite atribuir el desplazamiento con certeza a Metoro, a quien tomó las notas o a la transmisión posterior.
