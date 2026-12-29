# B439 · ¿Se ven los travesaños de 011 en los pasajes paralelos?

29 de diciembre de 2026 · [Datos de imagen](trazosOnce.json) · [Medición](trazosOnce.js) · [Selección original de contextos](parientes.md)

**El mejor contraste gráfico es Pv3 #19 frente a Qv4 #4.** En el calco de P se ve un interior claro continuo entre dos líneas verticales. En el lugar correspondiente de Q se ven cuatro franjas de tinta que cruzan el centro. A ambos lados se conserva `445y – X – 30c – 30c – 2Vd`. La alternancia existe en el dibujo publicado. Por sí sola admite tanto una variación de escritura como una diferencia de contenido en una fórmula repetida.

El segundo contraste de B423 tiene otra calidad. Después de `600 – 27 – 700c`, Pv3 #32 presenta divisiones. **Pv4 #7 queda indeterminado**. Su interior se confunde con el contorno en parte del recorrido. Davletshin agrupa ambos lugares entre los ejemplos rayados. No conviene usar esta pareja para demostrar que el mismo escriba omitía los travesaños. Pr6 #8 presenta el mismo problema.

## Veinte lugares, seis vistas

Se contó desde uno cada grupo separado por guion en [la transcripción con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Cada fila de la tabla corresponde a una barra. Las líneas se cuentan desde arriba en estas reproducciones de Barthel, que presentan las filas orientadas para lectura. Se localizaron las barras por los vecinos, conociendo los códigos. La selección no es ciega.

En la columna de caídas, cada número cuenta las interrupciones oscuras de la columna central a un umbral distinto. El tramo es la mayor longitud vertical clara, en píxeles consecutivos. Las coordenadas son de la copia analizada, con origen arriba a la izquierda, desde cero. El límite final de y queda fuera.

| Lugar | Grupo | x | y inicial–final | Caídas a 96 / 128 / 160 | Tramo |
|---|---|---:|---:|---:|---:|
| Pv3 #19 | 1 | 232 | 54–70 | 0/0/0 | 14 |
| Qv4 #4 | 11 | 64 | 109–134 | 4/4/4 | 4 |
| Pv3 #32 | 11 | 389 | 51–70 | 2/4/4 | 2 |
| Pv4 #7 | 1 | 119 | 74–91 | 0/0/0 | 8 |
| Qv4 #17 | 11 | 304 | 109–134 | 4/4/4 | 3 |
| Qv4 #32 | 11 | 647 | 108–134 | 2/3/3 | 6 |
| Hv1 #26 | 11 | 718 | 5–22 | 1/3/3 | 4 |
| Qv4 #39 | 1 | 802 | 108–134 | 0/0/0 | 22 |
| Pr6 #8 | 1 | 124 | 122–139 | 0/0/0 | 7 |
| Hr6 #41 | 11 | 614 | 135–155 | 2/3/3 | 4 |
| Qr6 #10 | 11 | 205 | 173–198 | 3/3/3 | 4 |
| Pr7 #16 | 600.1 | 254 | 147–164 | 0/0/1 | 5 |
| Pr7 #17 | 1.95j.3a | 260 | 147–164 | 0/0/0 | 14 |
| Hr7 #46 | 605.11 | 927 | 162–182 | 2/2/2 | 6 |
| Hr7 #47 | 11.95j.3a | 935 | 162–182 | 2/2/2 | 6 |
| Qr7 #32 | 400.11 | 694 | 206–231 | 3/3/3 | 5 |
| Qr7 #33 | 1.95j.3a | 705 | 206–231 | 0/0/0 | 21 |
| Pr7 #9 | 11 | 136 | 147–164 | 0/3/3 | 3 |
| Hr7 #39 | 11 | 792 | 162–181 | 2/2/2 | 8 |
| Qr7 #24 | 11 | 536 | 206–230 | 3/3/3 | 5 |

**Controles de lectura.** En Qv4 #39 se distingue una barra lisa en la misma línea que las tres rayadas. En la secuencia `99 – 11 – 7` de los tres rectos, con `99?` en Q, aparecen caídas en los tres centros a 128. El umbral 96 pierde las de Pr7 #9. Los controles ilustran por qué cero caídas a un umbral no basta para declarar una barra lisa.

**Compuestos de la línea 7.** En H hay divisiones en ambas barras. En Q se ven divisiones en la primera y el eje de la segunda conserva 21 píxeles claros seguidos. En P el primer interior es demasiado estrecho para resolverlo y el segundo conserva 14 píxeles claros. El calco de Q respalda la mezcla de códigos en esa edición. No establece que se alternaran dos lecturas.

## Qué cambia al cotejar otros dibujos

La [figura 7 de Davletshin (2021), p. 119](https://www.researchgate.net/profile/Albert-Davletshin/publication/380232893_Hatching_in_the_Hieroglyphic_Script_and_Iconography_of_Easter_Island_Rapa_Nui_Comparison_with_Maya_and_Nahuatl_Scripts/links/6864c1a939c358351205fdda/Hatching-in-the-Hieroglyphic-Script-and-Iconography-of-Easter-Island-Rapa-Nui-Comparison-with-Maya-and-Nahuatl-Scripts.pdf#page=24), reproduce dibujos de Paul Horley. Se cotejaron los tres paneles pertinentes y el [apéndice de la p. 135](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/522/385#page=40). La correspondencia entre ediciones se hizo por las figuras vecinas y la posición dentro del pasaje. Los números tras dos puntos son del apéndice y los precedidos de # corresponden a la tabla de arriba.

| Panel de la figura 7 | Lo que se ve en Horley | Consecuencia |
|---|---|---|
| Inferior izquierdo | La barra de **Pv3 es lisa y la de Qv4 está rayada**. Bv6 presenta otra barra lisa junto a una pareja de figuras. | El contraste Pv3 #19 / Qv4 #4 se conserva en ambas series de dibujos. Bv6 #11 tiene otros vecinos numéricos, entre ellos `95f – 95f`. No es un tercer paralelo literal. |
| Superior | Las barras que siguen al pez están rayadas en Hv1, Qv4, **Pv4** y Bv6. En Pv4 también se raya la figura adyacente. | En la lista de bastones rayados, Pv3:31 y Pv4:7 figuran con Bv6:23, Hv1:22,38 y Qv4:17,33. Pv3 no aparece en este panel. El supuesto cambio de Pv3 #32 a Pv4 #7 pierde fuerza. |
| Central derecho | **Pr7** muestra una barra lisa seguida de otra rayada. **Hr7 y Qr7** muestran dos barras rayadas. | La segunda está rayada en los tres testimonios de Horley, pese al centro claro de Pr7 #17 y Qr7 #33 en las copias de Barthel. La diferencia se concentra en la primera. |

El apéndice reúne Hr7:47 con Qr7:32 y Hr7:48 con Pr7:18 y Qr7:33. También incluye Pr6:8 con Hr6:44 y Qr6:10 entre los bastones rayados. La línea 6 no está ilustrada en la figura 7 y no se certifica allí la grafía de Pr6. La doble numeración impide intercambiar los índices sin cotejo.

**Balance.** La diferencia de Pv3 #19 y Qv4 #4 sobrevive al cambio de edición. En otras posiciones la elección del dibujo altera la supuesta distribución de 001 y 011. Horley y Barthel representan las mismas piezas. La coincidencia de los dibujos aporta un control gráfico, no un segundo testimonio lingüístico. El panel central permite estudiar si el rayado se extiende al elemento contiguo, sin atribuirle aún una traducción ni concluir que cambia el significado de la barra.

## Cómo repetir la medición

Se usaron los calcos de Barthel (1958) reproducidos en Commons, en copias de 1000 píxeles de ancho. [Pv](https://commons.wikimedia.org/wiki/File:Barthel_Pv.png) y [Pr](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) miden 262 de alto, [Qv](https://commons.wikimedia.org/wiki/File:Barthel_Qv.png) 309, [Qr](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) 301, [Hv](https://commons.wikimedia.org/wiki/File:Barthel_Hv.png) 314 y [Hr](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png) 316. El JSON registra las dimensiones y la suma SHA-256 de cada copia entregada por el visor. Los originales de Commons tienen otras dimensiones. Reducirlos de nuevo puede variar los tonos.

Se eligió visualmente una columna interior por barra y se guardaron las siete columnas de x−3 a x+3. Cada fila de `rojo` contiene siete pares hexadecimales, de izquierda a derecha, obtenidos con `System.Drawing.Bitmap.GetPixel(x,y).R`. Del centro se toman los píxeles claros, con valor de 192 a 255. Si entre dos claros sucesivos hay algún valor inferior al umbral, se suma una caída. Así se excluyen los extremos oscuros sin claro exterior. La medición cuantifica contraste de tinta. Varias rayas pueden fundirse y bordes o uniones pueden provocar caídas adicionales.

`node cotejo/trazosOnce.js` calcula la tabla y las dos columnas contiguas a 128. `node cotejo/trazosOnce.js --verificar` comprueba los datos guardados y los resultados centrales. Al desplazar el eje un píxel a izquierda y derecha, Qv4 #4 conserva 3 y 4 caídas. Pv3 #32 cae a 0 en ambas columnas porque el eje útil es muy angosto. En Qr7 #33 aparecen 2 a la derecha, junto a la unión. Los umbrales y columnas reutilizan cada dibujo.

Las fotografías consultadas de [Pv](https://commons.wikimedia.org/wiki/File:Rongorongo_P-v_Great_St_Petersburg.jpg), [Pr](https://commons.wikimedia.org/wiki/File:Rongorongo_P-r_Great_St_Petersburg.jpg), [Qv](https://commons.wikimedia.org/wiki/File:Rongorongo_Q-v_Small_St_Petersburg.jpg) y [Hv](https://commons.wikimedia.org/wiki/File:Rongorongo_H-v_Great_Santiago_%28unretouched%29.jpg) a ese ancho no permiten comprobar esas incisiones con seguridad. La orientación fotográfica puede diferir de la del calco. Queda pendiente cotejar la madera en detalle y con iluminación adecuada. Ninguno de estos perfiles identifica una palabra rapanui.
