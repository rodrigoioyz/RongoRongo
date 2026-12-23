# Hasta dónde llega la validación de Hua

23 de diciembre de 2026 · R163–R164 · [Tres combinaciones gráficas](tresHua.md) · [Reconstrucción de Ca7](README.md) · [S1 Dataset](journal.pone.0353287.s002.csv) · [Código](controlesHua.js) · [Resultados completos](controlesHua.json) · [Referencias](../docs/BIBLIOGRAFIA.md)

**Hua es un nombre lunar documentado y un candidato defendible en Ca7.** La comparación externa favorece ese nombre para una posición entre *Maharu* y *Atua*. La prueba no identifica independientemente los dos extremos en la tablilla. Por tanto, queda por demostrar si la figura colgante aporta el nombre o si un conocedor del calendario podía recuperarlo por el orden.

## R163

### Qué se puede comprobar sin mirar los glifos

| Pregunta | Fuente externa | Alcance |
|---|---|---|
| ¿Existe el nombre en Rapa Nui? | [POLLEX, FUA.3C](https://pollex.org.nz/entry/fua.3c/), que remite al [diccionario de Fuentes de 1960](https://pollex.org.nz/source/30/) | Registra *O/hua* para la primera noche después del cuarto creciente. Es evidencia léxica indirecta, sin identificación de un signo. |
| ¿Existe una asociación vegetal con esa forma sonora? | [Ministerio de Educación de Chile, 2012, programa de tercer año](https://peib.mineduc.cl/wp-content/uploads/2016/04/201210041824330.ProgRapaNui-3web.pdf#page=66) | Entre las acepciones de *hua* figura el brotar de un fruto. Es compatible con una pista por semejanza sonora. No identifica qué objeto dibujó el escriba. |
| ¿Se conserva esa cadena de nombres fuera de la isla? | [Malo, 1903, apartado 15 de la explicación de las noches](https://hawaiian-grammar.org/resources/Malo-Hawaiian-Antiquities.pdf#page=61) | En Hawái, *Mohalu → Hua → Akua* ocupa las posiciones 12–14. Malo relaciona el nombre con el contorno de un huevo. Ese motivo pertenece al testimonio hawaiano. |

Consultamos la entrada de Fuentes a través de POLLEX. No contamos el diccionario y la base como dos testimonios. La explicación vegetal propuesta por Guy (1990) y discutida por [Valério (2024)](https://academic.oup.com/book/58672/chapter/485388496) compite con otras interpretaciones del dibujo. [Horley (2011, fig. 9)](https://doi.org/10.4000/jso.6314) considera incierta una posible correspondencia con un rasgo visible del disco lunar. La asociación hawaiana tampoco suministra la traducción rapanui de un signo.

### Qué pasa al excluir toda Rapa Nui

Se usaron las 48 listas de [Valério, Tamburini y Corazza (2026a, 2026b)](https://doi.org/10.1371/journal.pone.0353287). Se separaron las cuatro columnas RPN, sin utilizarlas para sumar aciertos externos. Se mantuvieron los códigos de los autores, con comparación exacta de celdas. `fua` reúne cognados de *Hua*. `maharu` y `atua` representan las otras dos familias de nombres. Los códigos no reproducen literalmente la pronunciación de cada isla. Las celdas compuestas se conservan enteras.

Esta comparación retrospectiva no emplea recitados, datos de signos ni el ajuste histórico de [R006](../iteraciones/hitos.md#r006). Es una pregunta nueva sobre la transferencia entre calendarios. La selección de los vecinos procede de la hipótesis anterior. Los autores de la base tuvieron en cuenta la posición relativa al codificar los cognados. Esto limita la independencia de la comprobación. Tampoco cabe sumar los testimonios de Malo y POLLEX a las 44 columnas.

| Información disponible al buscar *Hua* | Listas en que se puede preguntar | Respuesta exacta `fua` |
|---|---:|---:|
| Se conoce solamente la posición más frecuente, la 13, elegida sobre estos mismos datos | 44 | 19 |
| Se conoce *Maharu* y se pide la noche siguiente | 43 | 25 |
| Se conoce *Atua* y se pide la noche anterior | 22 | 15 |
| Hay exactamente una entrada entre *Maharu* y *Atua* y se oculta su nombre | 15 | 14 |

Los denominadores cambian. El último resultado cubre 15 de las 44 listas y **no mide la probabilidad de lectura del glifo**. En 40 listas aparece `fua` aislado, en posiciones que van de la 10 a la 19. Las demás no tienen esa entrada exacta.

| Subconjunto del último contraste | Aciertos / casos |
|---|---:|
| Hawái | 2 / 2 |
| Listas maoríes con prefijo MAO | 3 / 3 |
| Mangareva | 1 / 1 |
| Marquesas | 7 / 8 |
| Cook meridionales | 1 / 1 |

En **MRQ3_N** aparece `fua` en el lugar 11, antes de `maharu` en el 12. El hueco entre `maharu` y `atua` contiene `aivaku`. Si se excluyen todas las Marquesas, quedan 7 aciertos en 7 casos, repartidos en cuatro conjuntos. Esto evita que una sola región explique la regularidad. Algunas listas están emparentadas y comparten fuentes.

**Control de especificidad.** Buscamos también cualquier otro par de extremos que apareciera con una sola entrada intermedia en al menos 15 listas externas. Hubo cuatro pares adicionales. Su solución más frecuente se repitió en 13/19, 14/16, 8/16 y 6/15. Una serie tradicional puede ser muy predecible sin que conozcamos su escritura. El umbral se escogió después de observar la cobertura del caso de interés. Es un control descriptivo.

En el conjunto reservado, RPN1, RPN2 y RPN3 presentan *Maharu → Hua → Atua* con *Hua* en los puestos 9, 12 y 10. RPN4 tiene `waru_fua` en el 8 y carece de los extremos exactos. El artículo señala anomalías de transmisión en RPN4. Se conserva sin enmendar. Las otras tres listas proceden de la misma tradición que motivó la hipótesis y no se añaden a 14/15.

## R164

### La predicción para los dos grupos siguientes

Si fijamos provisionalmente *Maharu → Hua* en los grupos 12 y 13 de Ca7 y dejamos libre lo que sigue, hay 25 secuencias externas con ese comienzo. En el puesto siguiente aparecen 14 veces `atua`, ocho `maitu`, dos `fotu/fotu` y una forma compuesta `atua#mate1#fotu/fotu`. Se preservan las diferencias entre formas simples y compuestas.

El resultado cambia al exigir dos noches concretas. Encontramos cuatro secuencias exactas *Atua → Hotu* y dos *Hotu → Atua*. Otras seis llevan *Atua* y una forma ampliada `fotu/fotu#nui3`. Estas últimas pertenecen a las Marquesas. Quedan otras continuaciones en los [resultados](controlesHua.json). El orden más frecuente con una sola posición libre no demuestra la longitud de la expresión.

Hay un contraste adicional que prescinde de *Atua* como extremo. Si el grupo 21 es *Maure*, entre *Maharu* y *Maure* caben dos o tres noches según cómo se segmente 059f con el creciente de G15, descontando el estribillo intermedio. Solo tres listas externas contienen esos extremos exactos en ese orden y a esas distancias.

| Lista | Entradas entre los extremos | Consecuencia |
|---|---|---|
| MGV, Mangareva | `fua · atua · fotu/fotu` | Compatible con tres noches y *Hua* primero. |
| MRQ4, Marquesas | `fua · atua · fotu/fotu#nui3` | Compatible con tres noches y una forma ampliada al final. |
| MORI | `atua · fotu/fotu` | Dos noches. *Hua* aparece antes de *Maharu*. |

La tercera lista ilustra por qué la distancia no identifica por sí sola el nombre. Además, **ninguna de las 44 listas externas** contiene en una misma celda los elementos exactos `kore` y `ono` que permitirían partir de una sexta Kokore bajo esa codificación. No se puede saltar de seis arcos visibles en Ca7 a dos nombres vecinos ya conocidos por una fuente externa. RPN1–3 sí reproducen una secuencia de seis al inicio del tramo. RPN4 continúa hasta siete.

### Lectura de trabajo y condición de refutación

| Grupos de Ca7 en D1 | Reconstrucción mínima | Lectura condicionada |
|---|---|---|
| 12 | Creciente aislado | *Maharu* si se acepta el límite de la primera serie |
| 13 | Colgante unido al creciente de la derecha | *Hua* es el candidato principal |
| 14–15 | 059f seguido de creciente | *Atua* es la primera opción para la posición siguiente. *Hotu* depende de que haya un segundo puesto y del orden elegido. |
| 16–20 | Regreso de la fórmula que separa las series | No se añade un nombre de noche por cada 041. |

**La prueba pendiente para 074f** necesita un contexto en el que podamos predecir la identidad de *Hua* sin conocer los nombres vecinos. Una identificación externa del mismo episodio en G o H, o una versión paralela que cambie únicamente el colgante y esté asociada por otra fuente a un nombre distinto, sí discriminaría entre hipótesis. Un texto que identificase inequívocamente otra noche con la misma combinación cuestionaría una lectura fija. Hasta entonces, se conservan Gv4 y Hv11 sin traducir y se distingue el nombre de la noche del valor del componente aislado.

## Reproducción

El [CSV original](journal.pone.0353287.s002.csv) procede de [S1 Dataset](https://doi.org/10.1371/journal.pone.0353287.s002), © 2026 M. Valério, F. Tamburini y M. Corazza, PLOS ONE, [Creative Commons Attribution](https://creativecommons.org/licenses/by/4.0/). Se conserva la notación original. Se verificaron el artículo y el CSV. El apéndice filológico S1 no pudo consultarse íntegramente. Los recuentos se basan en los rótulos publicados y no adjudican por cuenta propia la etimología de cada variante.

Ejecutar `node mamari/controlesHua.js` desde la raíz. El programa comprueba la huella SHA-256 tras normalizar saltos de línea, separa los cuatro registros locales, no une el final y el inicio de un mes y conserva cada excepción junto a su identificador. La tabla `calendarios.listas` del [JSON](controlesHua.json) permite auditar cada columna. Las comprobaciones gráficas y calendáricas están separadas.

## Continuación

[R165–R169](relieve059.md) comparan las figuras posteriores al grupo de Hua con Ab2 y prueban fuera del calendario las propuestas para 059. [R170–R173](huri002.md) siguen el rastro del vecino 002 hasta el tramo de Ca14.
