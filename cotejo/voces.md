# B413 · ¿Se reconocen dos tablillas por el vocabulario de dos recitadores?

29 de diciembre de 2026 · Control exploratorio adicional al [plan](plan.md) · [Código](voces.js) · [Las doce asignaciones](voces.json)

El [§22](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/README.md#L840) examina el vocabulario de Ure y Metoro. Aquí se reordenan las puntuaciones publicadas, conservando la restricción de que dos objetos distintos reciban dos recitados distintos. Solo dos textos de la [tabla de origen](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/two_islanders.csv) tienen una pieza correspondiente entre A, B, C y E.

| Texto atribuido a Ure | Palabras | A | B | C | E |
|---|---:|---:|---:|---:|---:|
| Apai, asociado a E | 532 | 0,1980 | 0,1794 | 0,1707 | **0,1194** |
| Ate-a-renga, asociado a C | 55 | 0,0549 | 0,0428 | **0,0286** | 0,0267 |

Los números son similitudes coseno con los textos de Metoro en cada pieza. Cuanto más alto, mayor coincidencia de vocabulario. De las doce asignaciones posibles entre piezas distintas, **la documentada tiene la media más baja**, 0,0740. La siguiente es 0,0811. El orden inferior se conserva ponderando por el número de palabras de Ure. Ate-a-renga por sí sola concuerda algo menos con E que con C.

La comparación conjunta no recupera los títulos documentales a partir del léxico. Las doce asignaciones reutilizan las mismas dos composiciones y los mismos cuatro textos, por lo que no constituyen doce observaciones independientes. Los valores se publicaron redondeados y las longitudes difieren. Esto deja abierta la posibilidad de paráfrasis, fragmentos omitidos y prácticas distintas de recitación. No permite juzgar toda la competencia de Metoro ni convertir una asociación de 200 con *henua* en traducción.

Este control usa textos completos. [La prueba local de Ev6](../baston/margenHenua.md) trabaja con grupos dentro de una línea. Una regularidad en ese nivel y un resultado pobre para la pieza completa son compatibles.

Verificar desde la raíz con `node cotejo/voces.js DATOS --verificar`.
