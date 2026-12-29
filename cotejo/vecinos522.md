# B578 · ¿Dónde cae la palabra si solo se usan los vecinos?

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](plan522f.md)

[Programa](vecinos522.js) · [Resultados](vecinos522.json) · Ejecutar `node cotejo/vecinos522.js --verificar`

**De 17 grupos posibles, los vecinos permiten escoger un segmento oral en doce. En once de esos doce Metoro dice *ariki*.** Seis de seis para 522f con una posición elegida, cinco de seis para 099. Quedan tres 522f y dos 099 sin resolver. Se excluyó Cb13 tanto para aprender las correspondencias como para evaluarlas.

| Caso | Centro proporcional W | W propuesto | Vecinos que coinciden | W contiene *ariki* |
|---|---:|---:|---:|---|
| Aa6 522f | 75 | 75 | 2, ambos lados | Sí |
| Cb5 522f | 24 | 24 | 1 | Sí |
| Cb11 522f | 15 | 15 | 2 | Sí |
| Cb12 522f | 26 | 26 | 1 | Sí |
| Ev4 522f | 12 | 11 | 3, ambos lados | Sí, también en 12 |
| Ev8 522f | 24 | 25 | 2, ambos lados | Sí |
| Ab7 099 | 78 | 79 | 1 | Sí |
| Bv8 099 | 8 | 10 | 2, ambos lados | No, está en 9 |
| Cb8 099 | 12 | 12 | 3 | Sí |
| Cb11 099 | 2 | 3 | 1 | Sí |
| Cb12 099 | 17 | 18 | 4, ambos lados | Sí |
| Ev8 099 | 29 | 30 | 2, ambos lados | Sí |

## Qué corrige y qué queda abierto

La corrección beneficia sobre todo a 099. En los mismos seis casos su centro proporcional acierta una vez y el destino elegido por los vecinos cinco veces. En 522f pasa de cinco a seis sobre seis. Para no dar a los apoyos individuales el mismo peso que a varias referencias, se informa aparte. Con dos o más vecinos son siete aciertos exactos entre ocho. Con apoyo a ambos lados, cinco de seis. En Cb11, Cb12 y Ev8 se alcanzan dos W **diferentes** por línea. El método no decide cuál de las dos menciones cercanas de Ev4 corresponde al grupo ni si el escriba dejó una palabra o una imagen.

- En Ab5 hay dos posiciones con tres votos cada una. En Bv8 para 522f, en Bv9 y en Bv12 hay empates de un voto. En Ev2 ningún vecino ofrece posición. Las cinco quedan fuera del denominador de aciertos entre propuestas. Sobre **todos** los objetivos hay 11 aciertos exactos, 1 error y 5 abstenciones.
- En Bv8 para 099, los componentes 003 y 009 favorecen juntos W10. No se traslada el resultado a W9 después de conocer la palabra. El error muestra la limitación de imponer una distancia idéntica entre grupos y segmentos.

## Alcance

[Regla publicada antes de efectuar el cálculo](planVecinos522.md). Cada uno de los cuatro diccionarios se construye solo con las otras tres tablillas. Los índices orales de *ariki*, *atariki*, *tagata*, *puo* y *pouo* están excluidos de la selección. Cada grupo vecino vota como máximo una vez por posición. El JSON conserva incluso las opciones empatadas y los renglones usados para cada asociación. La propiedad de haber visto antes estos pasajes no desaparece al retirar la tablilla de la fase de aprendizaje. Es una comprobación retrospectiva de la alineación de la voz de Metoro.
