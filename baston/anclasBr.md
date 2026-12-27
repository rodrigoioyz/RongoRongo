# Un mismo 017 frente a tres formas en Aruku Kurenga

**B34 · 27 de diciembre de 2026** · [Índice](README.md) · [Contraste principal B32](koti.md)

**Hallazgo exploratorio.** En Br2 se puede localizar dos veces el mismo trío sin mirar su primer signo. En Br1 el caso que cruzaba 017 con *koti* también se recupera utilizando los vecinos. Son razones para mantener abierta una familia de expresiones alrededor de 017 y descartar por ahora la regla rígida que lo traduciría siempre *kotia*. Se escogieron estas anclas al examinar los ejemplos, por lo que no constituyen una prueba ciega.

## Br2, los dos finales iguales

En las 83 líneas de O se buscaron todos los finales de dos grupos simples 022 – 430 y, como control, 022 – 048. En la voz se localizaron dos segmentos consecutivos con *vero* y *moa*, en ese orden. Se exigió espacio para un elemento anterior. Se consultó solo entonces ese elemento en los resultados del programa. La única línea que aparece por cualquiera de las dos vías es Br2. Hay dos resultados por vía, ambos con 430 en la grafía. Se emparejan por orden, sin medir distancia proporcional.

| Inicio D1 / D2 | Trío gráfico | Segmentos de O | Palabras relevantes, una por segmento |
|---|---|---|---|
| 22 / 22 | 017 – 022 – 430 | 25–27 | **kokoti** · vero · moa |
| 37 / 38 | 017 – 022 – 430 | 42–44 | **kotia** · vero · moa |

El [impreso gráfico de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) presenta ambos tríos. En el [recitado web de Br2](https://kohaumotu.org/rongorongo_org/metoro/br02.html) los comienzos correspondientes son 24 y 41. La página reúne en 9 dos segmentos que la matriz y el [impreso oral](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) separan. La discrepancia se conocía por [R115](../mamari/marcoBr2.md), que evaluaba *rere* junto a las aves con 059. Aquí se utiliza el segundo final 022 – 430, fuera de aquella serie. En M tampoco se localiza otro pasaje con 017 – 022 – 430 ni uno que termine en 048 tras los mismos dos signos.

La primera voz, *kokoti*, tiene código oral 73 y quedó deliberadamente fuera de B32. No se convierte en otro acierto de *kotia*. También aparece en Cb14, segmento 19, lejos del 017 de grupo 8. Eso impide volver universal la nueva asociación.

## Br1, el contraejemplo dentro de una repetición

Se fijan solo las posiciones 1, 3 y 5. En [Br1](https://kohaumotu.org/rongorongo_org/metoro/br01.html) hay una sola serie de tres 430 alternados y una sola serie paralela de tres menciones de *moa*. Las posiciones interiores quedan libres.

| Fuente | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| D1 grupos 38–42, D2 grupos 34–38 | 430 | 053 | 430 | **017** | 430 |
| O segmentos 32–36, palabras seleccionadas | moa | tuu | moa | **koti** | moa |

La cuarta posición contiene *koti* seguido de *iā*. El 017 está rodeado por 430 del mismo modo que ese segmento está rodeado por menciones de *moa*. La alternativa de que el cruce se deba solo al redondeo del centro pierde fuerza. Esto no decide si Metoro pronuncia una lectura, una descripción o una ampliación oral.

Hay tríos orales alternados de *moa* en Aa1 y Er6 sin el mismo patrón gráfico de 430 ni de 048. En Er2 el ensayo análogo con 203 y *toki* deja tres inicios orales posibles (18, 20 y 37). No es válido escoger 18 únicamente porque favorece la lectura esperada.

## Siguiente contraste fijado aquí

Ya se observaron en Er2 y Br3 los números de base X – 001 – X – 016 – X, y la repetición de *henua*. En Br3 se conocen las dos menciones contiguas de *oho*. Antes del barrido global se fija buscar en M todos los casos con una misma X legible, también en orden inverso y sustituyendo 016 por 017. En O, por las dos posiciones interiores exigir *henua* y por los tres extremos cualquier token común positivo distinto de *henua* que no figure en los dos interiores. Primero exigir cinco segmentos contiguos. Por separado, permitir en seis segmentos una sola repetición consecutiva del token de los extremos en el centro. Conservar todos los candidatos, incluidos los que no contienen *koti*. No elegir el ancla por favorecer el término. Ningún resultado de Er2 o Br3 contará como predicción nueva.

[Programa](anclasBr.js) · [Datos](anclasBr.json). Ejecutar `node baston/anclasBr.js --verificar`. En tres, p y q contienen el índice inicial desde 1 y el contenido recuperado. En cinco, a y b contienen los índices y ambos interiores. Los números orales 44, 46 y 87 corresponden a *moa*, *vero* y *toki*.
