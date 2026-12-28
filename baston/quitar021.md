# Retirar 021 sin cambiar los dos vecinos

**B241–B242 · 28 de diciembre de 2026** · [Plan](planPuesto087.md) · [Programa](quitar021.js) · [Inventario](quitar021.json)

## B241 · No se localiza un par mínimo para 021:090.076

En el [Bastón](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) y [las otras trece piezas de Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), buscar todos los grupos legibles con 021 y algún componente más. Eliminar solo 021. Conservar primero letras, orden, puntos y apilamientos y después solo números en orden. Comparar con cualquier aparición del grupo reducido que tenga los mismos vecinos legibles inmediatos. Los límites, dudas y barras no puntúan. Numeración desde uno. Los números de D1 y D2 se contrastan también por separado.

| Inventario | Con 021 en compuesto | Existe la versión reducida | Pares con al menos un lado igual | Con los dos lados iguales |
|---|---:|---:|---:|---:|
| Literal | 33 | 17 | 12 | 0 |
| Mismos archivos sin letras y sin distinguir punto y dos puntos | 33 | 21 | 42 | 0 |
| D1 | 32 | 20 | 30 | 0 |
| D2 | 45 | 37 | 49 | 2 |

Las dos primeras columnas cuentan lugares. Las dos últimas cuentan comparaciones, que pueden compartir un mismo lugar. No se excluyen dos apariciones en una sola pieza. No se exige que las dos obras tengan relación histórica.

Las dos coincidencias de D2 son ajenas a 090. En el caso de interés se encuentran coincidencias parciales distintas.

- **A la derecha.** El 087 de I4, I5 e I6 tiene un único homólogo tras 090.076 simple, I3 #64–65. Los tres cotejos comparten ese mismo ejemplo. El 607 de I8 tiene otro en I7 #99–100, también tras 090.076 simple. Por tanto **los dos seguidores principales se encuentran sin 021**. En I13 el grupo reducido conservaría la V, sin ejemplo literal.
- **A la izquierda.** I4 #82 e I2 #91 tienen los mismos dos grupos previos, 070 – 600. Los siguientes son diferentes. I6 #53 e I4 #115 comparten 150 antes y la base 087 después, pero en I4 aparece **087.078**. Si se borrara también 078 se produciría una coincidencia artificial de los dos lados.

No es posible aislar una traducción por adición de 021. Con 021 cambia la frecuencia de 087 y el lugar en la serie. El hecho de que ambos seguidores existan con y sin 021 descarta que añadirlo sea indispensable para escribir cualquiera de los dos.

## B242 · Qué contienen realmente los dos pares de D2

En ambos casos el centro tiene **dos vecinos iguales a cada lado** tras reducirlos a números. Esta condición más fuerte se comprobó después del resultado.

| Lugares D2 | Izquierda | Centro | Derecha |
|---|---|---|---|
| Ha2 #16 frente a Pa2 #9 | 001.063 – 070 | 202.021 frente a 202 | 382 – 382 |
| Pa9 #6 frente a Ha9 #36 | 047 – 200 | 372.021 frente a 372 | 020.006 – 214 |

Al volver a las letras de Rongopy, Hr2 #16–17 tiene **202 – 021t** frente a Pr2 #10, 202s. Pr9 #6–7 tiene **372 – 021t** frente a Hr9 #35, 372. En Pr9 la figura anterior lleva interrogante en el archivo y en Hr2 hay una diferencia adicional de forma en 202s. Son dos ejemplos de la grafía reducida baja 021t, representada separadamente en esa edición. No son los apilamientos 021:090 del Bastón. Es posible que una edición agrupe lo que otra registra en un campo independiente. Véase [B115](campoExtra.md) sobre las variantes reducidas.

Solo se propone un contraste gráfico entre conservar y omitir un elemento en transcripciones editoriales del mismo pasaje. Los candidatos de H y P no certifican el significado lingüístico de 021 ni su presencia en todas las copias. Deben cotejarse las versiones de Q y el dibujo antes de trasladar una regla.

Ejecutar `node baston/quitar021.js I.csv tablets.json --verificar`. El resultado conserva los pares de un solo lado y distingue las dos distancias. El algoritmo elimina cada ocurrencia de 021 de una en una, junto al separador anterior si lo tiene o al posterior si es inicial.
