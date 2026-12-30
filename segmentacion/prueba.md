# B621 · Predicción fuera de línea de las barras del Bastón

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

**El vecino aporta información, pero localiza pocas barras.** Se ocultaron todas las marcas de una línea, se aprendió de las otras trece y se rotó la reserva hasta cubrir las catorce líneas. En ninguna se dio al modelo 076, la posición o los demás datos de la figura. Solo recibió el número visible más próximo a cada lado y, en los ejemplos de entrenamiento, si había barra.

| Criterio fijado en B619 | Observado | Referencia |
|---|---:|---:|
| Probabilidad media de ordenar una barra por encima de una posición sin marca en la misma línea, con medio crédito por empate | 60,95 % | 50,00 % de media al desplazar las respuestas |
| Marcas en las 138 posiciones de inspección | 12 | 7,80 esperadas al elegir los mismos cupos al azar |
| Marcas elegibles recuperadas | 12/73, 16,44 % | Fuera del cupo quedaron 61 |
| Posiciones seleccionadas que llevan marca | 12/138, 8,70 % | Los otros 126 lugares no llevan una marca común |

**No es una exactitud del 61 % al segmentar.** La primera medida compara el orden de las puntuaciones. Cada línea que admite ambas clases pesa lo mismo. Diez de trece líneas superan 0,5. En I8 no se recupera ninguna de nueve barras dentro del cupo. I11, sin barras, no puede contribuir a la primera medida, y aporta once falsas alarmas a la segunda. Los empates de puntuación en el límite del cupo se reparten proporcionalmente.

En 107 de 4.999 desplazamientos se igualó o superó la media observada. Con la corrección prevista, la fracción de referencia es 108/5.000 = 0,0216. El intervalo central de las rotaciones va de 0,3921 a 0,6064. El observado queda apenas por encima. El modelo supera el criterio principal convenido para este objeto. No se deduce que exista una regla de puntuación transferible ni que 0,0216 sea la probabilidad de una traducción errónea.

La prueba de rotación desplaza la secuencia de marcas dentro de los espacios **elegibles**, en orden, preservando sus distancias cíclicas en esa lista. No conserva milímetros ni impone que todo el renglón sea estacionario. Se recalcula el aprendizaje en cada réplica. Las líneas de un mismo objeto pueden compartir fórmulas. Los controles secundarios examinan esa dependencia.

[Predicciones de los 1.297 espacios](sitios.tsv) · [Resultados por línea](prueba.json) · [Modelo](modelo.cjs) · [Prueba principal](prueba.cjs). El campo derecho remite al CSV original y no interviene en la estimación. Esta tabla queda fijada antes de estudiar las posiciones con y sin 076 y los tríos propuestos.
