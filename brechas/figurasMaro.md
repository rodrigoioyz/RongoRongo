# B827 · Una persona y un ave con el mismo apéndice en Aruku Kurenga

31 de diciembre de 2026 · [Código](figurasMaro.cjs) · [Los tres pares gráficos](figurasMaro.tsv) · [Todos los candidatos orales](vozFigurasMaro.tsv) · [Problema de Bv3](reparto3.md)

El otro lugar de T con 003 seguido inmediatamente por 405 es especialmente útil. En Bv12#21–22 se suceden **202.3 y 405.3**. En el dibujo las dos figuras llevan un brazo hacia un elemento colgante. Se busca su posición oral por las figuras, dejando fuera la palabra *maro*.

| Figura | Identificación RRC | Segmento de la figura | Segmento siguiente |
|---|---|---|---|
| [Bb12-022](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-022.png) | 200.62.3 | W29 · *ki te tagata* | W30 · *hahaú i to maro* |
| [Bb12-023](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb12-023.png) | 600.62.3 | W31 · *ka rere te manu* | W32 · *hahaú i te maro* |

Lectura de la fuente [Barthel, B XXII, p. 180](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13), también [transcrita por línea](https://kohaumotu.org/rongorongo_org/metoro/bv12.html). W cuenta segmentos en el recitado de M22 corregido. Las dos versiones documentales proceden del mismo recitado de Metoro.

## Qué pudo haber salido distinto

En RRC se retira un 003 terminal con su posible letra antes de comparar. Se exigen dos grupos consecutivos en la misma línea, uno con cuerpo 200 y otro con 600, en cualquier orden, y exactamente el mismo resto no vacío. En la voz se buscan *tagata* (28) y *manu* (40) en el orden correspondiente, con separaciones de uno, dos y tres segmentos. Se conservan todas las opciones de la línea. Se puntúa solo después si cada segmento siguiente contiene el código 76.

- En Bv12 hay una única pareja a distancia dos, la de la tabla. Es la distancia esperable si cada figura y su apéndice ocupan dos segmentos. No hay pareja a distancia uno. A distancia tres existe W4/W7 y falla en ambos términos.
- En Br5, [Ba5-011](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba5-011.png) y [Ba5-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Ba5-012.png) tienen 200.63 y 600.63 sin tira terminal. Solo hay una opción a distancia tres y no aparece *maro* en ninguno de los dos segmentos siguientes. En Aa3, 600.7 y 200.7 dan seis opciones en el conjunto de distancias. Ninguna tiene *maro* en los lugares comparados. Son controles con otros apéndices y no equivalen a una variante mínima del mismo pasaje.

## Qué significa y qué no resuelve

En estos dos casos el cuerpo cambia y el predicado oral se repite con *to* en un caso y *te* en el otro. Por tanto, **la presencia de 003 no distingue esas dos formas**. El contexto es compatible con la interpretación de *hahaú* como acción de atar o sujetar. Véase [Valério, discusión de hau y hahau a propósito de 059](https://doi.org/10.1093/oso/9780198908746.003.0011). Esa discusión léxica no autoriza a identificar 059 aquí ni a traducir automáticamente el brazo como verbo.

El contraste aislado todavía deja tres candidatos gráficos para explicar la frase repetida, 062, 003 o la combinación. La referencia a *maro* podría ser una descripción del objeto dibujado. Para separarlos conviene mirar los 003 de la misma línea **sin 062**, situándolos por un motivo distinto de la persona y el ave. El alineamiento se propuso después de observar el recitado. No constituye un test ciego ni una nueva ocurrencia de 206.074.

Reproducir con `node brechas/figurasMaro.cjs cotejo --verificar`.
