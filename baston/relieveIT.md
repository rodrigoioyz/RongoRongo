# Del detalle fotografiado al tramo de 298 en el modelo del Bastón

**B26 · 26 de diciembre de 2026** · [Índice](README.md) · [Cuatro fotografías y calcos](fotosIT.md) · [Programa](relieveIT.js) · [Malla descargable](https://zenodo.org/records/10291413/files/99b909306182444d82ebcbd9f04ec8af.glb?download=1)

**Resultado.** La fotografía en color de I3 y el detalle horizontal en blanco y negro se solapan. Ambos terminan antes de 430.076. El detalle oblicuo cae mucho después del tramo de I5. Al seguir la misma línea de I3 en la geometría de la pieza 5499 se localiza con buena confianza el sector de 298, incluido su vecino 076. La geometría tiene resolución insuficiente para decidir el contacto entre ellos. La malla aporta una observación de la superficie distinta del dibujo. Las dos visualizaciones de esa malla representan una sola medición.

## Dónde terminan las fotografías

Las coordenadas son aproximadas en píxeles desde la esquina superior izquierda, con x hacia la derecha. Se usa [Barthel_I.png](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) de 2835 × 617 como mapa, sin equiparar distancia en el dibujo con distancia en la madera. Las franjas I3 e I5 se leen de izquierda a derecha en ese mapa.

| Foto de B25 | Cómo se cotejó | Anclas en el mapa | Qué excluye |
|---|---|---|---|
| [Color](https://upload.wikimedia.org/wikipedia/commons/5/5c/Rongorongo_I_Santiago_Staff_%28color%29.jpg) | Girar 180°. I3 queda abajo. | Dos pares de ángulos apilados, forma curva con dientes y barra de x ≈ 1113, seguida de dos formas altas. | El sector buscado de I3 empieza cerca de x = 1600. |
| [Horizontal](https://upload.wikimedia.org/wikipedia/commons/4/4b/Rongorongo_I_Santiago_Staff_section.jpg) | Girar 180°. I3 queda junto al borde inferior. | Misma serie, con barras de x ≈ 1113 y 1239. Llega hasta la segunda forma curva dentada, cerca de x = 1390. | Amplía la vista en color, pero se corta antes de 430.076. |
| [Oblicua](https://upload.wikimedia.org/wikipedia/commons/3/34/Rongorongo_I_Santiago_Staff_%28section%29.jpg) | Nivelar unos 24° en sentido horario para I4 y dar media vuelta para I5. | En I4 se ven tres figuras altas consecutivas y dos grupos de brazos extendidos. En I5, dos tallos dentados, una figura con apéndice lateral, una figura curva y tres rombos antes de la barra de x ≈ 1086. | Los dos límites de la terna de I5 están en x ≈ 283 y 371. |

Como contraste véanse [la tira con 298](https://garshin.ru/linguistics/scripts/rongo/corpus/_images/i-santiago-staff/i0306.gif) y [la tira con 381](https://garshin.ru/linguistics/scripts/rongo/corpus/_images/i-santiago-staff/i0502.gif). En I3 el 298 está cerca de x = 1680 en el mapa. En I5 la barra a la derecha de 381 es visible en la tira. La página 71 del [impreso de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) permite controlar la secuencia.

## Localización sobre la superficie

Primero se identificó en el relieve la serie de la fotografía horizontal. Este control permite elegir el sentido del eje horizontal sin usar la forma que se intenta localizar. En la imagen siguiente se distinguen la figura curva dentada, la barra que la sigue, dos formas altas, una forma rayada y la barra siguiente. Las dos barras caen aproximadamente en x = 355 y 595 de esta imagen.

![Sector de control de I3](relieve/I3-control.png)

Luego se siguió I3 por la misma franja. En la serie larga, de izquierda a derecha, se reconocen la figura de ramas asimétricas con prolongación, el elemento estrecho atravesado por rayas, dos contornos contiguos, la figura siguiente de brazos extendidos y el último grupo. El extremo derecho tiene una forma bifurcada, seguida de dos pequeñas figuras apiladas. Este orden, junto con la continuidad del renglón, sustenta la identificación.

![Serie larga del sector, con 298, 076 y la figura bifurcada a la derecha](relieve/I3-serie.png)

**Detalle de la terminación.** A la izquierda queda parte del signo que Barthel clasificó como D530. En el centro, el candidato a 298 tiene dos salientes en la parte superior y ramas descendentes. A su derecha se distingue un trazo curvo antes del signo bifurcado V071. Las posiciones horizontales aproximadas en las dos imágenes de 672 píxeles son 290 para 298, 430 para 076 y 550 para V071.

| Radio de 4 muestras | Radio de 8 muestras |
|---|---|
| ![Relieve local con radio 4](relieve/I3-final-r4.png) | ![Relieve local con radio 8](relieve/I3-final-r8.png) |

En ambos radios también se interrumpen trazos en el interior de figuras reconocibles. Una discontinuidad a la derecha de 298 podría resultar de la resolución de la malla. No se reconstruyeron líneas ni se convirtió un hueco en prueba de separación. Se conserva la segmentación del impreso como hipótesis editorial.

**I5.** Se incluye la [zona explorada](relieve/I5-sector.png) hacia el extremo grueso para dejar constancia de sus límites. El relieve se pierde por paños y no se logró alinear con seguridad ambas barras, 185 y 090.076. No se ha identificado 381 en la malla.

## Procedimiento y datos

1. Con Node.js 18 o posterior ejecutar `node baston/relieveIT.js archivo.glb salida_nueva`. Se comprueba la huella de B04. La proyección tiene 4900 × 800 muestras. La orientación horizontal del desarrollo UV original está invertida respecto de la fotografía orientada para leer I3. Se invierte ese eje en los PNG, no en los PGM.
2. Para cada muestra se interpolan posición y normal del triángulo. Se calcula la diferencia entre el centro y la media de puntos opuestos, proyectada sobre la normal del centro. Se usan ocho diámetros por radio, se descartan saltos bruscos y se exigen al menos seis pares válidos. Gris medio puede significar fondo o valor neutro. Los tonos dependen de la escala de visualización y no miden directamente la profundidad de talla.
3. Se exportan las siguientes ventanas de la proyección. El zoom bilineal es solo de presentación. Un píxel del PGM equivale a una muestra de la proyección, no a un vértice medido. La geometría subyacente es más gruesa.

| Ventana antes de invertir x | x inicial | y inicial | Ancho | Alto | Zoom |
|---|---:|---:|---:|---:|---:|
| Control I3 | 2110 | 684 | 870 | 86 | 1 |
| Serie I3 | 1400 | 678 | 620 | 76 | 2 |
| Detalle I3 | 1408 | 678 | 168 | 68 | 4 |
| Búsqueda I5 | 3900 | 560 | 820 | 104 | 1 |

**Créditos y licencia de los cinco PNG.** Adaptación de *Baston Rongo Rongo*, [Museo Nacional de Historia Natural de Chile, MNHNcl](https://sketchfab.com/3d-models/baston-rongo-rongo-99b909306182444d82ebcbd9f04ec8af), inventario 5499, [copia de Zenodo](https://doi.org/10.5281/zenodo.10291413), 2021. Cambios realizados en este proyecto en 2026, proyección plana, contraste de relieve, inversión horizontal y recortes. Se distribuyen bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), conforme a `asset.extras.license` del GLB. Se corrigió la versión de la licencia que figuraba en el comentario del programa de B04.
