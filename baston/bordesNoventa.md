# El borde de 090 y las dos coincidencias exteriores

**B165 · 27 de diciembre de 2026** · [Protocolo](planNoventa.md) · [Programa](bordesNoventa.js) · [Apariciones y vecinos](bordesNoventa.json)

## Partir de las barras impresas sin cortar por 076

Se recuperan por separado los dos flancos de cada barra de [B31](barras076.json) y se conserva la grafía del impreso. El localizador de esta tabla numera **barras**, no grupos. El criterio se aplica a la forma completa.

| Forma | Antes, 98 barras | Después, 98 | Antes, 84 con ambos vecinos legibles | Después, 84 |
|---|---:|---:|---:|---:|
| 090 | 4 | 1 | 4 | 1 |
| 090f | 1 | 0 | 1 | 0 |
| 090.076 | 0 | 17 | 0 | 14 |

Los lugares con 090 a la izquierda se distribuyen entre I6, I7, I9 e I14. El único 090 liso a la derecha se encuentra en [I7, barras 11 a 12](desfase076.md), en el tramo sin 076. En I.csv su primera barra está codificada como laguna. La presencia de un 090 suelto tras una barra y la de un 090 anterior a una barra impiden imponer un solo corte universal.

## Cambiar el inicio siguiente en I.csv

De las 26 entradas de cualquier longitud que acaban en 090 literal, solo cuatro preceden a 090.076. Otros inicios son 700.076 tres veces y 099.076 dos veces. En total hay 20 formas siguientes, con variantes y signos inciertos. La agrupación fija 090–090.076 no explica por sí sola el predominio de finales. En I14 se encuentran tanto el límite marcado como el no marcado que ya documentaba B36.

## Retirar el requisito de dos inicios en otra pieza

Se recorre cada línea de cada matriz sin franquear extremos ni ceros. Se identifica el 090 aislado y se comprueba si el vecino directo es un compuesto positivo que termina en 076. En el Bastón aparece antes de ese compuesto 19 veces en D1 y 15 en D2. Después aparece solo dos veces en cada edición. Son los mismos **I8#114 e I11#123** y en I.csv ambos se marcan 090f. Este contraste no exige entradas de tres posiciones.

| Exterior de I | Ubicación | Antes y después de 090 según los números | Paralelo numérico de I |
|---|---|---|---|
| Pequeña de Santiago | Gv3#10 en D1, Gb3#10 en D2 | 044 – 090 – 430.076 – 670 | I1#97 tiene 093 – 090 – 430.076 – 006. |
| Honolulu | Tb7#7 en D2, T5 en el impreso | 090 – 090 – 090.076 – 010.002 | I5 e I14 comparten la última transición en D2. En I falta el trío 090 – 090 – 090.076 contiguo en las dos matrices. |

En el resto de las piezas no hay más coincidencias de 090 simple con un compuesto terminado en 076 al lado. D1 no contiene T. Los números ocultan una diferencia importante. En la [p. 58 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=16) **Gv3 lleva 44f y 90f**. La [p. 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=38) da en T5 dos 90 sin letra seguidos de 90.76. Se comprobarán ahora las doce grafías finales de I.csv en la edición impresa y las fotografías de los dos pasajes externos. Los números de grupo de una edición no se trasladan directamente a otra.

`node baston/bordesNoventa.js I.csv --verificar`
