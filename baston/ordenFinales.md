# ¿Son lecturas alternativas de una entrada o entradas distintas?

**B367–B369 · 28 de diciembre de 2026** · [Diseño previo](planFinales.md) · [Cálculo](ordenFinales.js) · [Resultados y coordenadas](ordenFinales.json)

## B367 · Un orden que conserva cada final una sola vez

En las transcripciones de [P y Q](https://richardsproat.com/ror/matches/Pr05_Qr05.html), [Q y H](https://richardsproat.com/ror/matches/Qr05_Hr05.html) y [Pr5 con la continuación Hr6](https://richardsproat.com/ror/matches/Pr05_Hr06.html), se toman las entradas situadas estrictamente entre el cierre de 554 y el siguiente grupo 8 solo, incluida su variante 8a. Se conserva el cambio de línea de H. Es la delimitación de [B359](bordes13.md). Se omiten las letras en esta primera comparación. Los números indican **el último grupo antes de 15–22**.

| Posición en el orden común mínimo | P | Q | H |
|---|---|---|---|
| 1 | — | — | 141.59 |
| 2 | 110 | 110 | 110 |
| 3 | 27 | — | — |
| 4 | 13 | 13 | — |
| 5 | 200 | 200 | 200 |

Un guion indica que la versión no tiene una entrada emparejada. No identifica una laguna material ni decide si hubo adiciones o supresiones. D2 invierte el orden de los componentes de 141.59. Se obtiene la misma disposición.

Hay cinco finales numéricos distintos. De los 120 órdenes posibles que utilizan cada uno una sola vez, **solo uno conserva las tres versiones en su orden**. P fija el orden de cuatro y H coloca el grupo restante antes de 110. Q confirma parte de ese orden. La columna de 13 se puede conservar sin enfrentarla con 110. 27 y 13 ya son entradas sucesivas de P. 200 sigue a 13 tanto en P como en Q. La tabla es un orden común posible, no la restitución de un original.

## B368 · El precio de enfrentar 13 con 110

Se enumeraron **50 191 alineaciones** de las series de cuatro, tres y tres entradas en el orden P, Q, H. Cada columna consume una entrada de una, dos o tres copias sin alterar su orden. Para cada par en una columna se cobra 0 si coincide o si hay dos vacíos, 1 si solo hay una entrada y un coste elegido *w* si hay dos diferentes. Se suma para los tres pares. Ninguna terminación ha sido fijada como ancla. Es un análisis de sensibilidad, sin estimaciones de tasas de copia.

| Comparación del último grupo numérico | Coste mínimo | Alineaciones óptimas | De ellas, enfrentan 13 con 110 | Con 27 o con 200 |
|---|---:|---:|---:|---:|
| *w* = 0,5 | 4 | 1 | 1 | 0 |
| 1 | 6 | 2 | 1 | 0 |
| 1,5 | 6 | 1 | 0 | 0 |
| 2 | 6 | 1 | 0 | 0 |
| 3 | 6 | 1 | 0 | 0 |

En la solución de coste 4 la entrada con 110 de H cae frente a 13 de P y Q. A la vez, el 110 de P y Q queda frente a 141.59 de H. **La hipótesis de intercambio exige aceptar también ese segundo desacuerdo** en esta solución. Con coste 1 hay empate con B367. Con coste 1,5 o mayor en la tabla se conserva la secuencia de cinco.

La conclusión cambia al exigir identidad de una entrada completa. Sin permitir sustituciones, comparar la base y el final numéricos produce 70 alineaciones mínimas de ocho columnas. Con las letras del final y del cierre se obtienen 210 de ocho, y con los cuatro grupos literales se obtienen 756 de nueve. En este último modelo con *w* = 1 hay cuatro óptimos. Los cuatro enfrentan 13 con 110, dos también con 27 y uno también con 200. Una alineación puede hacerlo en varias columnas. Al dar el mismo peso a todas las discrepancias, una entrada con una sola letra distinta cuenta tanto como dos entradas completamente diferentes. Por eso se separan los modelos.

## B369 · ¿Es automático que exista ese orden único?

Se mantuvieron los integrantes de cada copia y se permutó por separado su orden interior. Para cada una de las 24 × 6 × 6 = 864 ternas se contó cuántas secuencias de cinco finales, uno por tipo, admiten las tres filas como subsecuencias. La idea de este control se añadió tras ver el orden común.

| Órdenes compatibles | Ternas |
|---:|---:|
| 0 | 792 |
| 1 | 36 |
| 2 | 24 |
| 3 | 12 |

Una sola secuencia común es una restricción real bajo este modelo. Las piezas transmiten material emparentado y se eligió un pasaje ya conocido por sus paralelos. **36/864 no es una probabilidad de que la lectura sea correcta**, ni una prueba de nombres de personas. La coincidencia más robusta es la precedencia de 110 respecto de 200 en las tres versiones. La identidad de las bases y la conservación de los cierres deben comprobarse por separado.

Desde la raíz, ejecutar `node baston/ordenFinales.js I.csv tablets.json --verificar`.
