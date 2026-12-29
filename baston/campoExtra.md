# Ocho finales distintos tienen un signo reducido justo después de X.076

**B115 · 27 de diciembre de 2026** · [Criterio](planCampoExtra.md) · [Programa](campoExtra.js) · [Correspondencias y controles](campoExtra.json)

En [B114](enumeraciones.md) se seleccionaron a posteriori tres grafías de Y. Su distribución se concentra en una clase de cuatro campos.

| Y literal | Tríos | Cuatro con A y B distintos | Cuatro con A y B iguales |
|---|---:|---:|---:|
| 021h | 0/218 | 3/18 | 0/6 |
| 021t | 0/218 | 3/18 | 0/6 |
| 022h | 0/218 | 2/18 | 0/6 |
| 022f, control | 0/218 | 0/18 | 1/6 |

Sin I3 ni I13, las tres primeras grafías juntas están en cinco de doce finales distintos y en cero de 182 tríos. Los tres 021t proceden de I11. No se ofrecen como tres confirmaciones independientes. El único 022f de la tabla es el anterior a 280–280. **La letra sí importa**. [Barthel, *Grundlagen*, apartado sobre la notación](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=51) identifica h y t con formas reducidas en posición alta y baja. La f representa trazos añadidos al contorno. Son descripciones de la disposición del signo. Ninguna de las tres letras representa un sonido documentado.

## El campo adicional puede depender de la agrupación

| Campo inicial en I.csv | Contexto de interés | Qué conserva la segunda matriz numérica |
|---|---|---|
| I11 #1, #5, #100 | 021t ante 326, 506 o 291 | Cuatro grupos en los tres casos. D2 Ia1, grupos 1, 5 y 98. |
| I6 #3 | 001V.076 – 021h – 530 – 061.048.061 | D2 Ia6 #3 reúne **021.530**. Tres grupos. |
| I4 #90 | 002.076 – 021h – 460 – 522f | D2 Ia8 #87 reúne **021.460**. Tres grupos. |
| I3 #74 e I13 #40 | 022h ante 530 | Cuatro grupos en D2 Ia9 #73 e Ia13 #39. |
| I13 #11 | 021:090V.076 – 021h – 020.010 – 069 | Falla la búsqueda exacta por componentes. En D2 Ia13 #11, 090.021.076 sustituye al grupo inicial. El segundo 021 queda separado y el final se conserva. |

D1 recupera las ocho agrupaciones numéricas. D2 conserva en siete el orden completo de los componentes, pero en solo cinco de esos siete también la agrupación. En la octava se revisaron manualmente los vecinos del grupo 11, desde el arranque de la línea hasta 071.076. El JSON conserva vacío el resultado de la búsqueda literal de esa octava secuencia. Dos ediciones de las mismas incisiones no son dos observaciones arqueológicas.

La [transcripción de I6 en otra interfaz](https://rongorongo.top/line/I/a/6) asocia 076 y 021h en su presentación. En [I13](https://rongorongo.top/line/I/r/13) también se presentan juntos componentes de 076 y las formas reducidas. Las convenciones discrepan sobre el agrupamiento. No es una demostración de cuál era la unidad que se recitaba.

## ¿Se recupera el trío al retirar un campo?

En **ninguno de los 18** se recupera un trío idéntico en otro renglón retirando el segundo, tercer o cuarto campo por separado. Tampoco reaparece el final AB completo como Y y Z de un trío en otra línea. Quedan dos coincidencias parciales al saltar el segundo campo.

* I13 #40 comparte 430.076 y 530 con I5 #16. Los finales son 062.050 y 381.
* I6 #3 comparte la clase 001.076 y 530 con I11 #24 solo si se retira la V. Los finales son 061.048.061 y 002.

**Juntar dos componentes y borrar uno son operaciones diferentes.** La primera ya ocurre en una edición. La segunda no restituye ningún paralelo completo. Sigue abierta la posibilidad de que un componente pequeño modifique a un vecino. Esta pista no autoriza a leerlo como partícula ni a trasladar la regla a 022f. Ejecutar `node baston/campoExtra.js I.csv --verificar` con las matrices del proyecto.
