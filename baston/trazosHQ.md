# El trazo central de los seis grupos en P, Q y H

**B395–B396 · 28 de diciembre de 2026** · [Medición](trazosHQ.py) · [Perfiles de tinta](trazosHQ.json) · [Cotejo anterior de los entornos](tramosFinales.md)

En el calco de H, el centro de **Hr5 #56, etiquetado 110y, está desplazado hacia la derecha**, igual que el de los 13 de Pr5 #44 y Qr5 #47. El primer centro de H, rotulado 141h:59x, tiene el trazo medio más centrado, como el 110 de P y el 110a de Q. La semejanza pone en duda que los códigos permitan distinguir aquí dos valores de lectura. Se mide una sola propiedad del dibujo y se conservan las etiquetas originales.

## B395 · Qué se compara

Se identificaron dos lugares de [P y Q](https://richardsproat.com/ror/matches/Pr05_Qr05.html) y [H y Q](https://richardsproat.com/ror/matches/Qr05_Hr05.html) en la [serie paralela](https://kohaumotu.org/Rongorongo/Paralleltexts/PHQ05.html). El primero pertenece a la entrada inmediata posterior a la de 554. El segundo precede a la entrada que termina en 200. P tiene una entrada adicional, la de 27, entre las dos elegidas. La elección se hizo conociendo la transcripción. Se usaron los grupos de [la edición con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), con numeración desde uno.

Las [convenciones de transcripción](https://www.kohaumotu.org/rongorongo_org/corpus/affixes.html) distinguen índices `a`–`d` para signos bajo un mismo número, `y` para una imagen especular, `x` para una figura invertida y el prefijo `V` para una variante. El [inventario digital](https://kohaumotu.org/Rongorongo/Glyph_Library/glyph_variants_list.html) incluye 110, 110!, 110a y 110y. De la y no se sigue que 110y refleje específicamente a 110a ni a 13. El [cotejo digital de H](https://www.kohaumotu.org/Rongorongo/H/comp_Hr.html) y el calco no son dos lecturas independientes.

[Horley, 2013, p. 54, figura 12](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...) contempla que 110 y 13 puedan ser compuestos. No determina allí los valores de sus partes. En la fuente con letras, Hr5 #52 ya es un grupo de varios componentes. Medimos su conjunto y no se presupone que equivalga a un solo signo.

## Medición de la posición del trazo

Se usaron copias de consulta de los calcos de Barthel en Commons, [Pr](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) de 1000 × 262, [Qr](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) de 1000 × 301 y [Hr](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png) de 1000 × 316 píxeles. Las ventanas de la tabla usan el origen superior izquierdo desde cero, con x0 e y0 incluidos y x1 e y1 **excluidos**.

Se selecciona la tinta con canal rojo menor que 100, 140 o 180, en escala 0–255. Para cada umbral se obtiene la caja de tinta de anchura W y altura H. Las coordenadas siguientes son relativas a la caja. Se toma el cuarto vertical central, las filas que satisfacen `3/8 ≤ (y + 0,5) / H < 5/8`. En cada fila con tinta se registran la primera y última columna ocupadas, a y b. La mediana de `(a + b + 1) / (2W)` da la posición horizontal C. Un C de 0,5 cae en el eje y valores mayores señalan la derecha. La distancia al eje `D = |C − 0,5|` no cambia al reflejar horizontalmente una imagen. Se mide el punto medio de los extremos de tinta y no se cuentan incisiones.

| Línea y grupo | Código | x0, y0, x1, y1 | Filas útiles a 140 | C a 140 | D a 100 | D a 140 | D a 180 |
|---|---|---|---:|---:|---:|---:|---:|
| Pr5 #36 | 110 | 437, 95, 446, 118 | 4 | 0,583 | 0,000 | 0,083 | 0,083 |
| Qr5 #43 | 110a | 734, 137, 747, 168 | 6 | 0,575 | 0,100 | 0,075 | 0,050 |
| Hr5 #52 | 141h:59x | 781, 106, 791, 133 | 5 | 0,571 | 0,083 | 0,071 | 0,0625 |
| Pr5 #44 | 13 | 515, 95, 526, 118 | 2 | 0,833 | 0,333 | 0,333 | 0,143 |
| Qr5 #47 | 13 | 789, 137, 805, 168 | 6 | 0,808 | 0,308 | 0,308 | 0,269 |
| Hr5 #56 | 110y | 824, 106, 835, 133 | 5 | 0,722 | 0,188 | 0,222 | 0,250 |

En cada pieza D es mayor en el segundo lugar que en el primero para los tres umbrales. En estos ejemplos una frontera de 0,125 separa los dos lugares al tomar el cuarto central. **La frontera se escogió después de ver los seis dibujos y sus medidas.** No se ha calibrado para clasificar otros signos.

## B396 · Cuánto depende de la ventana

- En Hr5 #56 a 100 queda una sola fila con tinta en el cuarto central. Con el quinto central no queda ninguna. En Pr5 #44 a 140 se miden apenas dos filas.
- Con el tercio central y umbral 180, Pr5 #44 da D de 0,071 frente a 0,083 en Pr5 #36. En este caso se invierte el orden de P.
- Con la mitad central y umbral 100, Hr5 #56 baja a 0,0625 frente a 0,083 de Hr5 #52. El resultado de H cambia también.
- En Q se conserva la diferencia de posición en las cuatro anchuras y los tres umbrales ensayados. Las ventanas y los umbrales reutilizan los mismos dibujos.

Los centros ocupan entre 6 y 13 columnas de tinta. La resolución, el estilo del calco y la agrupación de los componentes limitan la comparación. El resultado permite plantear una discrepancia de clasificación en H. No autoriza a cambiar 110y por 13, a identificar una palabra ni a decidir si son equivalentes. La comprobación material exige una segunda fuente gráfica de la zona y contrastar los mismos rasgos antes de conocer el siguiente signo.

## Reproducción

`python baston/trazosHQ.py --verificar` comprueba los seis perfiles y los controles con la biblioteca estándar. Sin opciones imprime las medidas. El archivo JSON conserva por caso y umbral la caja de tinta y los extremos de las filas de la mitad central, suficientes para las cuatro anchuras. Las filas sin tinta se omiten. La columna `ancho` del programa muestra la mediana de la proporción horizontal ocupada entre los extremos del cuarto central.

`python baston/trazosHQ.py --calcos plateHr.png platePr.png plateQr.png --verificar` repite la extracción con Pillow en las copias exactas arriba descritas, en orden H, P y Q. El programa valida dimensiones y SHA-256. Las copias de resolución original de Commons tienen otro tamaño. Volver a reducirlas puede cambiar los bordes grises.

Para una ventana de control elegida fuera de la muestra, `python baston/trazosHQ.py --medir archivo.png x0 y0 x1 y1`. No se comparan esas medidas con el JSON de la serie. El programa no modifica las imágenes.
