# B746 · Cuánto hay que reordenar la lámina de Philippi

31 de diciembre de 2026 · [Lámina comparada, p. 25](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=3) · [Foto de Tori 4](https://evols.library.manoa.hawaii.edu/bitstreams/23805d30-cd30-48cb-8abf-9cc7f0bf6eaf/download#page=8) · [Cálculo](ordenPhilippi.cjs) · [Resultados](ordenPhilippi.tsv)

**El orden de la lista de A y H exige volver a líneas de la lámina que ya se habían visitado.** En las posiciones 1–15 se requieren al menos siete cambios entre XI, XII y XIII. Recorrer cada línea una sola vez permitiría dos. Incluso si se eligiera el orden de las tres líneas a conveniencia y se permitiera saltar dentro de cada una, habría que retirar por lo menos tres posiciones para encajar en ese modelo.

Kondratov y después Horley y López Labbé ya señalaron que el orden difiere del Bastón. El cálculo nuevo mide cuánto depende esa inferencia de escoger una sola de las semejanzas dibujadas. El resultado es condicional. No se hizo una nueva identificación de cada signo del original de madera.

## Datos y límites

Se leyó la figura 1 de [Horley y López Labbé, 2015](https://hdl.handle.net/10524/75827), en su imagen de 1890 × 2687. Se usaron los números impresos junto a las zonas sombreadas de arriba para ubicar las posiciones de abajo. Se agrupó por **número romano**, sin resolver los segmentos de a a d ni la doble banda de XII. Así se evita inferir un salto solo porque el número se imprimió entre dos segmentos. En la reproducción consultada no se pudo fijar un marcador superior inequívoco para 5 o 14. No se completaron por analogía con las aves vecinas.

| Líneas candidatas | Posiciones de la lista |
|---|---|
| XI | 7, 9, 10, 19 |
| XII | 6, 11, 12, 13, 17, 21 |
| XIII | 4, 15, 18, 20 |
| XI o XII | 2, 3 |
| XI o XIII | 1 |
| XII o XIII | 8, 16 |
| Sin fijar | 5, 14 |

Se conserva la numeración de los dibujos de la figura. [Guy, 2004, pp. 40–41](https://www.academia.edu/1274039/Where_Does_the_Santiago_Staff_Begin), advierte de la errata XI por XII en el texto de Philippi. [Horley, Davletshin y Wieczorek](https://www.academia.edu/43898597/How_Many_Scripts_Were_There_On_Easter_Island), discusión de la fig. 9, explican el empalme de líneas. No se equipara el número romano con el código de línea de una transcripción moderna.

## Prueba que se puede comprobar a mano

Bastan cinco referencias fijas. Las posiciones 4, 7, 10, 11 y 15 llevan a XIII, XI, XI, XII y XIII. Para regresar a XIII hay que abandonar al menos una vez un tramo ya visitado y volver a él. Leer la lámina al revés tampoco elimina ese regreso. El análisis exhaustivo no depende solo de este ejemplo.

| Tramo | Tratamiento de 5 y 14 | Rutas | Cambios de línea | Mínimo de posiciones que hay que retirar para visitar cada línea una vez |
|---|---|---:|---:|---:|
| 1–10 | 5 libre | 48 | 5–8 | 2 |
| 1–15 | Se omiten | 16 | 7–9 | 3 |
| 1–15 | Se admiten las tres líneas | 144 | 7–11 | 3 |
| 1–21 | Se omiten | 32 | 12–14 | 6 |
| 1–21 | Se admiten las tres líneas | 288 | 12–16 | 6 |
| 1–15 sin la posición 4 | Se admiten las tres líneas | 144 | 6–10 | 2 |

Cada ruta es una combinación de etiquetas de línea, con alternativas de una misma línea colapsadas. Se cuenta un cambio cuando dos posiciones consecutivas consideradas tienen distinto número romano. Para el número de retiradas se calcula la subsecuencia más larga compatible con cada una de las seis permutaciones de las líneas. Se conserva la mejor, con repeticiones permitidas. El número de rutas **no** mide la probabilidad de la hipótesis. No se han contado coincidencias fuera de los candidatos de la figura para las 19 posiciones fijadas o acotadas.

## Aplicación a E

El [cotejo anterior](fuenteE.md) propone correspondencias de F1 con 1–15, con una figura adicional al inicio y algún contorno intercalado. **Las cifras se calcularon en la lista de A/H**, no sobre una segmentación independiente de E. Si el emparejamiento es correcto, F1 conserva parte de una selección ya reordenada. Eso es más informativo que encontrar el perfil de un ave suelta. El trabajo de selección pudo hacerse durante la composición de un cuaderno o antes de ella. No se necesita postular una cuarta copia física para explicarlo.

La prueba no selecciona entre H → A, A → H o un modelo común. No demuestra que F2 complete la lista ni que [las tres filas de abajo](contrasteE.md) tengan la misma fuente. Tampoco se justifica declarar independiente de Jaussen toda una hoja porque su primera fila se relacione con otro impreso.

## Reproducción

```sh
node brechas/ordenPhilippi.cjs --verificar
```

Con Node.js 20 o superior, sin dependencias. En el último campo del TSV, 1, 2 y 3 representan XI, XII y XIII. Sin la opción de verificación el programa vuelve a escribir la tabla. Para impugnar el mínimo hay que proponer y localizar correspondencias adicionales o revisar el orden de la lista.
