# Qué se imprimió entre 21 y 90 en I6

**B326–B327 · 28 de diciembre de 2026** · [Plan de trabajo](planAlcance.md) · [Desfase del visor](cortesVisor.md)

## B326 · El signo de interrogación procede de la extracción

En la [p. 72 del impreso de Barthel, quinta fila de I6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82), entre 150 y 87 se lee **21:90.76**. El texto que se extrae automáticamente devuelve 21?90.76. En I7, después de 729, se produce el mismo problema con 21:95. Se revisó la imagen de la página, incluida la forma clara de la interrogación en la segunda fila de I6, después del 700 precedido de V. La interrogación tiene gancho. La marca en discusión consta de dos puntos separados.

Para dejar el contraste comprobable se midieron cuatro ventanas de 9 × 17 píxeles en la copia de consulta de 871 × 1230. Se conserva [el canal rojo de los cuatro signos de puntuación](puntosI6.json) por filas en base64, con la huella de la página. Coordenadas desde cero, desde arriba a la izquierda. El alto va de la primera fila con tinta a la última, ambas incluidas. El hueco es la mayor cantidad de filas vacías entre ellas.

| Lugar | x, y de la esquina | Filas con canal rojo inferior a 128 | Alto | Hueco |
|---|---|---|---:|---:|
| I6 entre 21 y 90 | 494, 382 | 388–389 y 395 | 8 | 5 |
| I7 entre 21 y 95 | 416, 666 | 672–673 y 678–679 | 8 | 4 |
| I8 entre 21 y 90 | 410, 1023 | 1028–1030 y 1035–1036 | 9 | 4 |
| I6 interrogación | 397, 310 | 312–321 y 323–325 | 14 | 1 |

Con umbrales 96, 128 y 160, las tres marcas de apilamiento miden 8–9 de alto y dejan 3–5 filas libres. La interrogación mide 14 y deja una. Es un control visual local escogido al ver la página. [Programa de medición](puntosI6.js), ejecutable con `node baston/puntosI6.js`. [Extracción opcional de los píxeles](puntosI6.ps1) para la misma copia PNG. Otra rasterización del PDF cambia las coordenadas.

## B327 · Qué cambia en el contraste de 755

El [índice de 21, p. 96](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=15) también incluye I6 sin interrogación. Su extracción deja una duda en I8, ausente de la fila correspondiente del [índice de 76, p. 111](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=30). La fila de I8 del texto corrido lleva dos puntos. El índice agrupa I13 con las demás pese a que en la [p. 74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84) se distingue **V90**. No se cuentan estos índices como lecturas adicionales.

| Campo de I.csv | Comienzo según las pp. 72 y 74 | Centro | Tercero | Grupo siguiente |
|---|---|---|---|---|
| I6 #53 | 21:90.76 | 87 | 755 | 404.76 |
| I13 #47 | 90.76 | 13 | 755 | 72.76 |

En [B286](README.md#b286--revisión-de-i6-y-el-único-par-que-supera-los-dos-filtros) y [B325](cortesVisor.md) quedó abierta una duda de transcripción. Se cierra para el impreso de I6. También se conserva la barra impresa inmediatamente después de 21:95 en I7. No se añade una nueva pareja al recuento de [B279–B283](extremos090.md). El triplete de I6 y el de I13 conservan el tercer grupo y un inicio a su derecha. A la vez cambian el círculo y el centro. Por ello el contraste **no aísla el efecto de 021**. Esta revisión de la página no resuelve por sí sola qué trazos hay en la madera.
