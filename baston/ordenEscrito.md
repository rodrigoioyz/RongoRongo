# ¿El reverso de Keiti también se aparta del orden de las demás inscripciones?

**B230 · 28 de diciembre de 2026** · [Diseño previo](planOrdenEscrito.md) · [Programa](ordenEscrito.js) · [Resultados y votos por pareja](ordenEscrito.json)

**El contraste entre el recitado y la escritura se mantiene.** En [B227](sentidoKeiti.md) siete líneas del reverso ajustan mejor al recitado al recorrerlas al revés y una empata. Aquí se deja a Metoro completamente fuera de la prueba. Las parejas de grupos del reverso favorecen el orden de catálogo al compararlas con otras piezas en las dos matrices.

## Cómo se cuentan los casos

Se usan las matrices escritas de [R045](../experimentos/Viento_lluvia.js), de 244 y 338 renglones, sin las matrices de recitación. Er y Ev en D1 se denominan Ea y Eb en D2. Se retira todo E del conjunto de referencia. Dos grupos contiguos distintos y sin 0 ni 999 constituyen una pareja. Se conservan todos los componentes de cada grupo con la numeración de la matriz, que no distingue letras. Se cuentan tipos distintos, no repeticiones. Un tipo que aparece en ambos sentidos en la misma cara no puede decidir. Para los demás, H, P y Q contribuyen entre las tres a lo sumo un voto y lo mismo se hace con G y K. Cada otra pieza cuenta una vez. Si una familia presenta ambos órdenes se abstiene. Las familias sin datos tampoco votan.

| Cara y matriz | Tipos | Ambos sentidos en E | Sin paralelo | Empate externo | A favor del catálogo | A favor del inverso |
|---|---:|---:|---:|---:|---:|---:|
| Recto D1 | 196 | 21 | 138 | 3 | 20 | 14 |
| Recto D2 | 188 | 21 | 131 | 5 | 17 | 14 |
| Reverso D1 | 213 | 22 | 136 | 11 | **33** | **11** |
| Reverso D2 | 209 | 21 | 136 | 8 | **29** | **15** |

Solo 44 tipos deciden en cada matriz del reverso. No se presupone que sean los mismos 44. La categoría de empate incluye el caso en que todas las familias con datos se abstienen. Las dos matrices son versiones del mismo corpus y muchos tipos comparten al menos un signo. No se suman las columnas de D1 y D2 como si fuesen muestras independientes.

## Controles

- Al retirar Ev7, al excluir parejas con 090, 092 o 095 y al combinar ambas restricciones, el reverso conserva **33 frente a 11** y **29 frente a 15**. Cambian los totales de tipos y los descartes. Con las dos exclusiones quedan 190 y 186 tipos.
- Separar los componentes de cada ligadura en el orden en que se anotaron da en el reverso 73 frente a 27 y 73 frente a 24. En el recto, 51 frente a 33 y 52 frente a 35. El orden interno puede depender de convenciones de transcripción. Por eso se conserva como control secundario.
- **Control añadido después de ver la tabla.** Se retiró por turno cada familia de referencia y se recalculó la mayoría de cada tipo, incluidos los que antes empataban. Ninguna exclusión aislada invierte la ventaja en ninguna cara. Sin H, P y Q el reverso da 24 frente a 12 y 25 frente a 12. Sin G y K da 27 frente a 12 y 25 frente a 15. El margen mínimo en el reverso es 12 y 10 tipos. En el recto llega a solo 2 y 1.

La mayoría de los tipos no tiene paralelo. La hipótesis de que el catálogo invirtió exclusivamente esta cara pierde apoyo, aunque el contraste no fija por sí solo el sentido original de toda la escritura. No distingue una lectura parcial de un recorrido que identifica figuras, ni reconstruye el orden en que se pasaba de una línea a la siguiente.

Desde la raíz, `node baston/ordenEscrito.js --verificar`. En el JSON, `votos` incluye el par en el sentido de Keiti y las familias que prefieren cada dirección. `excluir` contiene los resultados al quitar cada familia en la prueba de cara completa.
