# R213 · Doce listas y las nueve posiciones de P

24 de diciembre de 2026 · [Intervalos](intervalos.md) · [Variantes](variantes551.md) · [Posiciones repetidas](repeticionesListas.json) · [Programa](permutacionExacta.js)

**Ninguna de las ocho listas rapanui iniciales identifica el pasaje.** Si se agrupan 008 y 081, el parecido más alto corresponde a las noches de Hawái. Si se distinguen los dos códigos, el máximo pasa a las noches maoríes. La elección de una lista cambia al modificar una equivalencia gráfica aún incierta.

## Qué ocurre con las plantas

En [Davletshin (2022, p. 204)](https://doi.org/10.15286/jps.131.2.185-220), el ejemplo de las cinco variedades de plátano con la fórmula *he maika* procede del manuscrito de **Estevan Atan**. El autor remite a Heyerdahl y Ferdon (1965, fig. 131) e indica que hizo enmiendas. En el párrafo siguiente trata por separado dos listas de plantas del Manuscrito E. Otro ejemplo de cinco variedades aparece en el [corpus de Métraux](ejemplos.md). No se han contado estos testimonios como réplicas independientes.

Para el nuevo control se tomaron **diez nombres de taros** que [Barthel (1978)](https://doi.org/10.1515/9780824887186) atribuye al Manuscrito E en el apartado 3, «Taro», de su discusión etnobotánica. La consulta corresponde a la relación normalizada del libro, no a una lectura del manuscrito original. Se excluyeron los nombres adicionales que el autor recoge de otras fuentes y las marcas editoriales. En la lista numerada las palabras compartidas son *ngeti* entre 1 y 2, *tea* entre 2 y 8 y *ketu* entre 5 y 6. Se mantuvo *teatea* como una palabra. La racha máxima es dos. Se desconoce qué cambiaría conservando todas las fórmulas introductorias de la narración.

## Un solo contraste por lista y codificación

El análisis de partida ensayaba dos sentidos con 2.000 permutaciones por sentido. Aquí se calcula el máximo sobre **ambos sentidos y todas las ventanas contiguas de nueve** dentro de cada permutación. Cada valor p es la proporción exacta de ordenaciones cuyo máximo iguala o supera el observado. No equivale al menor valor p de los dos sentidos.

Para cada una de las 36 parejas de entradas se cuentan componentes compartidos en P y palabras compartidas en la lista, con un tope de dos. Se correlacionan esos vectores por Pearson. Para una ventana constante se asigna puntuación cero por convención computacional. Las dos listas sin ninguna repetición carecen de contraste informativo y se señalan con raya.

| Lista | Entradas | r máximo unidos | p unidos | r máximo separados | p separados |
|---|---:|---:|---:|---:|---:|
| Noches de Rapa Nui | 30 | 0,535 | 0,369 | 0,530 | 0,198 |
| Meses, Thomson | 13 | 0,360 | 0,369 | 0,451 | 0,139 |
| Reyes, Thomson | 13 | — | 1 | — | 1 |
| Atua Matariri, primer progenitor | 41 | 0,642 | 0,083 | 0,440 | 0,213 |
| Lugares, Englert | 21 | 0,422 | 0,313 | 0,302 | 0,821 |
| Reyes, Manuscrito A, tramo | 22 | 0,516 | 0,083 | 0,440 | 0,249 |
| Reyes de Hiva, Manuscrito E | 10 | — | 1 | — | 1 |
| Ñames de Ma’eha, Englert | 18 | 0,405 | 0,175 | 0,489 | 0,048 |
| Control hawaiano | 30 | **0,831** | 0,032 | 0,496 | 0,283 |
| Control maorí | 30 | 0,555 | 0,036 | **0,610** | 0,016 |
| Control tahitiano | 30 | 0,587 | 0,044 | 0,463 | 0,078 |
| Taros, análisis adicional | 10 | 0,078 | 0,810 | 0,207 | 0,538 |

Los p de la tabla incorporan la búsqueda dentro de cada lista. Para las ocho listas rapanui iniciales, el umbral de Bonferroni por codificación es 0,00625. El 0,047619 de los ñames no supera esa corrección. Contar ambas codificaciones como una sola familia tampoco cambia la conclusión. Los controles polinesios pueden compartir convenciones culturales. Ninguno identifica por sí mismo el tema o la lengua de P.

## Cómo se verificó

El [archivo de entrada](repeticionesListas.json) conserva la longitud y las posiciones de cada palabra repetida, contadas desde uno. Los once primeros registros se obtuvieron de las listas de trabajo de `pruebas_metoro.py`, tras quitar las partículas definidas en aquel programa. Las grafías de esas listas no se cotejaron de nuevo en sus originales. El último registro se obtuvo de los tres pares de taros descritos arriba. Por diseño no se añaden palabras genéricas a las entradas.

Al agrupar 008 y 081, las clases de posiciones por sus componentes repetidos tienen tamaños 5, 3 y 1. Al separarlos, los tamaños son 5, 2, 1 y 1. Por ello se pueden recorrer 504 y 1.512 órdenes de clases equiprobables en lugar de 362.880 órdenes de posiciones. Un cálculo independiente en Python enumeró las 9! permutaciones de posiciones para las dos codificaciones y coincidió en los 24 recuentos. En taros obtuvo 293.760 y 195.360 máximos iguales o mayores, respectivamente.

Ejecutar `node serie022/permutacionExacta.js`. El programa lee los intervalos de P de [R199](graficos.js), conserva 553 y comunica los dos coeficientes direccionales, el numerador de la cola conjunta, el total y la probabilidad. La comparación mantiene la hipótesis de nueve intervalos. No demuestra que los nueve sean entradas de la misma clase.

[R219](plantasH.md) localiza la comparación de Davletshin en Hv11. [R220](formulaTaros.md) comprueba que añadir a cada entrada una única palabra común conserva los resultados exactos de los taros.
