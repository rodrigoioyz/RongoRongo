# B620 · Las 96 marcas se pueden cotejar aun retirando 076

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

El primer control es determinar qué marcas son las mismas sin emplear 076 para reconocer sus flancos. Se borró de los dos vecinos en el impreso transcrito en [B31](../baston/barras076.json) y en el [archivo de campos](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Se compararon en orden las listas de marcas por cada línea. En las tres líneas con distinta cantidad solo una omisión permite igualar las listas. **Se recuperan los 96 acuerdos de B70**, incluidos el ordinal impreso y el campo del CSV. Comprobar un cotejo editorial no demuestra que haya 96 frases.

| Paso de selección | Con marca común | Sin marca registrada | En disputa |
|---|---:|---:|---:|
| 1.649 grupos en 14 líneas, con 1.635 espacios internos | 96 | 1.534 | 5 |
| Ambos grupos sin dudas, suplementos ni 000 | 77 | 1.292 | 1 |
| Además queda al menos un componente visible a cada lado | 73 | 1.224 | 1 |
| Tras excluir disputas | 73 | 1.224 | 0 |

El signo situado a la derecha de cada espacio sirve de referencia, con numeración del CSV desde uno e incluyendo barras. En I7 e I8, las dos posiciones contiguas a cada 000! de los campos 112 y 80 se apartan. En I10 se aparta el espacio anterior al campo 115, pues el supuesto 999 de 114 corresponde a un 001 en el impreso. No se califica ninguno como negativo. En I5 se separa la barra de 999.440.076. La coordenada de un campo sirve para volver a encontrarlo y nunca para calcular su puntuación.

**Límite de la selección.** No se evalúan 23 de las 96 barras. La línea I11 conserva sus 101 posiciones elegibles sin marca. No sirve para comparar dentro de ella el rango de una barra con el de otra posición. Sí se le cobra al modelo toda falsa alarma en la selección de inspección.

[Control de marcas](cotejoBordes.cjs) · [Resumen del cotejo](marcas.json) · [Preparación](muestra.cjs) · [Exclusiones y denominadores por línea](muestra.json). Desde la raíz, ejecutar `node segmentacion/cotejoBordes.cjs I.csv --detalle` y `node segmentacion/muestra.cjs I.csv`. Las dos representaciones del Bastón no son testigos materiales independientes.
