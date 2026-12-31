# B908 · Recuperar las posiciones de *to toga* ocultando la segunda palabra

[Programa](ciegoTo.cjs) · [Las 140 posiciones por registro](ciegoTo.tsv) · [Líneas](lineasTo.tsv) · [Márgenes](resumenTo.tsv) · [Competidores](competidoresTo.tsv) · [Cómo se detectó la asociación](patronToga.md)

Se ocultó al algoritmo la palabra X después de *to* en todo B. Se conserva cada W que contenga el par, aunque X sea infrecuente. Un W con dos pares cuenta una vez y conserva las dos opciones al abrir el resultado. La entrada del algoritmo consiste en posiciones, sin las palabras. Se asignan grupos a W en orden, con uso único, máxima cobertura y distancia total mínima. Se conservan todos los empates. El primer análisis de B907 ya había identificado la hipótesis y este es un control interno retrospectivo.

De 140 W elegibles en 22 líneas de B, cinco contienen *to toga*. Para 004.064 hay doce grupos simples de dos componentes en T. Con un W de tolerancia se asignan seis. Al revelar X se recuperan los cinco *toga* y un *kava*. Los otros seis grupos no seleccionan ningún W. **El resultado es 5/6 para los puestos seleccionados, 5/5 para las apariciones de la expresión y 5/12 respecto de todos esos grupos en B.** Cada fracción responde a una pregunta diferente.

| T | W candidatos con *to X* | W seleccionados | De ellos *to toga* |
|---|---:|---:|---:|
| Centro | 140 | 4 | 3 |
| ±1 | 140 | 6 | 5 |
| ±2 | 140 | 6 | 5 |
| ±3 | 140 | 7 | 5 |
| ±1 sin Bv10 | 134 | 4 | 3 |
| ±1 solo las cuatro líneas con *to toga* | 26 | 5 | 5 |

Incluso entre otras expresiones de esas cuatro líneas se recuperan los cinco W correctos. Br10 W34 con *to rarahoi* compite por el mismo dibujo que W35, que resulta más cercano. En Bv10 W40 *to rima* queda fuera a un W. En Bv9 se mantiene la ambigüedad entre dos dibujos RRC pero el W es el mismo.

## Otros signos que podrían predecir los mismos lugares

Por cada tipo de dos componentes en B se hace competir a todas las posiciones *to X* antes de abrir X. Se usan pares numéricos en T, D1 y D2 y formas literales en RRC, excluidos componentes inválidos o de laguna. Se cuenta el máximo de W con *to toga* recuperables entre empates.

| Registro | Tipos | Primero | Aciertos | Mejor alternativa |
|---|---:|---|---:|---|
| T | 180 | 004.064 | 5 | 063.009, 1 |
| D1 | 180 | 004.064 | 5 | 063.009, 1 |
| D2 | 176 | 004.064 | 4 | 300.755, 1 |
| RRC | 176 | 004.006 | 5 | 200.010, 2 |

Es una comparación por cobertura de la misma expresión. La selección de *to* y de la palabra evaluada fue posterior a examinar los datos. Los recuentos no son una estimación de significación estadística ni de eficacia sobre textos desconocidos. Las cinco menciones proceden de una misma tablilla. Fuera de B no hay un solo *to toga* con el que repetir la prueba. La asociación permite anticipar una elección de Metoro bajo esa condición. Sigue abierta la referencia de *toga*.
