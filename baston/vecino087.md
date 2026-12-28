# El signo 087 después de 021:090.076 en el Bastón

**B233–B234 · 28 de diciembre de 2026** · [Observación y controles](washington090.md) · [Programa](vecino087.js) · [Datos y posiciones](vecino087.json)

## B233 · Qué se mantiene al ocultar la figura compuesta de S

En la matriz D1, al pedir 090 autónomo, un campo libre y 070 autónomo, solo aparecen los dos lugares de Sb7 y uno de I5. En D2 aparecen los dos de Sa7, el correspondiente de I y un segundo lugar de I. Los centros de I son 099.076 o, solo en D2, 076. **Solo los dos de Washington contienen a su vez 090**. D1 tiene 090.021 y 090.090, D2 tiene 021.090 y 090.090. Las letras f y los dos puntos proceden de [la transcripción literal](washington090.md), no de estas matrices numéricas. La discrepancia del índice sigue abierta.

A continuación se buscan los grupos de exactamente tres componentes con 076 al final y 021 y 090 en los dos primeros puestos en cualquier orden. Los cinco casos se encuentran en el Bastón en ambas matrices. Ninguna otra pieza permite probar la continuación de ese triple. Para el contraste se conservan todas las variantes de letra de cada base. Se requiere que el grupo siguiente esté dentro del renglón y no tenga 0 o 999. Los números corresponden a grupos completos, sin fundir dos vecinos ni atravesar una barra.

| Grupo en I | Total D1 | Con siguiente legible D1 | Seguido de 087 D1 | Total D2 | Con siguiente legible D2 | Seguido de 087 D2 |
|---|---:|---:|---:|---:|---:|---:|
| 021 y 090 con 076 | 5 | 5 | **3** | 5 | 5 | **3** |
| 090.076 | 61 | 57 | 1 | 52 | 49 | 1 |
| Otros con 021 que terminan en 076 | 3 | 2 | 0 | 2 | 2 | 0 |

Las matrices se refieren a los mismos lugares físicos. El único 090.076 simple ante 087 autónomo es el de I3, que continúa con 499. Hay siete 087 autónomos en I. Los otros tres que quedan tras descontar los cuatro anteriores van detrás de 205.076, 020.010 y 600. Los seis 087 autónomos fuera de I no están precedidos por la combinación triple.

El análisis abarca en I 32 grupos legibles de tres componentes con 076 final en D1 y 31 en D2. Al ordenar los dos primeros por número solo para esta comparación resultan 24 y 22 tipos. El de 021 y 090 es el único que aparece más de dos veces. El número reducido de casos comparables debilita cualquier argumento de excepcionalidad.

## B234 · Los dos casos que se apartan de la serie están tras una barra

Esta distinción se vio **después** de examinar los vecinos. El archivo [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) conserva 999 como marca de división donde las matrices numéricas pueden tener un cero. Los puestos de la tabla se cuentan desde uno en ese archivo y no indican el orden cronológico de ejecución.

| Lugar | Antes | Grupo | Siguiente | Después | Campo en D2 |
|---|---|---|---|---|---|
| I4 #82 | 600 | 021:090.076 | **087** | 291 | Ia8 #79 |
| I5 #23 | 007 | 021:090.076 | **087** | 224 | Ia7 #22 |
| I6 #53 | 150 | 021:090.076 | **087** | 755 | Ia6 #50 |
| I8 #76 | barra | 021:090.076 | 607 | 755.076.075 | Ia4 #75 |
| I13 #11 | barra | 021:090V.076 | 021h | 020.010 | Ia13 #11 |

Se revisaron en la digitalización de Barthel [I3–I5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81), [I6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82), [I8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83) e [I13](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84). En I6 la extracción da un interrogante entre 21 y 90. Si se retira ese caso quedan dos coincidencias interiores de dos. El [índice de 021](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf) incluye las cinco líneas. D2 agrupa 224 con 222 en I5, lo cual afecta la continuación más larga. La comparación inmediata termina en 087.

**Control por posición.** Exigiendo un vecino legible antes y otro después en el CSV, 087 autónomo continúa al triple en 3 de 3 casos y a 090.076 simple en 1 de 37. En las mismas tres líneas I4 a I6 son 3 de 3 frente a 0 de 10. Si se admite un compuesto que incluye 087, I4 #116 añade 087.078 al grupo de control. En ese caso son 3 de 3 frente a 1 de 10. Al examinar solo el campo inmediatamente posterior a una barra, 087 sigue al triple en 0 de 2 y a 090.076 en 0 de 16. Es el inventario de barras del CSV sin exigir consenso entre ediciones. No se confunde con [el control de barras compartidas](bordesNoventa.md).

**Límite decisivo.** No existe un solo caso interior de ese triple fuera de I4 a I6. En estos cinco lugares la posición y el tramo del Bastón varían juntos. No sabemos si interviene la barra, el contenido de la sección o la repetición de una misma fórmula. Además, la unión de 021 con 090 en I carece de la f del pasaje de Washington. El parecido numérico no identifica una palabra común en ambos textos.

Desde la raíz, `node baston/vecino087.js I.csv tablets.json --verificar`. El [catálogo de las otras tablillas](https://raw.githubusercontent.com/jgregoriods/rongopy/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) aporta la notación literal de S. El resultado conserva los campos con grafías dudosas para auditar exclusiones.
