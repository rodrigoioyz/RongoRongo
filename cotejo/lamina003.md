# B611 · H y Q cambian la barra contigua y conservan la familia 099

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

![Tres cortes de la línea 3 de H, P y Q](espacio/lamina003.png)

[Ampliar la lámina](espacio/lamina003.png) · [Recortes y coordenadas](muestras003.json) · [Código](lamina003.ps1)

**El contraste más próximo es el de H y Q.** A la izquierda se conservan 600.003a y 385.003a. A la derecha se conserva 007. En medio H lleva 670 y 099, mientras Q lleva 670.003a y 099b. Cambia la presencia de la barra en el calco y también una letra de la figura. Lo que no cambia es la familia 099. P tiene 480a.004.003a antes de 099 y 007. En P también cambia la figura de la izquierda. No cabe igualar 480.004 a 670 por este solo ejemplo.

| Pasaje | 003 en cada uno de los dos grupos previos | 670 o 671 inmediato | Figura |
|---|---|---|---|
| Hr3 G51 | No | Sí | 099 |
| Pr3 G44 | No | No | 099 |
| Qr3 G39 | Sí | Sí | 099b |

[Barthel 1958, pp. 59–60](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=17) ya alineó estas tres copias. La prueba nueva enfrenta la predicción de [B609](cruceCabeza.md) con las diferencias internas. La posición de 099 y 007 se mantiene aunque cambie el grupo previo. Los tres testimonios son una sola familia, sin una versión con 522 en el lugar. Por ello el paralelo sirve para evaluar necesidad y es insuficiente para probar por qué se escogió 099.

## Comprobación de las barras

Se marcó a mano una franja de tres columnas en la terminación derecha del grupo previo. Se contó en cuántas filas aparece al menos un píxel del canal rojo inferior a cada umbral. La diferencia en la continuidad vertical se conserva en los cuatro cortes. No se utiliza el área de tinta como número de incisiones.

| Recorte x, y, ancho, alto | Franja x, y inclusive | R<96 | R<128 | R<160 | R<192 |
|---|---|---:|---:|---:|---:|
| [Hr](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png) 765,54,99,25 | 828–830, 57–74 | 2/18 | 5/18 | 5/18 | 5/18 |
| [Pr](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) 608,47,85,22 | 665–667, 51–66 | 5/16 | 10/16 | 14/16 | 16/16 |
| [Qr](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) 789,72,124,28 | 872–874, 77–96 | 17/20 | 19/20 | 19/20 | 20/20 |

Los soportes son copias de los calcos de T. S. Barthel, 1958, a 1000 píxeles de ancho. Origen cero. Las mediciones describen estos dibujos. [Horley 2009, p. 254, fig. 3](https://doi.org/10.4000/jso.5813) documenta otros 003 finos de Mamari ausentes en los calcos. Por ello no se certifica la ausencia de un surco en H.

En PowerShell 7 sobre Windows ejecutar `./cotejo/lamina003.ps1` para reproducir los recuentos locales. Con `-Destino salida.png` se genera la composición en un archivo nuevo. Fuentes en Wikimedia Commons, recortes y anotaciones de 2026 bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
