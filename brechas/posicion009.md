# B764 · ¿Predice el pez qué punta se invierte en el Bastón?

31 de diciembre de 2026 · [Programa](posicion009.cjs) · [Los cinco 009](posicion009.tsv) · [Los 006](posicion006.tsv) · [Controles](otrasPosiciones009.tsv) · [Todos los remates](otrosFinales009.tsv) · [Diez asignaciones](permutaciones009.tsv)

**El campo anterior termina en 076 en los cinco casos de X.009 del Bastón, sean rectos o invertidos.** Solo tres tienen un 700 contiguo. En I 11, el pez de la izquierda se repite con las dos orientaciones. En I 13, el pez está en el otro extremo del grupo central, en un segundo campo terminado en 076. El orden es el de la transcripción.

| Campo | Izquierda | Centro | Derecha | Dónde figura 700 |
|---|---|---|---|---|
| I 10:123 | 049f.076 | 509f.009 | 600f | Ausente |
| I 11:10 | 700.076 | 066.009x | 029 | Izquierda |
| I 11:34 | 021:700.076 | 001.009 | 381 | Izquierda |
| I 12:77 | 076 | 600V.009 | Barra | Ausente en el tramo |
| I 13:2 | 606.076 | 406s.009x | 064.700.071.076 | Derecha |

## Comparar con las otras terminaciones

Se parte del subconjunto final de [B758](apendiceH11.md) y se pregunta por la posición del grupo entero. En T los cinco finales 009 de compuestos de I tienen dos componentes. Entre los 440 campos de dos componentes con izquierda legible, solo 77 siguen a un campo que acaba en 076. Esta comparación es demasiado amplia, pues muchos centros ya llevan su propio 076. Excluyéndolos quedan 117 campos. En ellos se observan los siguientes resultados.

| Remate del centro | Tras un campo que termina en 076 | Total |
|---|---:|---:|
| 009, incluidas las dos inversiones | 5 | 5 |
| 006 | 1 | 7 |
| 079 | 8 | 9 |
| 010 | 14 | 20 |
| Todos salvo 009 | 46 | 112 |
| Todos salvo 009, solo en I 10 a I 13 | 13 | 32 |

Entre las ocho terminaciones con al menos cinco ejemplos, solo 009 sigue en todos sus casos a un campo acabado en 076. En 006 la excepción es la duplicación 006.006 de I 9:55. Ninguno de los otros seis incluye una de las cinco bases de X.009, por lo que no se puede atribuir exclusivamente al remate la diferencia de posición. La muestra se eligió durante una investigación exploratoria. El patrón localiza la construcción en T, sin establecer una regla gramatical. No convierte los dos últimos lugares de la [serie de A, H, P y Q](cierre009.md) en la misma construcción que los del Bastón.

## Qué parte del «dos de dos» aporta información

Se conservan los cinco grupos tal como están y se prueban todas las formas de colocar dos etiquetas de inversión. El ejercicio mide cuánto discrimina el contacto con el pez **entre estos casos ya conocidos**. No supone que un escriba escogiera al azar.

| Restricción | Asignaciones posibles | Ambas con vecino 700 |
|---|---:|---:|
| Cualquier par de los cinco | 10 | 3 |
| Solo campos con vecinos legibles a ambos lados | 6 | 3 |
| Conservar I 13:2 como ejemplo inicial de H11 | 4 | 2 |
| Mantener una inversión en I 11 y otra en I 13 | 2 | 2 |
| Mantener las dos bases observadas | 1 | 1 |

La cuarta fila da la explicación más simple del límite de la evidencia. Si se sabe que hay una punta invertida en cada una de esas dos líneas, **el contacto de ambas con 700 ya es inevitable**. Incluso se conservan los lados opuestos si se mueve la inversión de I 11:10 a I 11:34. El pez por sí solo no permite escoger entre esos lugares. Tampoco sabemos qué motivó la selección de las líneas. El cuadro no estima la probabilidad de que una lectura sea verdadera.

A la inversa, [los cuatro centros dobles tras un campo con 700 y final 076](despuesPez009.tsv) son 066.009x, 001.009, 076.053h y 071.010. El final en 009 tampoco es obligatorio tras el pez. La combinación de controles favorece separar la posición en la secuencia, la identidad del cuerpo y la orientación del apéndice. No demuestra una oposición entre matar y morir.

Desde la raíz ejecutar `node brechas/posicion009.cjs cotejo --verificar` con [los archivos T](censoH11.md). Los sufijos se conservan y el campo se toma completo, sin cruzar barra ni extremo de línea. En el detalle, «-» marca vecino no disponible y un contacto cero indica que no se observa 700. El filtro de la segunda fila de asignaciones excluye I 12:77. Los recuentos se basan en la segmentación de [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv).
