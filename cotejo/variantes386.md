# B507 · 386 puede ocupar la posición de 384 en una secuencia repetida

29 de diciembre de 2026 · [Protocolo](contrastes386.md) · [Todos los cambios de B506](copias386.json) · [Programa](copias386.js)

**El mejor paralelo de 386 entre dos piezas es una figura de la misma familia, 384, entre dos pares de signos repetidos.** El paralelo se conserva si se cambia de edición. Cambia el número de veces que se reproduce el tramo en P.

## La comparación sin palabras

Se probó cada 386 del inventario general contra cada componente legible de una pieza distinta. Se exigió un vecino idéntico a cada lado y se registraron todas las extensiones. Entre 31 pares con cambio en D1 y 37 en D2 solo dos y uno respectivamente conservan dos vecinos por cada lado. Los tres proceden del mismo lugar de H.

| Edición | En la Gran San Petersburgo | En la Gran Santiago | Coincidencia hacia la derecha desde el cambio |
|---|---|---|---|
| D1 | Pv7 G60, 386 | Hv6 G18, 384 | 078, 078 |
| D1 | Pv7 G62, 386 | Hv6 G18, 384 | 078, 078, 010, 001, 700, 061 |
| D2 | Pb7 G59, 386 | Hb6 G19, 384 | 078, 078, 010, 001, 700 |

En todas las filas preceden dos 078. La duplicación de P en D1 permite dos alineaciones. Al alinear por el final queda el segundo 386, el que la [edición con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) anota 386V. La repetición completa en P se interrumpe antes en D2. En [Barthel, p. 68](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=78), la fila de P tiene V386.77, frente a 384 rodeado de 77 en H. Su [índice, p. 131](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=141) también conserva esa diferencia. Los 077 del impreso y los 078 digitales se refieren aquí a los vecinos de este pasaje. No se los equipara en el resto del corpus.

Hay un segundo indicio, más corto. En [Hr10 y Pr9](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=74) las matrices hacen corresponder 091 – 091 – **386** – 065 con 091 – 091 – **381** – 065. Un 386 anterior se conserva en ambas piezas después de 061.001.061. Las cifras de la misma familia pueden conservarse en un lugar y alternar en otro.

**Resultado.** Hay razón para comparar la función de las figuras humanas antes de asignar una palabra privativa a 386. En este lugar no hay recitado. Una variación del dibujo, una variante ortográfica y una sustitución de término siguen siendo explicaciones distintas.

## Precisión documental para la pareja de peces

La [tabla de B506](copias386.md) refleja lo que dan las matrices y sus variantes digitales. En [Barthel, p. 69](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=79), Pv9 lleva **V700f dos veces**, frente a **700f dos veces** en Hv8. La misma comparación confirma la pareja y obliga a limitar el contraste 710bf/700f a la edición digital. El cuadro sinóptico del impreso deja en blanco partes repetidas. No se cuenta como una verificación separada de cada vecino.

Ejecutar `node cotejo/copias386.js --verificar`. Los recuentos de cambio son pares de posiciones, no decisiones independientes de escritura.
