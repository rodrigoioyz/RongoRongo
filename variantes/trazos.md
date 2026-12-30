# B639 · Qué puede comprobarse en 5.355 pares de dibujos

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

En los [seis XML de Spaelti](https://github.com/phspaelti/RR-corpus/tree/a347e3d04925395affdec928e26c22b64a26d1bf), cada lugar tiene un rótulo común. Las vistas b y f corresponden a los trazados de Barthel y Fischer según la [documentación del autor](https://github.com/phspaelti/RR-corpus/commit/1f5d894d3ce2b291229f7fce8e0fce43572e4ed8). Son dibujos digitalizados y agrupados posteriormente. No se pueden sumar como dos piezas ni como dos asignaciones independientes de letras.

| Objeto | Lugares | Dos dibujos | Aptos con código legible | Aptos aislados |
|---|---:|---:|---:|---:|
| A | 1.846 | 1.836 | 1.801 | 923 |
| B | 1.302 | 1.299 | 1.261 | 620 |
| C | 1.025 | 1.008 | 949 | 530 |
| D | 316 | 282 | 215 | 110 |
| E | 895 | 888 | 826 | 402 |
| F | 76 | 42 | 24 | 16 |
| Total | 5.460 | 5.355 | 5.076 | 2.601 |

Los 5.076 pares aptos tienen 820 códigos literales distintos. La población difiere de B635. Aquí la unidad es el componente etiquetado del XML, se incluye F y se exige que existan los dos dibujos. El [programa](trazos.cjs) verifica las seis huellas y lee las 10.793 rutas vectoriales sin ejecutarlas. No hay cadenas de contorno idénticas. Esto no prueba independencia.

## Control de identidad de la ocurrencia

En cada combinación de pieza y forma literal con al menos dos ejemplos se pregunta si un dibujo de Barthel se parece más al dibujo de Fischer de **ese mismo lugar** que a otro de la misma forma y pieza. Se compara la geometría sin escala ni posición, conservando la orientación. El promedio con medio punto por empate es 0,7008 en 628 combinaciones que reúnen 4.348 lugares. Entre signos aislados baja a 0,6427 en 383 combinaciones y 2.020 lugares. El parecido individual no se agota en la etiqueta. Una parte podría deberse a la manera de segmentar las figuras.

## Dos límites materiales concretos

- En [C.xml](https://github.com/phspaelti/RR-corpus/blob/a347e3d04925395affdec928e26c22b64a26d1bf/C.xml), Ca04-032, Ca09-018, Cb05-016 y Cb11-017 son 003 con imagen f solamente. Coinciden con los cuatro casos de incisiones finas descritos por [Horley, 2009, figura 3](https://pdfs.semanticscholar.org/f58f/df838e79ba9893e663737a340640c53c66f3.pdf#page=7). Exigir dos dibujos elimina precisamente esos detalles. Las distancias entre trazos tampoco reproducen necesariamente las del soporte.
- En D, los dos dibujos de Db06-002 y Db06-006 están bajo 006. El [estudio tridimensional de Lastilla y colaboradores, §4.2.8](https://iris.uniroma1.it/retrieve/e383532e-0cfa-15e8-e053-a505fe0a3de9/Lastilla_Modelling-the-Rongorongo_2021.pdf#page=16) propone 055 a partir del contorno. La coincidencia editorial no zanja la lectura material.

[Resultados por objeto](trazos.json) · [Protocolo de contornos](planImagen.md) · [Notas de Spaelti sobre las escalas](https://kohaumotu.org/blog/glyph-indexes/)
