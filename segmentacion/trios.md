# B624 · El modelo no recupera los dos bordes de los tríos marcados

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

Los 218 tríos de [la auditoría](../auditoria/controlBarras.cjs) se seleccionaron por su forma. Aquí se conservan todos y se consultan los puestos de revisión fijados en [B621](sitios.tsv), sin volver a ordenar dentro de los tríos ni modificar el umbral.

| Barras concordantes | Tríos | Dos extremos evaluables | Entra al menos un extremo de esos tríos con cuota completa | Entran los dos |
|---|---:|---:|---:|---:|
| Ambas | 9 | 7 | 1 | 0 |
| Solo al comienzo | 39 | 35 | 15 | 2 |
| Solo al final | 31 | 27 | 11 | 0 |
| Ninguna | 139 | 126 | 41 | 3 |
| Total | 218 | 195 | 68 | 5 |

La duda en el flanco inicial de I10#99 e I3#29 impide comprobar dos de las nueve unidades con ambas marcas. En las otras siete, **ninguna** tiene sus dos extremos en la selección. Por ejemplo, I5#16 (430.076 – 530 – 381) tiene las dos marcas y ambos extremos quedan fuera. Los cinco tríos propuestos por los dos extremos son I10#119 e I5#43 con barra inicial, e I8#97, I14#13 e I13#100 sin ninguna. Los empates parciales no cambian la lista de cinco.

Los 413 extremos puntuables se reducen a **299 lugares distintos** porque los tríos pueden compartir un límite. De los 299, 58 tienen barra y nueve de esos 58 entran con cuota completa. El programa localiza el siguiente grupo por el campo d de B99 y comprueba la concordancia de las etiquetas con la auditoría. Los campos son ordinales de I.csv y cuentan los campos que solo contienen una barra.

Este contraste es descriptivo. Son pocos casos y exigir dos aciertos con un cupo pequeño es difícil. El resultado limita el uso práctico del modelo para reconstruir unidades. No refuta la existencia de las unidades ni convierte los cinco candidatos en nuevos cortes aceptados.

[Programa](trios.cjs) · [218 fichas con ambos extremos, puntuaciones y exclusiones](trios.json)
