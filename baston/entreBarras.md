# ¿Qué signo aparece siempre entre dos barras?

**B109 · 27 de diciembre de 2026** · [Criterio anterior al cálculo](planSin076.md) · [Código](entreBarras.js) · [Inventario de los 83 intervalos](entreBarras.json)

Se partió de las 96 barras que coinciden en [B70](conciliarBarras.md), distribuidas por 13 líneas. Hay 83 intervalos internos. Se apartan tres con una barra intermedia en una sola edición y 47 con al menos una lectura dudosa, dañada o desconocida en el CSV. No se buscó 076 para fijar los extremos. La coincidencia entre ediciones se exige a las barras. El interior procede de I.csv y no equivale a una lectura independiente de la madera.

**Solo 076 está en los 33 intervalos legibles.** El siguiente signo por cobertura, 090, aparece en 13. El número de apariciones de 076 va de una a ocho. La mayoría de estos intervalos, 22 de 33, tiene más de una. No hay correspondencia uno a uno entre barra y 076.

| 076 por intervalo | Intervalos | Con un código repetido cualquiera |
|---|---:|---:|
| 1 | 11 | 0 |
| 2 o más | 22 | 22 |

En los once casos de un solo 076 hay tres grupos por intervalo. Cada código numérico aparece una sola vez, incluso permitiendo que cuenten igual las variantes de letra o que se repita un código dentro del mismo campo. El mejor segundo candidato solo cubre dos de esos once, con seis empates.

### Dos ejemplos verificables

| Línea y campos de las barras en I.csv | Barras en el impreso | Contenido |
|---|---|---|
| I5 #15–19 | 3–4 | 430.076 – 530 – 381 |
| I10 #98–102 | 1–2 | 029y.076 – 048 – 700 |

Su única intersección numérica es 076. El archivo de resultados incluye los 269 emparejamientos de renglones distintos que carecen de otro componente común. Se reutilizan intervalos, por lo que no son 269 observaciones independientes.

### Lecturas que esto restringe

1. Si cada tramo legible contiene una fórmula completa del tipo de [B107](formulasCanto.md), no se puede escribir cada aparición de *ki* con un único signo fijo. Los once casos cortos fallan incluso si se deja cambiar el código de un intervalo a otro. Esta prueba exige la escritura de todos los *ki* homógrafos. No impugna una grafía selectiva de una función particular de *ki*.
2. Tampoco hay dos signos distintos e invariantes para las dos relaciones, ni siquiera admitiendo que aparezcan en cualquier parte del intervalo. Esta vez no se presupuso la división en tríos de [B106](segundoEnlace.md).
3. Sigue abierto que 076 señale una relación, una clase de inicio, una abreviación o un componente del primer término. El resultado no establece la pronunciación de 076 ni que cada barra cierre una oración. [I7 en el impreso](desfase076.md) impide trasladar el 33/33 a todas las barras sin la restricción de concordancia.

Los tramos largos tienen más oportunidades de contener dudas. Los 33 intervalos no son una muestra aleatoria del Bastón. Ejecutar `node baston/entreBarras.js I.csv --verificar`.
