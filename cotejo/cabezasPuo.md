# B565 · Seis menciones conjuntas de *puo* y *pouo* junto a cabezas de la serie 500

29 de diciembre de 2026 · [Programa](cabezasPuo.js) · [Datos y prueba inversa](cabezasPuo.json) · [Control de 069](control069.md)

**Los seis segmentos donde Metoro dice tanto *puo* como *pouo* tienen a un grupo de distancia o menos una figura de la serie 500.** Los seis están repartidos entre las cuatro tablillas recitadas. En sentido inverso, solo seis de 130 grupos de esa serie en D1 y seis de 128 en D2 quedan cerca de la pareja oral. Es una pista sobre lo que Metoro escogía describir. No es un valor general de la centena.

## Todos los casos

| Línea y voz | Núcleo de la recitación | D1, centro → grupo | D2, centro → grupo | Grupo próximo |
|---|---|---|---|---|
| Bv4 W26 | *tagata puo pouo* | 20 → 20 | 20 → 20 | 574.003 |
| Aa6 W85 | *ahine puo i te pouo* | 83 → 84 | 82 → 83 | 524 |
| Cb14 W5 | *kua puo te pouo* | 5 → 5 | 5 → 5 | 530.070 |
| Ca13 W22 | *tagata puo pouo* | 18 → 18 | 19 → 19 | 520 |
| Er3 W28 | *manu puo pouo* | 24 → 24 | 23 → 22 | 562 |
| Ev7 W45 | *tagata puo pouo* | 43 → 43 | 44 → 44 | 566 |

Son seis variantes gráficas. La frase con *tagata* aparece ante 574, 520 y 566, que no tienen la misma mano. *Manu* y *ahine* impiden reducir todas las descripciones a una misma clase de persona. Las cifras del centro proceden de una proyección, no de una traducción palabra por palabra. Ev7 se numera en sentido oral. En el registro gráfico de Barthel, 566s figura al comienzo de esa línea.

## Qué tan específica es la asociación

Se tomaron los 4221 segmentos conservados por la capa principal de las 83 líneas. Se buscaron 196 (*puo*) y 287 (*pouo*) en el mismo segmento W, sin exigir adyacencia. Para la fila de índice j contado desde cero se estimó 1 + piso((j+0,5) × grupos / segmentos) en su línea. La ventana no cruza bordes de línea. Un grupo cuenta una vez aun cuando incluya más de un componente.

| Resultado por segmento | D1 | D2 |
|---|---:|---:|
| Algún 500–599 en el centro | 5 de 6 | 4 de 6 |
| A un grupo o menos | 6 de 6 | 6 de 6 |
| Coincidencias esperadas a esa distancia al mover el recitado dentro de cada línea | 0,756 | 0,753 |
| Con 200–299 en la misma ventana | 3 de 6 | 2 de 6 |
| Con 300–399 o con 400–499 | 0 de 6 | 0 de 6 |
| Con 600–699 | 1 de 6 | 1 de 6 |

El valor esperado es la suma de la proporción de ubicaciones W de cada línea que cumplen la condición si la mención se coloca en cualquiera de ellas por igual. Conserva el número de figuras de la línea. No controla la elección, tras ver los datos, del vocabulario, la familia ni el margen. No se interpreta como significación estadística.

- Si se exigen palabras **contiguas**, se conservan cuatro casos y los cuatro siguen dentro de un grupo en ambas matrices.
- Si se deja fuera Er3 por la distinta puntuación de [otra edición](https://www.kohaumotu.org/rongorongo_org/metoro/er03.html), quedan cinco de cinco. Se retiró el pasaje completo para esta comprobación.
- Con *puo* sin *pouo* se obtienen tres de seis en D1 y cuatro de seis en D2. Con *poo pouo*, escrito de otra forma, solo uno de tres en ambas. Mantener separados los vocablos cambia la conclusión.
- El recuento inverso desde cada grupo hacia la voz da seis coincidencias a un segmento o menos sobre 130 y 128. Hay 3736 y 3724 grupos, respectivamente. [B05](../baston/voz530.md) ya mostró la dificultad de obtener una palabra constante desde 530. Se mantiene ese resultado.

## Interpretación

[Barthel, pp. 40–42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=50) distingue las formas de cabeza en la centena 500. [Valério, cap. 10, nota 22](https://academic.oup.com/book/58672/chapter/485388496) relaciona específicamente 522f y 526 con una expresión sobre llevar un tocado en Cb13 y Er4. Ninguna de esas dos líneas está entre las seis de la tabla. Son un antecedente para preguntar por las cabezas, no seis identificaciones lingüísticas independientes.

[Barthel, recitados de las cuatro piezas, pp. 169–199](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) · [Preparación del recitado](../baston/notasRecitado.md). Los códigos de palabras representan la transcripción recibida. Se cuentan aciertos en cada versión por separado.

Ejecutar `node cotejo/cabezasPuo.js --verificar`. El JSON distingue los segmentos que incluyen las dos palabras, los que solo conservan una y la escritura *poo*. Se guardan también todas las posiciones de la centena 500, incluidas las que no devuelven ninguna de ellas.
