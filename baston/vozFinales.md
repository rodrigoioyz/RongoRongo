# Tres palabras, cuatro familias de dibujos y un control

**B376–B378 · 28 de diciembre de 2026** · [Criterios y limitaciones](planVozFinales.md) · [Programa](vozFinales.js) · [Resultados completos](vozFinales.json)

## B376 · ¿Cuánto cambia la coincidencia si movemos las palabras dentro de la misma línea?

Se conservaron las 83 líneas y la capa principal de [B333](notasRecitado.md). Se proyectó cada grupo al segmento 1 + piso((G − 0,5) × segmentos / grupos). Se compararon tres palabras propuestas en el estudio de los signos. Se cuenta cada grupo una vez aunque encuentre varios segmentos con esa palabra. Para obtener la referencia se desplaza circularmente la secuencia completa de voz por todas sus posiciones, de forma independiente en cada línea. Se conservan oscilaciones de frecuencia y grupos de palabras. La ventana real nunca pasa al renglón siguiente ni vuelve a su comienzo. Se combinan exactamente las distribuciones de las líneas mediante convolución. El valor `cola` es la fracción teórica de esos desplazamientos que alcanza o supera el recuento, con redondeo a siete cifras significativas.

| Signo aislado y palabra | Mismo segmento D1 / D2 | Mismo segmento o vecino inmediato D1 / D2 | Media de desplazamientos con un vecino D1 / D2 |
|---|---:|---:|---:|
| V13 con *henua* | 1/3 · 0/3 | 2/3 · 1/3 | 0,80 · 0,80 |
| 27 con *haga* | 5/13 · 4/13 | **7/13 · 7/13** | 2,00 · 2,00 |
| 110 | Sin casos | Sin casos | — |
| 200 con *tagata* | 1/15 · 2/17 | 3/15 · 5/17 | 3,20 · 3,51 |
| 300 con *tagata* | 2/14 · 2/16 | 7/14 · 6/16 | 4,94 · 5,25 |

Las hipótesis proceden de [Barthel, pp. 202–206](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=34) y de observaciones anteriores. Los códigos orales 43, 28 y 6 corresponden a *haga*, *tagata* y *henua*, respectivamente. Se pueden comprobar en [Cb6](https://www.kohaumotu.org/rongorongo_org/metoro/cb06.html), [Ca1](https://kohaumotu.org/rongorongo_org/metoro/ca01.html) y [Ev2](https://www.kohaumotu.org/rongorongo_org/metoro/ev02.html). Los números del vocabulario oral y del inventario gráfico no son intercambiables.

## B377 · Dónde se concentra 27

La coincidencia de 27 suelto con *haga* a distancia máxima de uno da 0,000587 en las dos matrices bajo el control descrito. El denominador incluye las tres apariciones de Tahua en líneas sin esa palabra. En Aruku Kurenga hay cuatro de siete, en Mamari dos de dos y en Keiti una de una. Para Tahua se obtienen cero de tres, también cero bajo cada desplazamiento. Los dos análisis usan los mismos recitados. El tamaño del radio, las palabras y los signos investigados son varias comparaciones. La cifra describe el control elegido, no la probabilidad de haber descifrado 27.

En D1 la asignación directa de 27 da *haga* en Bv5 W16 y W44, Bv6 W29, Cb6 W1 y Cb7 W18. En D2 se pierde la coincidencia directa de Cb7, que sigue a distancia de uno. En los diez grupos compuestos con 27, la coincidencia directa da uno y dos respectivamente. Al admitir un vecino se llega a cinco y cuatro. Se necesita comprobar si pesan en especial unas pocas fórmulas.

## B378 · Dónde se pierde la distinción

A dos segmentos de distancia V13 da tres de tres con *henua*, frente a una media de 1,17 y cola de 0,055. Los 13 de la lista carecen de voz. En los recitados el 13 sin V solo está en compuestos. Las dos apariciones contiguas de Cb2 en D1 se reducen a una en D2. No hay una comparación oral de 13 y 27 en el mismo marco.

Para 200 aislado, *tagata* no muestra una concentración estable por encima de la referencia. En los compuestos con 200 a distancia de uno hay 19/47 y 21/45, frente a medias de 15,26 y 14,95. El control de 300 compuesto también da 16/48 y 22/45 frente a 15,06 y 14,31. La lectura de una figura humana no permite decidir si identifica a una persona particular. Las diferencias entre ediciones no se suman como observaciones adicionales.

El JSON conserva los seis recuentos por cada palabra y forma de grupo, los sitios con su centro oral, las capas D1 y D2 y la prueba auxiliar sin Ev6. Se regenera con `node baston/vozFinales.js I.csv tablets.json --verificar`.

**Dos pruebas que surgen del recuento.** Aparecen *tere* y *rave* después de *haga*, a veces con *o* entre ambos. Se buscarán los dos patrones en toda la voz, sin elegir una tablilla, y se compararán con el resto de *haga* y con *tere* o *rave* sin *haga*. Verificar también 26 y 142 como controles de 27. En los demás renglones, 10 coincide varias veces con *huki*. Hay que separar 10 de los posibles efectos de 2 y 65 antes de interpretar el 110 de Ev6.
