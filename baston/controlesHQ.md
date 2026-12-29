# Los 13 que la posición de la tinta no reconoce

**B397 · 28 de diciembre de 2026** · [Criterio en H, P y Q](trazosHQ.md) · [Programa](controlesHQ.py) · [Perfiles](controlesHQ.json) · [Grafías de la edición impresa](variantes13.md)

¿Sirve el desplazamiento observado en la lista para reconocer 13 en otros pasajes? Se mantuvo la frontera D = 0,125 del cuarto central, sin volver a ajustarla. A un lado quedaron los tres primeros grupos en H, P y Q y al otro los tres segundos. Se compararon **todos los demás grupos simples seguros** con número 13 o 110 de la transcripción con letras. No se asignó el compuesto 10.110 a un segundo ejemplo suelto de Keiti. Las V proceden de la edición impresa. La selección es externa al pasaje y se conocían las etiquetas. Dos ejemplos de una misma tabla no equivalen a dos tradiciones.

| Testigo | Edición impresa | D a 100 | D a 140 | D a 180 | Ventana x0 y0 x1 y1 |
|---|---|---:|---:|---:|---|
| Sa1 #7 | 110 | 0,031 | 0,056 | 0,056 | 180 0 194 33 |
| Sa6 #18 | V110 | 0,045 | 0,045 | 0,023 | 339 172 354 206 |
| Er4 #10 | V13 | 0,038 | 0,038 | 0,000 | 202 110 218 149 |
| Ev6 #35 | V13 | 0,031 | 0,059 | 0,059 | 775 186 793 225 |
| I3 #30 | V13 | 0,083 | 0,125 | 0,083 | 661 88 676 132 |
| I5 #7 | V13 | 0,036 | 0,033 | 0,033 | 135 176 153 220 |
| I5 #115 | V13 | 0,000 | 0,033 | 0,000 | 2462 176 2481 220 |
| I6 #65 | V13 | 0,058 | 0,058 | 0,018 | 1367 220 1383 264 |
| I13 #48 | 13 | 0,023 | 0,045 | 0,023 | 878 528 891 572 |
| Br5 #4 completo | V13 | 0,000 | 0,025 | 0,025 | 50 185 70 224 |
| Br5 #4 separado | mismo V13 | 0,200 | 0,175 | 0,175 | misma ventana con límite interior |

Los dos 110 de S caen por debajo del corte. **Ninguno de los siete 13 con ventana limpia queda por encima.** I3 empata a 140. Incluso el único 13 sin V del control, I13 #48, queda por debajo en los tres umbrales. El criterio falla fuera de la serie aunque se retire toda la familia V13. En Br5 entra el brazo del 303 anterior. Se da por separado el resultado si se ignoran x menores que 59 hasta la fila 201 y menores que 54 en las filas 202–210. Cambia de lado según la separación, por lo que se excluye del balance. La medida detecta dónde cae el punto medio entre los bordes de tinta, que también depende de los salientes.

## Un indicio independiente de la medida

Al seguir los contornos del calco del Bastón, I3 #30, I5 #115 e I13 #48 muestran **dos salientes a la derecha** del cuerpo largo. Barthel marcó los dos primeros V13 y el tercero 13. I5 #7 y I6 #65, también V13, tienen salientes a ambos lados. La cuenta y el lado no agotan la forma de un saliente. Este cotejo visual no presupone identidad de los trazos finos.

| Tras 090.076 | Configuración | Sigue en el CSV | ¿El trío queda entre barras? |
|---|---|---|---|
| I3 #30 | derecha | 73.6 | sí |
| I5 #7 | ambos lados | 291 | no |
| I5 #115 | derecha | 76 | no |
| I6 #65 | ambos lados | 70 | sí |
| I13 #48 | derecha | 755 | no |

En cada tipo de contorno hay al menos un trío entre barras y otro que no está entre barras. El comienzo sigue siendo 090.076 en los cinco. En el mismo renglón I5 aparecen los dos contornos con la misma etiqueta de variante. Por tanto, ni el lado por sí solo ni la V separan las dos situaciones de barra. Las terminaciones cambian en todos los casos. No se puede establecer que el saliente codifique una persona, un título o una categoría gramatical.

## Fuentes y verificación

- [Barthel, I3–I5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81), [I5–I6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82), [I13](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84), [S](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=89). Sa1 queda entre 46 y 2, Sa6 entre 97b y 380.1. Para B y E véanse los pasajes de [B335](variantes13.md).
- Copias de consulta en orden de extracción [Sa](https://commons.wikimedia.org/wiki/File:Barthel_Sa.png) 1000 × 274, [Er](https://commons.wikimedia.org/wiki/File:Barthel_Er.png) 985 × 333, [Ev](https://commons.wikimedia.org/wiki/File:Barthel_Ev.png) 936 × 298, [Br](https://commons.wikimedia.org/wiki/File:Barthel_Br.png) 1000 × 455, [I](https://commons.wikimedia.org/wiki/File:Barthel_I.png) 2835 × 617. Son calcos en resoluciones distintas. No se midió la profundidad de los surcos de la madera.
- `python baston/controlesHQ.py --verificar` usa las filas guardadas. Con Pillow y las copias que coincidan con las cinco huellas, `python baston/controlesHQ.py --calcos Sa.png Er.png Ev.png Br.png I.png --verificar`. Las dos modalidades se verificaron. El recuento visual de salientes queda separado del cálculo de D.
