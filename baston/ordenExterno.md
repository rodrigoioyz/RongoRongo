# ¿Se puede ordenar el pasaje sin ver 430 ni 048?

**B41 · 27 de diciembre de 2026** · [Criterio](continuacion.md) · [B33](lados070.md) · [B37](relevo430.md) · [Programa](ordenExterno.js) · [Resultados](ordenExterno.json)

**La distribución del Bastón favorece 070 a la derecha en los dos ejemplos, aun sin ver qué figura lleva 076. Esta preferencia funciona mejor en Honolulu que en la Pequeña de Santiago.** El método recibe los dos vecinos desordenados. No genera 070, no elige entre 430 y 048 y no supone que 076 tenga el mismo significado en tres piezas.

## Regla y datos de partida

En I se tomaron los centros X.076 de dos componentes legibles con dos vecinos completos legibles y libres de 076. Se eliminaron los centros con X igual a 430, 048 o 076. Se obtuvieron 236 ventanas en D1 y 218 en D2. Para cada vecino se calcula (apariciones a la derecha + 1) / (apariciones a la izquierda + 1). La regla coloca a la derecha el vecino de mayor cociente. Un grupo desconocido obtiene 1. Dos puntuaciones iguales dan empate.

| Vecino | Antes / después en I, D1 | Cociente D1 | Antes / después en I, D2 | Cociente D2 |
|---|---:|---:|---:|---:|
| 006.074 | 0 / 1 | 2 | 0 / 1 | 2 |
| 070 | 1 / 10 | 5,5 | 1 / 8 | 4,5 |

Así se obtiene el orden de [Gv3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=68) y [T2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90). Es el **mismo par de vecinos** en dos piezas, ya conocido. En I solo se observó una ventana elegible con 006.074 y ese ejemplo lo sitúa también a la derecha. El contraste depende de la preferencia más intensa de 070. No se ha aprendido que 006.074 deba preceder al centro.

## Comprobación en el resto de las piezas

Se excluyó I de la evaluación y se retiraron Gv3 y T2 completas en las matrices disponibles. Las columnas dan aciertos / inversiones / empates de orden. Las oportunidades pueden solaparse.

| Selección | D1 | D2 |
|---|---:|---:|
| G, Pequeña de Santiago | 4 / 7 / 6 | 4 / 6 / 5 |
| T, Honolulu B.3629 | Sin T | 9 / 2 / 1 |
| Demás piezas | 8 / 3 / 4 | 8 / 3 / 5 |
| Total | 12 / 10 / 10 | 21 / 11 / 11 |
| Total con ambos vecinos vistos en I | 2 / 6 / 2 | 8 / 6 / 2 |
| Total con un caso por par ordenado de vecinos | 11 / 9 / 10 | 20 / 10 / 11 |
| Control con centros simples | 1404 / 1446 / 1934 | 1455 / 1503 / 2085 |

Sin T, la suma D2 es 12 / 9 / 10. Los éxitos adicionales de D2 se concentran en la pieza ausente de D1. Los controles simples corresponden a muchas más clases de entornos. Si también se exige que X simple y X.076 se documenten con esos criterios en la misma línea, el control se reduce a 2 / 4 / 4 y 1 / 4 / 3.

## Qué sostiene la diferencia entre T y G

En un cotejo posterior se aplican las exclusiones de [B20](oportunidadesT.md) a las ventanas de T. Se quitan dos casos de T4 por segmentación y uno de T6 por daño. La prueba actual también admite el trío 090 – 090.076 – 010.002 de T5, que se conserva en el impreso. Con estas nueve ventanas quedan **7 / 1 / 1**. En las cinco sin calificadores quedan **4 / 1 / 0**. El fallo es 700 – 022.076 – 126 de T6. Al quitar de las nueve los tres casos seguidos de 530, quedan 4 / 1 / 1.

En [Gv6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=69), tres fallos comparten el vecino derecho 200. En el Bastón de D2 se observa cinco veces antes y una después de centros elegibles. Al quitar toda Gv6, G queda en **4 / 4 / 4** y **4 / 3 / 3**. No son datos suficientes para atribuirle otra gramática a G. Sí muestran por qué conviene distinguir las series antes de interpretar la aparente sustitución.

**Alcance.** 070 favorece una orientación que tolera portadores distintos. El paralelismo de B37 alrededor de 017 es otra pista de que se pueden intercambiar funciones de posición. Ninguno de los dos resultados permite convertir 430 en 048 en una línea inédita.

Ejecutar `node baston/ordenExterno.js --verificar`. Los conteos de `vecinosI` están en orden izquierda, derecha. En `marcadas`, s vale 1 para acierto, −1 para inversión y 0 para empate. Los índices se refieren al centro, una posición después del inicio de B20.
