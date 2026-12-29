# B576 · Dos cabezas distintas reciben la misma palabra

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

[Programa](aspa522.js) · [Resultados](aspa522.json) · Ejecutar `node cotejo/aspa522.js --verificar`

**La referencia a un ariki se mantiene al cambiar de cabeza en el cuerpo en aspa.** La comparación de 522f y 099 en un mismo renglón es más informativa que el recuento aislado del tocado. Se retiró toda Cb13. Se respetaron los grupos simples y el margen principal de un segmento de [B575](exacto522f.md).

| Grupo completo sin dudas | Casos | *ariki* en el centro | *ariki* ±1 | Media al desplazar ±1 | *tagata* ±1 |
|---|---:|---:|---:|---:|---:|
| 522f | 9 | 5 | 7 | 1,25 | 1 |
| 099 sin letras | 8 | 1 | 7 | 1,20 | 3 |
| 099 con letras | 3 | 1 | 1 | 0,21 | 0 |
| 059 con o sin letras | 15 | 0 | 0 | 0,89 | 3 |
| Otros 520–529, excluido 522 | 8 | 0 | 2 | 0,61 | 3 |
| 530–539 simples | 3 | 0 | 1 | 0,26 | 0 |
| 290 y 390 | 20 | 0 | 0 | 1,33 | 5 |
| Resto 200–499 | 482 | 11 | 19 | 18,24 | 153 |

La asociación de 099 es sensible al margen. Seis de sus siete coincidencias están **un segmento después** del centro, incluida Ev8. Un desplazamiento sistemático o una asociación con el grupo siguiente requieren comprobación. Su único fallo a ±1 es Ab5, G31, centro W38, *ariki* en W41. Para 522f hay cinco aciertos ya en el centro. En las dos primeras filas el desplazamiento cíclico uniforme por línea da fracciones de cola de 0,0000164 y 0,0000082. Describen este criterio, sin corrección por selección histórica ni independencia de contextos. No son probabilidades de que una traducción sea correcta.

## Cuando aparecen juntas

| Línea | Primera figura y posición W con *ariki* | Segunda figura y posición W con *ariki* |
|---|---|---|
| Bv8 | 099 G6, W9 | 522f G11, W17 solo al ampliar a ±2 |
| Cb11 | 099 G2, W3 | 522f G14, W15 |
| Cb12 | 099 G16, W18 | 522f G24, W26 |
| Ev8, en sentido de recitación | 522f G23, W25 | 099 G28, W30 |

En tres de las cuatro líneas se emparejan ambas con **menciones diferentes** de *ariki* a ±1. En Ev8 se invierte el orden y con ello se descarta explicar los ejemplos solo por elegir siempre la primera mención disponible para 099. Ev8 no es una copia de Cb11 o Cb12. Las coincidencias de *tagata* se cuentan por separado y pueden compartir ventana con las de *ariki*.

[Barthel, pp. 266–267](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=8) ya reconocía el uso compartido. Este cálculo evalúa por separado la forma exacta, el efecto de la tolerancia y la competencia dentro de una misma línea. La semejanza de la cabeza de 520 con 059 procede de [Valério, nota 22](https://academic.oup.com/book/58672/chapter/485388496). El resultado negativo para 059 suelto no excluye que represente un tocado en ciertos contextos. No se ha probado que el cuerpo sea un signo separable con lectura propia.

## Método

Para cada clase y palabra se maximiza el número de asociaciones en orden sin reutilizar una mención. En cada línea se enumeran todos los desplazamientos orales y se combinan sus distribuciones por convolución con números de doble precisión. Los códigos orales 48, 14 y 28 son *ariki*, *atariki* y *tagata*. Las cuatro piezas representan una única tradición de recitación aquí documentada por una sola persona. El desglose por tablilla está en el JSON.
