# Qué pasa cuando la barra basta para fijar el final

**B88 · 27 de diciembre de 2026** · [B87](puestoZ.md) · [Código](cierresBarra.js) · [Los 97 cortes y las 19 series](cierresBarra.json)

Control exploratorio motivado por la exclusión del 593 de I6. En vez de exigir otro compuesto acabado en 076 a la derecha, partir de todas las barras de [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Retroceder por campos legibles sin 076 hasta encontrar el primer obstáculo. Exigir que este sea un comienzo estricto X.076. No cruzar una barra, una laguna o el cambio de línea. Las diferencias del archivo con el impreso se conservan en [B70](conciliarBarras.md).

**De 97 barras, 58 permiten volver a un inicio así.** En 53 hay Y seguido exclusivamente por una o más copias de otra figura. Cincuenta tienen una copia, dos una pareja y una tiene cuatro. Nueve de los cincuenta casos simples quedaban fuera al imponer la condición de B87 a la derecha. Las tres series múltiples del subconjunto con barra ya estaban en B87. No se suman los resultados de los dos estudios.

| Inicio y primer interior | Final repetido seguido de barra | Final simple seguido de barra en la misma línea |
|---|---|---|
| I6, 067.076 – 149 | 090 – 090 – 090 – 090 (campos 113–116) | 593 (campo 49) |
| I6, 700.076 – 381 | 023 – 023 (61–62) | Sin ejemplo |
| I8, 499.076 – 532a | 631 – 631 (33–34) | 501 (38) |

En I6, después de 593 y la barra se lee 755.076.075. Eso explica la exclusión anterior. El [impreso de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) confirma los dos límites de I6. Una repetición puede ser más larga que un par. No se deduce que cuatro 090 y dos 048 expresen la misma operación lingüística.

## ¿Toda repetición equivale a un cierre?

Otro control prescinde incluso de exigir un arranque a la izquierda. En todo el CSV hay 19 series máximas de campos idénticos adyacentes legibles, incluidas las de 076 solo o compuesto. A cinco les sigue una barra, a ocho un comienzo estricto directamente, a cinco otro campo legible y a una un campo con suplemento. Las cinco con barra se clasifican una sola vez aun cuando después de la barra haya un comienzo. Se cuentan series completas, sin emparejar las copias internas.

Un contraejemplo es I4, campos 31–32. Tras los dos 129 todavía aparecen 071 y 381.052hx antes de la barra. En I5, tras 090.076 hay dos interiores distintos, 013 y 291, antes de 755 – 755 y la barra. La repetición por sí sola no señala siempre un límite y el marco corto de 048 y 280 tampoco agota las terminaciones repetidas. A ninguno de los tres pares objetivo le sigue una barra explícita. Su posición final se infiere de lo que sigue y de las comparaciones, con mayor apoyo para I4 que para I14 o I8 con 280.

Ejecutar `node baston/cierresBarra.js I.csv --verificar`. Los cortes sin una forma admisible llevan n igual a cero.