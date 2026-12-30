# B628 · Barrido gráfico completo y protocolo de observación

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

Se buscarán trazos estrechos en el [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_I.png) sin usar transcripción, separación de grupos ni puntuaciones. [B71](../baston/controlBarrasI.md) ya midió ventanas con centro conocido. Aquí se recorrerá **cada píxel del dibujo** antes de asociar posiciones a las referencias. El calco y el texto de Barthel están relacionados. Esta es una auditoría de la representación gráfica, sin independencia material respecto de la edición.

## Posiciones y criterio fijados antes de extraer los candidatos

El PNG de B71 tiene 2.835 × 617 píxeles. Su origen es la esquina superior izquierda. Los centros de línea inspeccionados en el calco, de I1 a I14, están en y = 23, 68, 113, 157, 201, 245, 289, 333, 377, 421, 466, 509, 553 y 597. Asignar cada elemento a la línea más próxima al centro de su caja. No suprimir inicios, columnas finales, zonas rotas ni interiores.

- Unir píxeles de gris inferior a 128 conectados por lados o esquinas. Conservar componentes de al menos 12 píxeles de alto y como máximo 5 de ancho, con altura de al menos cuatro veces la anchura. Medir cajas inclusivas. Una raya que toca otra figura puede perderse. Un signo angosto puede parecer raya.
- Mantener los mismos criterios a 96 y 160 como controles. Usar la coordenada horizontal central de la caja y tolerancia de tres píxeles para contrastar centros. No ajustar dimensiones después de ver los resultados.
- Comparar las cantidades por renglón con las 96 marcas compartidas y, por separado, con las 98 impresas. Informar exceso y déficit mínimos por línea sin suponer que la misma cantidad identifica las mismas posiciones. I11 controla detecciones en una línea sin marcas internas. Una coincidencia de totales no valida la colocación.
- Comprobar referencias ya publicadas en B26, I3 x = 1113, 1239 e I5 x = 283, 371, y B71, I7 x = 1920, 2337, 2379, I8 x = 1476, 1583, 1822 e I10 x = 2234, 2295, 2355. La de 2295 es 001 en el impreso. Las discrepancias conocidas no constituyen datos nuevos de validación.
- Preparar una segunda vía de control para dos personas. Dividir cada línea completa en ventanas fijas de 45 columnas consecutivas, sin saltar blancos. Barajar las 882 ventanas por observador con semillas 628 y 629. Mostrar primero solo la ventana, sin identificadores de la edición, ordinales de glifo, resultados automáticos ni anotaciones ajenas. Pedir que se marquen los ejes de posibles rayas y la incertidumbre. No presentar las opiniones de un algoritmo como dos observaciones humanas. La inspección del original o de fotografías requiere su propia procedencia.
