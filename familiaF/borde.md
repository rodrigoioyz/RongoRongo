# B664 · El borde local distingue mejor los dos diseños de 073

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

En la muestra de B645, al comparar el número máximo de salientes en un borde entre casos del mismo objeto y base, las formas con f superan a las lisas en **31 de 33 bases** en ambas series (media mayor que 0,5, empates con medio punto). Quedan fuera 523 y 742. El promedio entre bases es 0,881 para Barthel y 0,928 para Fischer. La sensibilidad al umbral importa. Con el corte más bajo se obtienen 28 bases y con el más alto 25. Se está caracterizando cómo se asigna una marca gráfica, con casos conocidos. Estos recuentos no miden la precisión de una traducción.

Exigir dos salientes en al menos un mismo borde de los dos dibujos detecta 156/159 marcados y señala también **184/652 lisos**. El umbral binario confunde rasgos propios de la figura con incisiones adicionales. El recuento relativo dentro de cada base es más útil. Las cuatro columnas de cada vector B y F de la [tabla](borde.tsv) corresponden a arriba, abajo, izquierda y derecha en las coordenadas del dibujo.

## El 073 que parecía indistinguible por el perímetro

|Lugar|Barthel, izquierda y derecha|Fischer, izquierda y derecha|
|---|---|---|
|Br02-011|2 y 5|5 y 8|
|Br02-045|4 y 6|6 y 7|
|Bv12-037|4 y 5|5 y 4|
|Ca10-004|5 y 5|3 y 5|

Los cuatro casos con f tienen salientes en ambos costados. El máximo por lado los ordena por encima de los seis lisos de las mismas piezas y también de los 16 lisos al incluir A, D y E. La comparación da 1 en las dos series, frente a 0,5 para la razón de perímetros de B645 en B y C. Los tres umbrales dan la misma ordenación de 073. La regla binaria da un falso positivo en Ca02-017, solo a la derecha. El material de 073f se concentra en dos piezas y las figuras ya se habían visto. En particular, el recuento no equivale al número exacto de incisiones en madera.

## ¿Se evita la unión por falta de espacio?

La correlación de rangos entre el aumento proporcional de ancho y la diferencia de unión para 30 bases es −0,137 y −0,124. Al limitar ambas variables a las piezas compartidas por base cambia a −0,405 y −0,286. La dirección es compatible con la hipótesis, pero cambia apreciablemente con la selección. Las dimensiones de un dibujo ya terminado incluyen los propios salientes y no reconstruyen el hueco inicial.

[Programa](borde.cjs) · [Sensibilidad, rangos y los 20 lugares de 073](borde.json) · [Visor anterior para reproducir la inspección](../variantes/visor.md).
