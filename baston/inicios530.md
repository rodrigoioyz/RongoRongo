# El orden de los inicios sin seleccionar 530

**B07 · 25 de diciembre de 2026** · [Programa](inicios530.js) · [Pares, ubicaciones y controles](inicios530.json) · [Punto de partida](retornos530.md)

**Resultado exploratorio.** Al retirar el requisito de tener dos 530 y la distancia de tres posiciones, se recupera la pareja de I3 y T8. Aparece otra inversión de inicios en el Bastón y la Pequeña de Santiago. En este segundo caso el cambio de orden no va acompañado de 530. También cambia la orientación de uno de los signos.

## Procedimiento

Se recorrieron todas las líneas disponibles de cada matriz. Se tomó como inicio posible cualquier grupo de dos o más componentes legibles terminado en 076. Se emparejaron los inicios consecutivos sin fijar la distancia ni buscar un signo intermedio concreto. Se cortó ante fin de línea, 000, 999 y, en la versión estricta, 076 aislado. No se considera que estos cortes demuestren un final de enunciado. La versión más amplia permite pasar por un 076 aislado. Se compararon los códigos completos de cada grupo en la matriz, sin borrar los otros componentes.

Para buscar un orden inverso se exigen dos inicios diferentes y dos objetos diferentes. No se invierte físicamente la dirección de lectura de ningún renglón. El análisis se diseñó después de observar I3 y T8, que ya están en los datos. No es una réplica independiente.

| Matriz y regla | Parejas de inicios en todo el corpus, incluidas repeticiones | En I | En T | Tipos distintos que se dan en ambos órdenes entre piezas |
|---|---:|---:|---:|---:|
| D1 estricta | 287 | 263 | sin T | 1 |
| D2 estricta | 264 | 229 | 8 | 2 |
| D1 permite 076 | 305 | 281 | sin T | 2 |
| D2 permite 076 | 291 | 255 | 9 | 3 |

## Los dos casos estrictos de D2

| Pieza y posición de los inicios | Primer inicio | Grupos intermedios | Segundo inicio |
|---|---|---|---|
| I3 · Ia9 g73 y g77 | 023.076 | 022, 530, 451 | 430.076 |
| T8 · Tb4 g3 y g6 | 430.076 | 530, 020 | 023.076 |
| I8 · Ia4 g55 y g58 | 430.076 | 168, 090 | 470.076 |
| Gv4 · Gb4 g1 y g5 | 470.076 | 070, 500.069, 091 | 430.076 |

El segundo 530 de I3 y T8 está después del segundo inicio. La comparación no necesita mirarlo. La pareja de I8 y Gv4 también aparece en D1, en Ia08 g57 y g60 y Gv4 g1 y g5.

**Cotejo del impreso.** En las [páginas 59, 71, 72 y 80 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf), el 430.076 se mantiene en las cuatro filas. El otro inicio cambia en ambas parejas. Para la primera, T8 lleva V023.076 frente a 023.076 en I3. Para la segunda, Gv4 lleva **470y.076** frente a 470.076 en I8. La [convención de la p. 41](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) usa la letra y para la mirada opuesta a la posición normal. La letra V solo identifica una variante, sin especificar que se trate de orientación. No se han demostrado dos casos de un mismo cambio de mirada.

## Cuántas oportunidades había de encontrar el contraste

Con la regla estricta, de las ocho parejas de T solo **una** tiene dos inicios diferentes que también existan por separado en el Bastón. Es precisamente la que se investigaba. La pareja 023.076 seguida de 023.076 no puede distinguir los órdenes y la segunda de esas formas además depende de la segmentación de D2. El impreso de T8 separa 023 y 070 tras 079. No se interpreta la selección de una entre ocho como probabilidad de azar.

| Fuera de I, todos los candidatos estrictos de D2 con ambos inicios en I | Mismo orden en I | Orden inverso en I |
|---|---:|---:|
| Tb4 · 430.076 y 023.076 | 0 | 1 |
| Gb4 · 470.076 y 430.076 | 0 | 1 |
| Gb6 · 280.076 y 730.076 | 0 | 0 |
| Gb7 · 700.076 y 430.076 | 3 | 0 |
| Pa6 · 326.076 y 366.076 | 0 | 0 |

El 430.076 interviene ya en tres de las cinco oportunidades. Si se permite 076 aislado, Gb7 tiene además un caso inverso en Ia2 g86–90, que contiene 005, 076 y 090 entre los inicios. Con esa decisión, una misma pareja admite ambos órdenes. El resultado no demuestra una regla de inversión ni un significado de 430.076.

Para comprobar los datos, ejecutar `node baston/inicios530.js --verificar`. La lista `orientaciones` conserva todas las oportunidades y sus ubicaciones, y `ubicaciones` enumera los lugares de los tipos que aparecen en ambos órdenes entre piezas. No se suman D1 y D2.
