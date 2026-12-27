# Dos menciones de una palabra no predicen dos signos contiguos

**B91 · 27 de diciembre de 2026** · [Plan B90](planInverso.md) · [Código](desdeVoz.js) · [Todas las posiciones](desdeVoz.json)

En las tres comparaciones adicionales de [B89](vozPares.md) ninguna matriz ofrece dos grupos legibles de la clase propuesta dentro del margen. Hay un caso condicional en Bv12 cuya segunda figura exige decidir entre dos lecturas del impreso. Aun aceptándola, se intercalan dos grupos distintos.

| Línea | Suceso oral | Grupos proyectados de la clase buscada en toda la línea, D1 | D2 |
|---|---|---|---|
| Ab4 | *mauga* en W79 y W80 | 048 en G56, 61, 67 → W68, 74, 82 | G56, 61, 68 → W68, 74, 82 |
| Bv12 | *mauga* en W59 y W60 | 048 en G41 → W57 | G42 → W57 |
| Aa8 | Dos *honu* en W77 | 280 en G66, 69 → W80, 84 | G61, 66 → W76, 82 |

La proyección es proporcional, con margen individual de dos segmentos. Cada palabra requiere un grupo distinto, en orden. Incluir compuestos legibles o las clases alternativas 047 y 290 no recupera otro par. El recitado vuelve a mencionar el referente dentro de expresiones más largas. En Ab4 la segunda mención forma parte de otra expresión con *maro*. En Bv12 cruza la indicación de página 152 del manuscrito. En Aa8 media *e kau te* entre las dos voces *honu*. Ninguna de estas expresiones es la reduplicación inmediata de una raíz.

## Bv12 y el cero que oculta una alternativa

El [final impreso de Bv12](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) registra **048 – 099 – 207 – 046?/048? – 050**. Las dos matrices sitúan un 000 en el penúltimo grupo. La siguiente sensibilidad se añadió después de leer el pasaje. Se retuvo todo lo demás, incluidos la longitud y el margen de la proyección.

| Lectura del grupo dudoso | Resultado para W59 y W60 |
|---|---|
| 046 | No hay un segundo 048 |
| 048 | G41 y G44 en D1 o G42 y G45 en D2 proyectan a W57 y W61 |

El segundo supuesto admite una asignación a distancia, pero los 048 quedarían separados por **099 y 207**. Hay además otra mención de *mauga* en W62, a la misma distancia de W61 que W60. No se puede escoger 048 y situarlo en W60 solo para obtener dos coincidencias. El [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_Bv.png) sitúa la secuencia en el extremo derecho del último renglón desplegado. En la [fotografía del Trocadéro publicada por Chauvet](https://commons.wikimedia.org/wiki/File:Rongorongo_B-v_Aruku-Kurenga.jpg), con el renglón 22 en el borde superior, revisé una vista de 1000 píxeles de ancho girada 180 grados. La parte que se estrecha junto al borde no permitió distinguir con seguridad las dos lecturas. No se adjudica 048 a la fotografía.

## Otra diferencia de edición

En [Aa8, Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=56) imprime **280 – 093f – 050? – 280 – 020f – 280**. D1 termina el tramo tras el segundo 280 antes de pasar al 606.711. D2 registra 000 en el lugar del segundo y conserva 020 y el tercero. El impreso tiene más figuras de esta clase que cada matriz, siempre separadas por otros campos. Así, la falta de alineación en las matrices no es evidencia para descartar *honu* en Aa8. Los datos sí muestran que dos menciones dentro de un segmento no obligan a escribir dos figuras seguidas.

[Recitado de Bv12, antes y después de la indicación manuscrita p. 152](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=191) · [Ab4, sección IV, indicación manuscrita p. 170](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=193) · [Aa8, sección XVI, indicación manuscrita p. 224](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=199). Para verificar los cálculos ejecutar `node baston/desdeVoz.js --verificar`. No se han cambiado los datos de las matrices.