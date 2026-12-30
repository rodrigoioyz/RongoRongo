# B640 · Seis contrastes gráficos reconocibles al cambiar de pieza y dibujante

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

Con el [criterio fijado en B636](planImagen.md), **seis de 35 contrastes** superan la corrección de Holm al 5 % y presentan un orden favorable en ambos sentidos. Otras 387 formas con sufijo no ofrecen el reparto de ejemplos requerido. Las etiquetas sirven para construir y evaluar las clases. La puntuación solo recibe el contorno. En cada comparación se entrena en una pieza y se evalúa en otra diferente con la otra serie de dibujos.

| Forma comparada con su base | Piezas | Barthel → Fischer | Fischer → Barthel | Media | Cola ajustada |
|---|---|---:|---:|---:|---:|
| 001t | A, B, C, E | 0,8246 | 0,8903 | 0,8574 | 0,0070 |
| 022f | A, B, C, E | 0,7984 | 0,7536 | 0,7760 | 0,0070 |
| 063y | D, E | 1,0000 | 0,9464 | 0,9732 | 0,0192 |
| 306s | A, B | 0,9792 | 1,0000 | 0,9896 | 0,0070 |
| 380y | B, E | 0,8695 | 0,7919 | 0,8307 | 0,0192 |
| 700x | A, C | 1,0000 | 0,9762 | 0,9881 | 0,0192 |

La AUC es la proporción de pares variante/base en que la variante recibe mayor puntuación, con medio punto por empate. 0,5 es la referencia aleatoria. Para todos los contrastes la media descriptiva es 0,7213. Solo 11 contrastes ofrecen al menos dos ejemplos por forma en dos piezas y 20 permiten analizar formas aisladas. Las pruebas principales se basan en 4.999 permutaciones por contraste, con los dos dibujos de cada lugar unidos durante la permutación. Las repeticiones textuales dentro de cada pieza pueden limitar la intercambiabilidad de las etiquetas.

## Qué sobrevive a los controles

**022f** es el único de los ocho de B637 que también supera esta prueba visual. Tiene 76 casos de 022 y 32 de 022f en las cuatro piezas comparables. De 24 combinaciones ordenadas de pieza y dibujante, 22 dan más de 0,5. Las dos desfavorables son A hacia B con b como aprendizaje y B hacia A con f como aprendizaje. Solo con grupos aislados la media es 0,7873. Se conserva la distinción gráfica en el conjunto, con errores concretos.

De los seis destacados, 001t, 022f y 306s admiten la prueba en grupos simples. En 700x hay un único ejemplo con x en A y tres en C. Los valores altos para y o x pueden reflejar la orientación que precisamente codifica la letra. En 001t la posición vertical de la caja se eliminó al centrarla, de modo que se reconocen rasgos asociados del contorno y no la altura original del signo sobre la línea.

Como control posterior se excluyen Er02-001 y Er02-002 por la [advertencia de segmentación de Spaelti](https://kohaumotu.org/blog/category/corrections/). La AUC de 063y pasa de 0,9732 a 0,9815. Las otras cinco destacadas conservan su AUC. No se usó esta exclusión para elegir resultados.

## Resultados que impiden generalizar

- **522f** obtiene 0,3393 en C y D. En cada una solo hay un 522 sin sufijo. La muestra es insuficiente para atribuir un papel a la variante. No se puede deducir rango, un personaje ni un título.
- 073f, 074f y 430y pasan la distribución estricta de B637 y aquí no superan el criterio de imagen. 700f carece de dos piezas con ambas clases en estos seis XML. Se conserva la distinción entre un resultado desfavorable y una prueba imposible.
- Los dibujos comparten selección y rótulos editoriales. El resultado reconoce formas de catálogo. No decide si dos formas escriben la misma unidad, dos palabras diferentes o una diferencia condicionada por su entorno.

[Programa](imagen.cjs) · [Todos los contrastes y pares ordenados](imagen.json) · [Identificadores de las formas evaluadas](dibujos.tsv) · [Huellas y extracción](trazos.cjs)
