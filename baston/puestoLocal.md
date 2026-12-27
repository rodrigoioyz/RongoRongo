# Tres puestos en cada bloque, no solo en el total

**B111 · 27 de diciembre de 2026** · [Criterio](planPuestoLocal.md) · [Código](puestoLocal.js) · [Casos](puestoLocal.json)

La condición local corrige una posible sobreinterpretación de [B110](longitudFormula.md). De 22 intervalos con más de un 076, en seis el comienzo o alguna aparición de 076 no cumple el criterio de compuesto terminal único. En I6 #40–50 incluso hay tres campos antes del primer 076. Quedan 16 intervalos con 47 bloques para la prueba local. Los once intervalos con una sola aparición se mantienen aparte.

| Medida | Sin reducción | Al contar cada racha una vez |
|---|---:|---:|
| Bloques con tres grupos | 34/47 | 37/47 |
| Intervalos con tres grupos en **todos** sus bloques | 8/16 | 10/16 |

En I8 #23–35 las longitudes **4, 3, 4** pasan a **3, 3, 3**. En I6 #104–117, **3, 3, 6** pasan a **3, 3, 3**. Ambos extremos de cada intervalo están fijados por barras. Los cortes dentro del intervalo dependen de X.076.

| Grupo inicial | Y | Resto del bloque | ¿Toda la extensión empieza y termina en Z? |
|---|---|---|---|
| 029y.076 | 022f | 280 – 280 | Sí |
| 326.076 | 532.070 | 631 | Z simple |
| 499.076 | 532a | 631 – 631 | Sí |
| 067.076 | 149 | 090 – 090 – 090 – 090 | Sí |

La misma figura 631 aparece una vez y luego dos en I8. Cambian X e Y, aunque ambas Y empiezan por la familia numérica 532. Es una alternancia cercana, sin un contexto idéntico que permita inferir el significado. Las apariciones de 048–048 carecen aquí de un intervalo completo admisible. Su evidencia propia se documentó en [B85](limitesPares.md) y [B87](puestoZ.md).

### Qué falla

En las otras tres rachas, 001–001 tiene un 074f posterior en I7, 755–755 empieza en el cuarto puesto en I5 y 129–129 ocupa los puestos cuarto y quinto de siete en I4. No hay rachas nacidas en el segundo puesto en esta selección. De seis rachas solo tres forman por sí mismas el final extendido desde el tercer puesto.

Las seis excepciones completas después de la reducción son I7 #38–47, I7 #83–92, I5 #2–11, I5 #79–97, I4 #18–35 e I3 #39–51. La más clara es I4, donde los tamaños **4, 2, 2, 1, 7** pasan a **4, 2, 2, 1, 6**. El total suma 15 para cinco inicios, pero ni un solo bloque tiene tres campos. El buen ajuste global de I4 en B110 fue una compensación aritmética.

La flexibilidad de un puesto final es una generalización local. No permite convertir todas las copias en resultados, gemelos ni verbos. Los cálculos usan el mismo material de B109–B110 y no añaden testimonios. Verificar B109 antes de ejecutar `node baston/puestoLocal.js --verificar`.
