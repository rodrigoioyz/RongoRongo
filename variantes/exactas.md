# B646 · Verificación exacta de los cuatro contrastes entre dos objetos

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

Se conservaron las pruebas previstas de B636 y los 35 ajustes de B640. Un segundo cálculo reprodujo las 364 AUC por dirección y pareja de objetos y los recuentos de permutación. Para comprobar la sensibilidad a las 4.999 permutaciones se contó además el espacio de asignaciones completo de los cuatro resultados destacados que proceden de dos objetos. La selección de esos cuatro para este control es posterior.

| Forma | Objetos | Asignaciones iguales o mejores | Total posible | Cola exacta sin ajustar |
|---|---|---:|---:|---:|
| 063y | D, E | 2 | 6.525 | 0,000307 |
| 306s | A, B | 1 | 36.400 | 0,000027 |
| 380y | B, E | 164.300.638 | 264.301.145.400 | 0,000622 |
| 700x | A, C | 2 | 6.800 | 0,000294 |

Las cuatro colas quedan por debajo de 0,05/35. Se comparan con ese umbral conservador a modo de comprobación. Las dos formas restantes, 001t y 022f, conservan el cálculo de permutaciones de B640. No se ha estimado un nuevo ajuste seleccionando solo los resultados favorables.

El programa cambia conjuntamente la clase de ambas vistas, conserva el número de formas en cada objeto y considera las cuatro direcciones. Para 380y se cuentan bloques de asignaciones usando límites inferior y superior de las comparaciones por rangos. No se evalúan una a una las 264 mil millones de posibilidades. En los tres problemas más pequeños se verifica también la igualdad con el recuento directo. Los resultados dependen del supuesto de que es lícito intercambiar etiquetas dentro de cada pieza y base. No eliminan la dependencia entre copias o entre signos vecinos.

[Cálculo](exactas.cjs) · [Numeradores y denominadores](exactas.json) · [Análisis principal](imagen.md)
