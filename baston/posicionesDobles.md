# ¿Qué posición ocuparía una sola copia?

**B82 · 27 de diciembre de 2026** · [Criterio](planFuncionDoble.md) · [Programa](posicionesDobles.js) · [Datos por posición](posicionesDobles.json)

Al retirar I4, I8 e I14 del Bastón quedan **144 intervalos de tres grupos en D1 y 123 en D2** con dos inicios bien identificados. El primer grupo de cada intervalo lleva 076 y se dejan dos grupos interiores, Y y Z. El siguiente inicio ya queda fuera de la cuenta.

**En ambas ediciones aparecen un 048 y un 280 simples en Z y ninguno en Y.** Los dos lugares se conservan al pasar de una matriz a otra. Son dos observaciones en total, una por signo. El uso final existe con y sin copia. El repertorio es demasiado corto para convertirlo en una regla.

| D1 | D2 | Intervalo y siguiente comienzo |
|---|---|---|
| Ia01 g17 | Ia11 g17 | 522.076 – 027 – **048** / 090.076 |
| Ia09 g38 | Ia3 g37 | 002.076 – 244 – **280** / 001.076 |

Aquí la barra oblicua indica el corte del análisis. La presencia de una incisión requiere verificación aparte. Las cuentas usan solo intervalos entre dos inicios del mismo renglón sin 000 ni 076 interior. Por ello se pierden ventanas donde la matriz usa el cero para representar una barra.

### Qué ocurre con el primer grupo interior y el inicio siguiente

| Pasaje retirado | Primer interior | En Y frente a Z en otras líneas, D1 y D2 | Otros intervalos con el mismo inicio siguiente, D1 y D2 |
|---|---|---|---|
| I4 | 001 | 1 frente a 1 y 1 frente a 0 | 430.076 abre 9 y 8 |
| I14 | 211 | 1 frente a 0 en ambas | 633.076 abre 3 y 2 |
| I8 | 022 | Sin ejemplos en ambas | 326.076 abre 1 en ambas |

Los tres compuestos de la derecha vuelven a abrir intervalos en otras líneas. Los tres pares ordenados de interiores 001 – 048, 211 – 048 y 022 – 280 no se recuperan como tales en esos tríos, tampoco invertidos. **El análisis por posición favorece provisionalmente un cierre ampliado**, pero no permite elegir por sí solo entre una copia expresiva, una cantidad u otra operación. Las bases 048 y 280 también pueden iniciar intervalos al llevar 076. En las líneas de control se observa una apertura con 048.076 en ambas matrices y cuatro o tres con 280.076.

### El control que más limita la propuesta

El número de grupos se mide desde el primer inicio hasta antes del siguiente. En un intervalo de cuatro hay tres interiores. Se informa dónde están los dos iguales. Se excluyó el arranque de la comparación de igualdad.

| Muestra | De tres grupos | Interiores iguales en los de tres | De cuatro grupos | Dos primeros iguales | Dos últimos iguales |
|---|---:|---:|---:|---:|---:|
| D1 completa | 178 | 1 | 20 | 1 | 4 |
| D2 completa | 156 | 0 | 20 | 1 | 3 |
| D1 sin I4, I8, I14 | 144 | 1 | 14 | 1 | **0** |
| D2 sin I4, I8, I14 | 123 | 0 | 16 | 1 | **0** |

Fuera de las líneas iniciales **no hay otra duplicación final en intervalos de cuatro de esta selección**. En cambio, I2 contiene 050 – 050 – 497 entre inicios. Por ello dos figuras iguales no tienen que ocupar la última posición interior. Tampoco corresponde calcular una significación para los ejemplos que dieron origen a la pregunta.

**Pista posterior al cálculo.** El 211 de I14 tiene un único paralelo en Y, en I10 antes de 049. La semejanza numérica de 049 y 048 no los identifica. Hay que recuperar las variantes del impreso antes de comparar los dibujos.

Para verificar ejecutar `node baston/posicionesDobles.js --verificar`. Se utiliza la matriz de [B81](copias.md), sin colapsar repeticiones. Los casos que contienen barras se abordan con el CSV original por separado.