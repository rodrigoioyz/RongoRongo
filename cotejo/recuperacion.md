# B409 · ¿Bastan dos apariciones para identificar un signo por sus vecinos?

29 de diciembre de 2026 · [Plan](plan.md) · [Programa](recuperacion.js) · [Resultados](recuperacion.json)

En la prueba principal los vecinos colocan al signo correcto entre los tres primeros **el 9,84 %** de las veces con dos ejemplos de otra pieza. El azar da 3,51 %. Hay información contextual, pero se falla en nueve de cada diez intentos. Esta es una calibración propia de la propuesta pendiente en el [§7 de rochal](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/README.md#L293). Se intenta recuperar un número de catálogo conocido. Traducirlo exigiría evidencia adicional.

| Ejemplos | Tipos evaluables | Combinaciones tipo y pieza | Piezas mezcladas¹ | Pieza reservada | Azar | Solo 200, pieza reservada |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 86 | 549 | 17,65 % | 9,84 % | 3,51 % | 19,82 % |
| 5 | 66 | 316 | 25,94 % | 13,23 % | 3,57 % | 24,50 % |
| 12 | 47 | 133 | 29,45 % | 14,70 % | 3,62 % | 28,33 % |

¹ D1 con H y G. La columna mezclada usa los mismos tipos de signo elegibles en la prueba con pieza reservada para cada fila. Los candidatos y el material de entrenamiento difieren. Las tres filas tampoco son la misma población. La diferencia entre columnas no mide un efecto causal.

## Qué se ocultó

Se toma la primera cifra completa de cada grupo de [las matrices](../experimentos/Viento_lluvia.js). Se descartan como centros 0, 999 y los grupos sin ningún vecino utilizable. No se salta por encima de una laguna, un 999 o un fin de línea. Se conservan las repeticiones. Para cada candidato con 20 o más ejemplos de entrenamiento se estima la frecuencia del vecino izquierdo y del derecho por separado, con 0,5 añadido por tipo. Se suman logaritmos sin prior de frecuencia. Si hay empate en el corte, se reparte el crédito. El azar es 3 dividido por el número de candidatos de cada prueba.

En la prueba principal se retira del entrenamiento toda la pieza, incluidas ambas caras. En la comparación mezclada se retiran los ejemplos del centro evaluado y se conservan los vecinos como datos observados, incluso si están repetidos. Se extraen hasta 100 muestras sin reemplazo dentro de cada sorteo, una sola cuando solo hay una combinación. Se promedia primero por pieza dentro del tipo y después entre tipos. Los sorteos no multiplican los testimonios.

## Alcance para 013, 110 y 200

En D1, conservando H y G y retirando P, Q, K, hay 11 centros 013, 3 centros 110 y 167 centros 200. En las cuatro combinaciones D1/D2 con H o P quedan 11–12, 3–4 y 162–177 respectivamente. Ni 013 ni 110 alcanzan el mínimo de entrenamiento. La cifra de 200 solo se aplica cuando encabeza un grupo. No mide el 110 de 010.110 ni distingue 13 de V13.

Con dos ejemplos, la tasa en pieza reservada va de 8,77 a 10,55 % en las cuatro combinaciones. Los tipos son frecuentes por construcción. Una variante real podría depender además del escriba o de la fórmula. Ni una mala clasificación excluye que haya variantes ni un acierto identifica un nombre.

**Verificación** con Node desde la raíz mediante `node cotejo/recuperacion.js --verificar`. Se fija la semilla en el programa y se comprueba la matriz por su huella.
