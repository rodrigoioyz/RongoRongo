# R257 · ¿Tiene paralelo el tercer grupo de VI?

24 de diciembre de 2026 · [Programa](terceroVI.js) · [Casos completos](terceroVI.json) · [Por qué importa VI](desdeMotohi.md)

**No se encontró un segundo ejemplo en el que 003.040 siga a dos crecientes simples.** Dejar a VI con dos noches permitiría que 600 ocupara Rongo y conservaría en los arcos los nombres de una cuenta de cinco. Falta demostrar que una de las tres unidades de VI no consume una noche.

Prueba exploratoria posterior al examen de ejemplos. Se excluyeron Ca6–Ca9 y se buscaron, por separado, series máximas de al menos dos grupos 040 simples y grupos de exactamente dos componentes 003 y 040 en cualquier orden. Los límites de línea no se cruzan. No se convierten grupos dudosos en ausencias.

| Control | D1 | D2 |
|---|---:|---:|
| Series fuera de Ca6–Ca9 | 9 | 9 |
| Series con grupo siguiente legible | 8 | 8 |
| De ellas, seguidas por 003.040 o 040.003 | 0 | 0 |
| Series fuera de la tablilla C con grupo siguiente legible | 7 | 7 |
| Grupos de 003 y 040 en ambos órdenes fuera de Ca6–Ca9 | 11 | 11 |
| De ellos, precedidos por al menos un 040 simple en la misma línea | 0 | 0 |

En Cb13 el grupo siguiente a los tres arcos contiene un componente desconocido. Entre las siete series fuera de C hay tres repeticiones de Keiti. Se cuentan lugares, sin tratar las ediciones o las filas como observaciones independientes.

En sentido inverso, los únicos casos externos al pasaje con el orden exacto 003.040 son Ab5 G15 y Cb10 G20 en D1, Ab5 G14 y Cb10 G20 en D2. En ambos lugares sigue 003.050. La pareja ya se había estudiado en [R143](../iteraciones/hitos.md#r143). La pregunta nueva es si el compuesto cierra de manera regular una serie de arcos o si aparece una variante externa que permita retirarlo. Los casos observados no justifican usarlo como cierre sistemático ni descontarlo de la cuenta.

Este control no demuestra que 003.040 sea una noche ni que se lea Rongo. Para desplazar una noche de VI al ave haría falta, por ejemplo, una versión paralela de VI con los mismos límites y una indicación independiente de que sus tres grupos expresan dos noches. La ausencia de un segundo caso deja esa explicación sin corroborar.

Ejecutar `node mamari/terceroVI.js --verificar` desde la raíz. En el JSON, `local` comprende Ca6–Ca9 y `seguro` exige un grupo siguiente entero sin 000 ni 999. El valor indica integridad de los códigos, no certeza sobre el dibujo.
