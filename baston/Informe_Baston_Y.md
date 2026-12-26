# El signo central en el Bastón de Santiago

**25 de diciembre de 2026 · Análisis exploratorio de I, G y T · Sin recitado de Metoro**

En la segunda sección del Bastón, **las parejas X–Y reaparecen entre líneas con mayor frecuencia de la esperada** al barajar Y dentro de su línea. Las parejas Y–Z no muestran un exceso comparable. Esta regularidad permite reconocer inicios de secuencia. Adivinar el signo central exacto sigue siendo difícil. El dato más útil para una revisión gráfica son dos inicios que reaparecen en la pieza T con un final distinto.

X, Y y Z designan posiciones sucesivas de grupos escritos. En esta notación, el primer grupo termina en `076`. Los puntos unen componentes de un grupo. Las cifras son códigos de transcripción. D1 y D2 comparten fuentes y se analizan por separado. Las coincidencias entre ediciones cuentan como comprobación editorial del mismo pasaje.

## 1. Una línea reservada cada vez

Fijé el corte tras la sexta línea en el orden indicado abajo. Para cada una de las ocho líneas siguientes pregunté si el par observado en un trío también aparecía en alguna de las otras siete. Cada trío aporta como máximo un acierto por tipo de par. Se conservan las repeticiones porque interesa localizar todas las apariciones. La columna de referencia es la media de 9.999 barajados de Y dentro de cada línea, con X y Z fijos. Los valores p incluyen el orden observado y son unilaterales.

| Edición | Par | Tríos con par ya visto | Media al barajar | p | Pares distintos que reaparecen |
|---|---|---:|---:|---:|---:|
| D1 | X–Y | 43 de 146 | 21,86 | 0,0001 | 17 |
| D1 | Y–Z | 14 de 146 | 12,21 | 0,3671 | 7 |
| D2 | X–Y | 30 de 126 | 15,86 | 0,0004 | 13 |
| D2 | Y–Z | 11 de 126 | 9,25 | 0,3421 | 5 |

Comparé directamente las dos cantidades en cada barajado. D1 tiene una diferencia de 29 frente a 9,65 esperadas (p = 0,0013). D2 tiene 19 frente a 6,61 (p = 0,0133). El contraste usa el supuesto conjunto de que las Y se pueden intercambiar dentro de cada línea. No aísla un efecto causal de X. En la primera sección X–Y reaparece en 5 de 118 y 6 de 114 tríos (p = 0,1933 y 0,0831). La diferencia entre dos niveles de significación por sí sola no prueba una diferencia entre secciones.

De los 17 inicios recurrentes en D1, 16 admiten más de un Z. En D2 son 12 de 13. La excepción en ambas es `430.076 – 049 – 400` al reducir los grupos a un código por posición. Uno de los finales completos es `400.600`. La diversidad de finales también es común en un inventario grande y no aporta por sí sola una prueba de sintaxis.

### Cuánto se puede predecir

| Edición | Elegir la Y más común | Con X | Con Z | Ganancia media con X | Ganancia media con Z |
|---|---:|---:|---:|---:|---:|
| D1, 146 tríos | 11 | 19 | 11 | +0,179 bits | −0,315 bits |
| D2, 126 tríos | 10 | 15 | 6 | +0,026 bits | −0,259 bits |

Cada pronóstico utiliza las otras siete líneas. Se asigna media observación a cada categoría de Y conocida y a una categoría residual para códigos nuevos. Para condicionar por X o Z se añaden cuatro observaciones distribuidas según esa referencia marginal. Se elige el código con mayor probabilidad y se desempatan los máximos por orden de código. Los bits expresan el cambio medio en el logaritmo de la probabilidad que el modelo asigna al resultado observado. Los valores p de `p_unilateral` en el JSON comparan los bits con barajados, no con cero ni con el número de aciertos.

**Controles.** Con grupos íntegros reaparecen 37 y 24 parejas X–Y contadas por aparición (p = 0,0001 y 0,0032). Con desplazamientos circulares de Y dentro de la línea, que preservan el orden cíclico, p = 0,0001 y 0,0007. Excluyendo X igual a 071, 072 o 090 quedan 17 de 108 y 10 de 92 (p = 0,0049 y 0,0334). El tamaño de la ventaja predictiva en D2 es frágil. Pasa a −0,009 bits con grupos completos, −0,006 al retirar ambas copias del trío repetido y −0,088 sin la última línea. Son controles exploratorios, elegidos después de observar los datos.

## 2. Dónde mirar en las inscripciones

### Un inicio y cuatro terceros grupos

| D1, línea y grupo inicial | D2, línea y grupo inicial | Inicio común | Tercer grupo |
|---|---|---|---|
| Ia05 · 80 | Ia7 · 78 | 071.076 – 010.079 | 090 |
| Ia04 · 6 | Ia8 · 6 | 071.076 – 010.079 | 071 |
| Ia14 · 59 | Ia12 · 58 | 071.076 – 010.079 | 053 |
| Ia12 · 23 | Ia14 · 23 | 071.076 – 010.079 | 029 |

El [cuaderno de Gregorio de Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/SantiagoStaff.ipynb) ya destaca una secuencia afín de cuatro apariciones en su recodificación. Sus [transcripciones](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt) conservan variantes con y sin sufijo. Aquí se cotejan los códigos normalizados. El límite tras el segundo ejemplo coincide con un grupo parcialmente ilegible. No se garantiza que el final real del pasaje coincida con ese límite.

Al levantar la restricción de tres grupos aparece una quinta secuencia en Ia04 · 19 / Ia8 · 19, con continuación `522 – 002`. En toda la segunda sección, las siete apariciones de `010.079` siguen a un grupo terminado en `071.076` (cinco) o `072.076` (dos). Una de estas últimas empieza con un componente adicional en D2. En la primera sección hay dos apariciones con otros antecedentes. Es una asociación local y la dirección de la condición importa.

### Dos coincidencias entre el Bastón y T

| Inicio completo | Bastón, D2 | Z en el Bastón | T, D2 | Z en T |
|---|---|---|---|---|
| 430.076 – 530 | Ia7 · 16 | 381 | Tb4 · 3 | 020 |
| 048.076 – 070 | Ia10 · 86 | 600 | Tb10 · 8 | 053 |

Los dos inicios aparecen también en D1 del Bastón en Ia05 · 16 e Ia02 · 88. Otro `430.076 – 530 – 298` en Ia03 · 78 se ve en D2, Ia9 · 77, seguido de `076` aislado. El cambio de segmentación lo excluye del recuento estricto en D2.

De los nueve tríos completos de T en D2, dos comparten X–Y con la segunda sección del Bastón y ninguno comparte Y–Z. Mezclar Y libremente entre los nueve tríos produce 0,44 inicios esperados y p unilateral = 0,0417 en 362.880 permutaciones con multiplicidad. Es una comprobación exploratoria que presupone intercambiabilidad entre líneas. **El control por línea carece de poder para estas dos coincidencias.** Tb4 tiene dos Y iguales y Tb10 tiene un solo trío elegible. Las cuatro permutaciones dentro de línea conservan ambos aciertos. El p = 1 de ese control es consecuencia de la inmovilidad de los casos.

En G no hay inicios completos compartidos entre los tríos elegibles y el Bastón. Fuera de la muestra, Gv3 / Gb3 · 23–26 da `006.074 – 430.076 – 070 – 000.062`, frente a `006.074 – 048.076 – 070 – 053` en Tb10 · 7–10. Hay un componente ilegible en G. En I, Ia14 / Ia12 · 85, el grupo que sigue a `006.074` es `596.076`, seguido de un grupo dañado. No se rellena ninguna laguna ni se propone equivalencia entre 430 y 048.

### ¿Reconocemos Y en G y T?

Como prueba separada, aprendí las frecuencias de Y y Z en los tríos únicos de la segunda sección del Bastón. Para cada trío externo comparé las dos asignaciones posibles de los dos últimos signos mediante el logaritmo del cociente de frecuencias con 0,5 añadido a cada cuenta. Invertí conjuntamente las asignaciones de cada línea en todas las combinaciones para evaluar el margen total.

| Pieza | Edición | Aciertos | Empates | Errores | p por línea |
|---|---|---:|---:|---:|---:|
| G | D1 | 1 | 3 | 4 | 0,875 |
| G | D2 | 0 | 2 | 5 | 1 |
| T | D1 | — | — | — | Sin tríos utilizables |
| T | D2 | 6 | 0 | 3 | 0,1484 |

Falta evidencia de una función compartida. La prueba de G sigue sin dar apoyo al excluir la línea 6. Ningún resultado establece que Y sea un título, nombre, verbo o relación de parentesco.

## 3. Qué cambia entre secciones

El corte de coste mínimo está después de la sexta línea en ambas ediciones. Calculé el coseno entre los vectores de frecuencias de grupos completos de las líneas. El coste de cada bloque de m líneas es m menos la suma de los m² cosenos del bloque dividida por m. Sumé ambos costes para cada corte entre 2 y 12. En ambas ediciones el segundo mejor corte está tras la línea 4.

| Medida sobre tríos únicos | D1, sección 1 → 2 | D2, sección 1 → 2 |
|---|---:|---:|
| Tríos | 118 → 145 | 113 → 125 |
| Códigos distintos en Y | 69 → 49 | 68 → 49 |
| Códigos compartidos entre Y y Z | 24 → 26 | 25 → 24 |
| Intersección dividida por unión de Y y Z | 19,2 % → 25,5 % | 20,5 % → 25,3 % |
| Y igual a 011 o 071 | 1 → 39 | 1 → 32 |
| Similitud ajustada Y–Z | 0,876 → 0,366 | 0,855 → 0,321 |
| Coseno ordinario Y–Z | 0,515 → 0,294 | 0,482 → 0,252 |

La caída refleja **con qué frecuencia se usan los signos**. Interpretar 0,88 como 88 % de signos comunes sería incorrecto. El coseno entre secciones para la misma posición es menor en Y (0,309 / 0,298) que en X (0,664 / 0,570) o Z (0,685 / 0,620). Esto permite describir Y como la posición más cambiante. No demuestra que las otras dos sean estables.

Para frecuencias a y b de n tríos únicos, reconstruí la similitud ajustada mediante `H = ((n−1)/n) (a·b) / √[(a·a−n)(b·b−n)]`. Es un estimador corregido por repeticiones dentro de una posición y puede superar uno. La concordancia con los resultados comunicados es aproximada, con diferencias de redondeo del orden de una centésima.

| Contraste bilateral del cambio Y–Z | D1 | D2 |
|---|---:|---:|
| H, reparto fijo de seis y ocho líneas | 50/3.003 = 0,01665 | 31/3.003 = 0,01032 |
| H, mismo reparto con Bonferroni para tres pares | 0,04995 | 0,03097 |
| Coseno ordinario, reparto fijo | 0,1072 | 0,0789 |
| H, eligiendo nuevamente el corte de coste mínimo | 0,1297 | 0,1055 |
| H, nuevo corte y máximo entre los tres pares | 0,1481 | 0,1392 |

La primera pregunta toma la división de seis y ocho líneas como hipótesis externa. La última familia de pruebas evalúa el procedimiento que elige esa división con los mismos datos. En cada uno de 9.999 órdenes aleatorios, más el original, se recalculan los costes y la diferencia absoluta. Ambas familias suponen que las líneas son intercambiables bajo su hipótesis nula. La interpretación depende de cómo se eligió la frontera. **Una transición gramatical queda abierta.**

### Antecedentes y controles

- [R011 y R013](https://github.com/rodrigoioyz/RongoRongo/blob/05730d68335eaed2f6f257c2eaa126ad9897d7ba/iteraciones/hitos.md#r011) ya tratan las preferencias posicionales y repeticiones del Bastón. La aportación de esta prueba consiste en medir la reaparición entre líneas frente a barajados locales y controlar la selección del corte.
- Gregorio de Souza, J. (2025). [A statistical reassessment of rongorongo texts I, Gv, and T: implications for genre and content](https://doi.org/10.1093/llc/fqaf101). *Digital Scholarship in the Humanities, 40*(4), 1126–1142. Un [fragmento indexado entre las citas al artículo de Melka](https://www.researchgate.net/publication/255338739_Some_Considerations_about_theKohau_RongorongoScript_in_the_Light_of_a_Statistical_Analysis_of_the_'Santiago_Staff') describe la afinidad de los puestos primero y final frente al segundo. No se consultó el texto completo ni se atribuye a ese trabajo nuestra métrica.
- Al retirar exactamente 011, 071, 090, 600 y 700 quedan 134 y 128 tríos únicos del Bastón y H de X–Z es 0,885 y 0,863. Fijar los cinco códigos evita diferencias por empates. No se recalcularon los valores p del informe previo para esta selección.
- La comparación de adornos utiliza los mismos 69 signos de D2 en ambos cotejos, repartidos entre J (2), L (42) y X (25). Las ocho apariciones de 051 están en L. La media del logaritmo de la razón de frecuencias a favor de la segunda sección pasa de +0,165 / +0,135 a −0,207 / −0,198 al quitar L y a −0,061 / −0,093 al quitar 051. Con esa dependencia de una sola pieza no se identifican nombres.

## 4. Reproducción y límites

Usar Python 3.10 o posterior y NumPy. La ejecución de referencia utilizó NumPy 2.3.5. Descargar el [repositorio en la revisión analizada](https://github.com/rodrigoioyz/RongoRongo/tree/05730d68335eaed2f6f257c2eaa126ad9897d7ba) y proporcionar la ruta a su raíz descomprimida.

```sh
python baston_y.py RUTA_A_RONGORONGO --salida resultados_y.json
```

El programa verifica el SHA-256 de [Viento_lluvia.js](https://github.com/rodrigoioyz/RongoRongo/blob/05730d68335eaed2f6f257c2eaa126ad9897d7ba/experimentos/Viento_lluvia.js) tras normalizar saltos de línea, y extrae de él las matrices de escritura. No ejecuta el JavaScript ni requiere conexión. En D1 el orden de líneas es 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 14, 13, 12. En D2 es 1 a 14.

El inicio exige un grupo legible de dos o más componentes terminado en 076. Deben seguir exactamente dos grupos antes de otro inicio, fin de línea o grupo con 000 o 999. Se excluye 076 aislado en Y o Z. La codificación principal toma el último código de X antes de 076 y el primero de Y y de Z. El control con grupos enteros retiene todos los componentes salvo el 076 final de X y descarta casos con otro 076. No se unen líneas. Un límite por daño puede truncar una secuencia más larga.

El JSON incluye los tríos antes de eliminar duplicados, las coordenadas y frecuencias, costes, permutaciones, controles y comparaciones entre piezas. En `triples_antes_de_deduplicar` el primer campo es el índice de orden desde cero, seguido de la etiqueta de línea, el grupo inicial desde uno y los tres códigos. En las tablas del informe todos los grupos se cuentan desde uno. Las listas de pares siguen el orden X–Y, Y–Z, X–Z. Las semillas quedan fijadas en el programa.

Este estudio trabaja con transcripciones normalizadas. La verificación gráfica prioritaria es cotejar los componentes de `430.076 – 530` y `048.076 – 070` en I y T, incluidos los límites por daño. Una lectura semántica requeriría predecir un elemento no usado para construir la hipótesis y contar con una identificación independiente del referente.
