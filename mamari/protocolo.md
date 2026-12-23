# R047 · Una predicción sobre la línea Ca7 de Mamari

22 de diciembre de 2026, hora de Santiago. Registro anterior al cotejo de la secuencia oral de Ca7 en esta prueba.

## Pregunta

¿Se puede anticipar la estructura interna del recitado de Ca7 a partir de los límites gráficos de la línea, sin repartir sus palabras proporcionalmente? La unidad es la línea completa, desde el primer 040 hasta el último 040 de Ca7 en [Rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Se usará como párrafo de análisis. Algunas series atraviesan el salto de línea.

## Qué se conoce

Se vieron la línea gráfica de Ca7 y las recitaciones de [Ca6](https://kohaumotu.org/rongorongo_org/metoro/ca06.html) y [Ca8](https://kohaumotu.org/rongorongo_org/metoro/ca08.html). Ca6 y Ca8 sugieren la secuencia oral «ahi … rima» seguida por «ika». El proyecto ya utilizó Ca7 en otros análisis. Esta predicción es retrospectiva sobre un texto conocido. No equivale a validación histórica independiente.

R006 comparó listas de noches y ensayó 074f. R022 comparó cantidades en bordes de línea. R028 investigó marcas interiores. Se conservan esos resultados sin repetir los ensayos. La prueba presente compara dos formas de segmentar estribillos internos y una diferencia entre sus intervalos.

## Reglas fijadas antes del cómputo

1. Contar el tramo 670–008–078–711 en la secuencia de componentes, conservando las variantes en la tabla pero ignorándolas para contar. El modelo por componentes admite el último tramo 670y–008–078.711. Predice **tres** estribillos orales en Ca7. El rival exige 008.078.711 en un solo grupo y predice **dos**. No se permite cruzar la línea.
2. Contar como estribillo una unidad oral con las formas exactas *ahi* y *rima*, en ese orden, seguida inmediatamente por una unidad con *ika*. Se admiten otras palabras dentro de ambas unidades. Se usa la división del registro de Metoro, pasando a minúsculas y quitando puntuación. Se decide por el menor error absoluto. Un empate o un recuento distinto de tres y dos deja el contraste sin resolver.
3. Prueba más exigente. En Ca8 un 600 coincide aproximadamente con *manu* tras un estribillo. En Ca7, entre el final gráfico de un tramo y el comienzo del siguiente, 600 solo aparece en el segundo intervalo, unido a 390.041. Predecimos que la palabra exacta *manu* aparecerá entre el segundo *ika* de estribillo y el tercer *ahi*, y estará ausente entre el primer *ika* y el segundo *ahi*. Se excluyen las propias unidades de los estribillos. Se exige acertar los dos intervalos. Si faltan los tres estribillos, la prueba queda sin evaluar.
4. Comprobación de alcance. Buscar fuera de Ca6–Ca8 todas las ocurrencias de los cuatro componentes consecutivos y todos los estribillos orales definidos arriba en las líneas con recitado de A, B, C y E. Comparar por línea, sin desplazar ventanas ni atribuir valor a las ausencias compartidas. Si no hay ejemplos positivos, se informará falta de test externo. Examinar por separado si el tramo gráfico existe en el resto del inventario, sin inventar un recitado para piezas que carecen de él.

Se informarán los fallos con las reglas originales. Una variante más flexible solo podrá aparecer como exploración posterior. El orden de las repeticiones permite emparejarlas por rango si coincide el total. Por sí solo no asigna una palabra a cada componente, ni identifica una noche.
