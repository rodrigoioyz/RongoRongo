# Cuatro 095 y cuatro nuku, pero no hay una correspondencia de cuatro a cuatro

**B187 · 28 de diciembre de 2026** · [Reglas](repetirHakaua.md) · [Código](cuatroBv3.js) · [Posiciones y recuentos](cuatroBv3.json) · [Recitado](https://kohaumotu.org/rongorongo_org/metoro/bv03.html) · [Impreso p. 49](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7)

Bv3 contiene cuatro signos de la familia 095, contando la variante 95x, y cuatro segmentos con *nuku*. Es tentador emparejarlos por orden. Hay **dos menciones tempranas** en W1 y W3, luego W14 y W49. La cuenta completa de 51 segmentos impide que cada uno corresponda a un 095 distinto si se mantienen los límites siguientes.

Se emparejaron las tres menciones de *marama* en W20, W31 y W36 con las tres figuras 022 en orden. W46, la única mención de *maitaki*, se puso junto al 002 independiente. Se permitieron de uno a tres segmentos contiguos por grupo. La versión estricta reserva un segmento para cada ancla. La flexible deja que el ancla contenga otros segmentos. En ambas se contó además la variante en que un segmento oral queda fuera. No se usan *nuku*, *ua* ni *hakaua* para escoger las rutas.

| Modelo para toda la línea | D1, 44 grupos | D2, 42 grupos | Mayor número de signos 095 distintos con *nuku* |
|---|---:|---:|---:|
| Anclas de un segmento | 108 864 | 4 838 400 | 3 |
| Anclas de un segmento y una omisión oral | 768 096 | 43 013 376 | 3 |
| Anclas flexibles | 457 272 | 22 804 032 | 3 |
| Anclas flexibles y una omisión oral | 2 697 522 | 174 276 654 | 3 |

Los totales son asignaciones posibles, no nuevas observaciones. El máximo cuenta **grupos** y no premia dos veces un 095 aunque admita dos menciones. En D2 un mismo G1 puede cubrir W1 y W3.

## La posición que origina la discrepancia

En todas las filas, *ma te hakaua* W32 queda en G29 de D1 y G27 de D2, el tercer 095 numérico y un 95 sin letra en el impreso. La explicación es local. Entre W31 y W36 hay exactamente cuatro segmentos y entre las dos lunas hay cuatro grupos. Cada grupo debe recibir al menos un segmento. No hay espacio para alterar ese reparto, incluso cuando otras partes de la línea admiten millones de soluciones. Es la misma evidencia que B172 con un análisis explícito de sus supuestos.

En el modelo estricto, W23 *ma te ua* puede quedar ante 066, 540.091 o 053. No se lo puede mover hasta el 095 de W32. W1 coincide con el primer 095. W14 y W49 admiten 095 y alternativas. Eliminar solamente el ancla de W31 abre a W32 tres destinos, 095, 044 y 166. Eliminar solo W20, W36 o W46 lo mantiene en 095 con las demás condiciones estrictas.

## Una pregunta pendiente sobre la escritura

Todos esos cálculos exigen que se recite algo por cada grupo. Para medir el coste de romper esa condición, mantener las lunas de W31 y W36 y enumerar las 16 maneras de omitir un grupo y un segmento interiores. Separar la variante de omitir un grupo y asignar dos segmentos a otro. Comprobar en la imagen si el primer grupo gráfico podría leerse como 090 sin cambiar los demás. Para 053 y 095 en Bv3 y 053 y 090 en Cb4, comprobar qué posibilidades subsisten aunque no se limite el número de omisiones, siempre que se respeten los límites identificados.

`node baston/cuatroBv3.js I.csv --verificar`
