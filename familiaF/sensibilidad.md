# B658 · La diferencia de unión resiste al cambio de línea y de matriz

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

Comprobaciones exploratorias acordadas en B656. La dirección media persiste al restringir la comparación. En una misma línea participan solo 24 bases y el efecto se reparte de forma desigual, con 13 negativas, 3 positivas y 8 empates.

|Restricción|Bases|Centros|Diferencia en puntos, f menos lisa|
|---|---:|---:|---:|
|Misma línea y número|24|320|−19,83|
|Dos familias con alternancia|19|1680|−10,41|
|Dos casos de cada clase por estrato|23|1232|−14,70|
|Ambas exigencias anteriores|12|1108|−11,61|
|Sin Tahua (A)|25|1497|−12,28|
|Sin G/K ni H/P/Q|33|1398|−14,00|

Al retirar una base por vez el promedio va de −17,61 a −11,81 puntos. Ninguna base por sí sola explica el signo. Los barajados de sensibilidad son diagnósticos de la misma observación, no descubrimientos independientes. Sin A, por ejemplo, la p descriptiva es 0,0696.

Para comparar ediciones exigí cuatro números de flanco únicos y el mismo número central en T, D1 y D2 según [B638](../variantes/cruce.md). De 2287 centros localizables, 1082 permiten comparar ambos estados dentro de la misma base y objeto. Manteniendo las etiquetas de T, la diferencia es **−12,92 puntos** con la agrupación de T y de D1, y **−13,43** con D2. Hay 27 discrepancias de agrupación en esta muestra. Son distintas codificaciones y pueden compartir fuentes. D1 y D2 no validan la letra f.

## Siguiente contraste, tras observar que las direcciones difieren

Calcular para las **33 bases**, incluidas las que no permiten variación y sin elegir por el tamaño del efecto, la distribución exacta de la suma de marcadas en compuesto condicionada a los márgenes de cada pieza. Usar ambas colas con doble de la menor, Holm sobre las 33 y listar dónde se ubican las excepciones. Como sensibilidad conservar los márgenes por línea y apartar las familias H/P/Q y G/K. Describir explícitamente qué vecinos de grupo se cuentan en las bases con resultados extremos. Estos análisis nacen de B656, por lo que requieren confirmación externa.

[Código y semilla](sensibilidad.cjs) · [Resultados, retiradas y discrepancias](sensibilidad.json).
