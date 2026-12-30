# B610 · Qué permite anticipar una tablilla a partir de las demás

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

[Programa](reservaCabeza.js) · [Resultados](reservaCabeza.json) · Ejecutar `node cotejo/reservaCabeza.js --verificar`

**Entre 099 y 522, el antecedente con 670 o 671 gana a la serie de 003 por un solo acierto en 87 posiciones.** La ventaja no basta para atribuirle el cambio de cabeza. Donde coinciden ambos indicios hay una concentración mucho mayor de 099, aunque los signos distintos de 099 y 522 siguen siendo un problema para la predicción.

## Evaluación por familias

Se apartó de una vez cada objeto completo, agrupando H/P/Q y G/K para no aprender de otra copia del mismo pasaje. Para cada categoría de contexto en las demás piezas se estimó la probabilidad de 099 como (casos de 099 + 0,5) / (casos totales + 1). La puntuación de Brier es la media del cuadrado de la diferencia entre esa probabilidad y la respuesta observada, uno o cero. Un error menor indica mejor predicción. Las proporciones de [B609](cruceCabeza.md) se calcularon con todos los casos. Aquí se excluye la familia evaluada. Las reglas surgieron al ver el corpus, por lo que no es un ensayo con inscripciones inéditas.

| Criterio de separación | Aciertos entre las 87 figuras | Error entre figuras | Error en los 7067 lugares |
|---|---:|---:|---:|
| Sin información de los vecinos | 62 | 0,2140 | 0,003525 |
| 003 en el grupo inmediato | 67 | 0,1941 | 0,003515 |
| A, 003 en los dos anteriores | 68 | 0,1771 | 0,003499 |
| B, 670 o 671 en el inmediato | 69 | 0,1678 | 0,003477 |
| Cuatro categorías de A y B | 69 y una abstención | 0,1658 | 0,003077 |
| Coincidencia de ambos frente al resto | 67 | 0,1833 | 0,003072 |
| Cualquiera de los dos frente a ninguno | 70 | 0,1612 | 0,003489 |

Se cuenta un acierto si la respuesta correcta recibe más de un medio. El único caso sin ejemplo de entrenamiento entre las cuatro categorías es Bv8 cuando se aparta B. El cálculo asigna un medio y se abstiene. Los dos últimos criterios son comparaciones exploratorias de las maneras de agrupar el cruce. Elegir el mayor número después de compararlas no demuestra que la regla sea universal.

## Límites de la separación

- **La diferencia de un acierto es frágil.** Sin A, la tablilla de Tahua, los dos criterios individuales aciertan 61 de 77. Sin H/P/Q, ambos aciertan 55 de 65. Excluyendo los grupos precedentes con 671, el criterio B acierta 68 de 86 y el de dos 003 acierta 67. Cb8 aporta el único ejemplo positivo para 671.
- **La serie larga no aporta un contraste adicional dentro de la combinación.** Entre las posiciones con dos grupos previos legibles, todos los casos que combinan 003 con 670 o 671 en el grupo inmediato ya tienen 003 en el penúltimo. Por eso el cálculo para el grupo conjunto y el de ambas condiciones dan exactamente lo mismo. Cb11 no permite saber qué venía antes del inicio de la línea.
- **Anticipar cualquier continuación es mucho más difícil.** De 7067, únicamente 25 son 099 simples. El criterio conjunto recupera cinco y da dos falsos positivos. Mejora el error al ponderar cada lugar por igual. Si cada familia pesa lo mismo, pasa de 0,002793 sin contexto a 0,002988, un empeoramiento. El error de Db2 pesa más en una pieza con solo 102 oportunidades. Esta señal sirve para priorizar lugares que merecen inspección, no para restaurar un signo perdido.

El JSON conserva los resultados de D1 y D2, los errores por familia del registro con letras, los cálculos sin Tahua, sin H/P/Q, sin C y sin 671. La clave *macro* da el mismo peso a cada familia. Las dos preguntas tienen diferentes tasas de base. Sus puntuaciones se comparan dentro de cada columna.
