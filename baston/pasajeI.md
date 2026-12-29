# Tres inicios 430.076 – 006 se pierden al pasar a estrofas

**B74 · 27 de diciembre de 2026** · [Criterio previo](planPasajeI.md) · [Código](pasajeI.js) · [Registro de cada posición](pasajeI.json) · [Archivos de entrada](concordarEntradas.md)

**El TXT deja fuera tres de los cuatro inicios con 430.076 seguido de 006 simple del CSV.** Los tres van seguidos de un campo con 000!. Esto afecta a la comparación de los signos candidatos incluso cuando su dibujo es legible en la fuente. Es una diferencia entre una transcripción por líneas y una selección de estrofas del mismo objeto.

## Alineación sin usar los tres candidatos

Se ocultaron 070, 430 y 048 al mismo tiempo. La columna de par único exige que la posición solo admita un destino, que el destino solo admita esa posición y que coincida el bloque ordenado de códigos ocultos. En un caso indeterminado hay al menos un candidato del mismo código, pero no se cumple el criterio completo.

| Código | En CSV | En TXT | Par único | Sin par posible en TXT | Indeterminados en CSV |
|---|---:|---:|---:|---:|---:|
| 070 | 32 | 31 | 31 | 1 | 0 |
| 430 | 43 | 39 | 36 | 4 | 3 |
| 048 | 18 | 18 | 15 | 0 | 3 |

Al retirar también 076 como ancla, las cinco posiciones sin par son las mismas. Los pares únicos pasan a 31, 37 y 16, respectivamente. En sentido inverso ningún caso del TXT queda sin un destino posible en el CSV. No se suman las dos pasadas.

| Línea y campo del CSV | Qué se pierde | Dónde mirar en el TXT |
|---|---|---|
| I6, 30 | 430 suelto entre la segunda barra y 006.022f.076. Caso de partida en [B72](concordarEntradas.md). | Filas 203–204 |
| I4, 98 | 430.076 – 006 – 000! dentro de un tramo mayor. Quedan los dos 048 anteriores. | 289–290 |
| I1, 98 | 430.076 – 006 – 000! entre 090 y (076.)076 | 390–391 |
| I14, 1 | 070 en el compuesto inicial 070.062.071. Se pierde también 026. | 401–402 |
| I14, 116 | 430.076 – 006 – 000!.076 | 434–435 |

## Seguimiento exploratorio de 006

La concentración en 006 se vio después de la alineación. Es un hallazgo descriptivo. Al contar el primer componente del campo siguiente aparecen **seis** comienzos 430.076 – 006 en el CSV y **tres** en el TXT. Conviene distinguir las grafías.

| Lugar | Campo siguiente | Campo posterior | Fila conservada |
|---|---|---|---|
| I9, 54 | 006.006 | 040 | 96 |
| I4, 2 | 006 | 700 | 261 |
| I4, 98 | 006 | 000! | Ninguna |
| I1, 98 | 006 | 000! | Ninguna |
| I14, 116 | 006 | 000!.076 | Ninguna |
| I12, 98 | 006.071 | 382 | 508 |

En el [impreso de Barthel, pp. 70–74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82), I1 e I4 presentan puntos suspensivos tras el 6. En I14 figura un 76 dudoso. Los tres 000! del CSV no autorizan a restaurar el mismo signo en los tres lugares. La etiqueta de campo 98 surge al contar campos de líneas diferentes, incluidas marcas de separación. No localiza una misma zona física.

**Consecuencia.** Si se exige coincidencia de todo el segundo grupo, solo cuatro de los seis ejemplos tienen exactamente 006 y solo uno de esos cuatro tiene continuación clara en el CSV. Los otros dos ejemplos contienen componentes adicionales. Contarlos como seis réplicas de una sola expresión ocultaría ese contraste. La única continuación íntegra con 006 simple, 700, no basta para rellenar ninguna laguna. No se observó en este cotejo que un 048 ocupara el lugar de un 430 ausente. No se resuelve la lectura oral de ninguno de los tres signos.

## Método y reproducción

Se conservaron los códigos numéricos en orden, incluyendo los de los compuestos, sin 999, 000 ni los objetivos. Para cada hueco i del CSV y j del TXT se suman la longitud de la subsecuencia común más larga de los prefijos y la de los sufijos. Si la suma iguala el óptimo global, el emparejamiento de huecos es posible. Se consideran todos esos emparejamientos. No se elige el que favorezca al candidato. La optimización numérica omite puntuación y variantes, y el registro conserva la grafía original. Los índices de campo comienzan en uno. La alineación concatenada sigue el orden de archivo y permite el cruce de líneas. El seguimiento de 006 sí exige una misma línea o fila.

Desde la raíz usar los dos archivos de [B72](concordarEntradas.md) y ejecutar `node baston/pasajeI.js I.csv I_stanzas.txt --verificar`. Se verifican las huellas y el registro completo, incluido el control sin 076.