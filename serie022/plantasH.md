# R219 · Las listas de plantas de Santiago Grande y la serie de 022

24 de diciembre de 2026 · [Programa](plantasH.js) · [Resultados](cotejoPlantas.json) · [Tramo de R199](intervalos.md) · [La fórmula común](formulaTaros.md)

**Los pasajes están en caras distintas de H.** La comparación de Davletshin con el Manuscrito E remite al verso, línea 11. La enumeración que estudiamos comienza en el recto, línea 5, y continúa en la 6. Esta referencia bibliográfica no identifica 022 como el numeral «uno».

## Cómo se identifica el pasaje

[Davletshin (2022, fig. 6b y pp. 203–204)](https://doi.org/10.15286/jps.131.2.185-220) describe una lista con una ramita y otra con un creciente. Compara ese par con las dos enumeraciones de plantas del Manuscrito E recogidas por Barthel (1974, pp. 359–360, citado por Davletshin). La mención del numeral pertenece a la segunda lista del relato. La comparación es de estructura y temática. No ofrece una equivalencia signo por palabra. En su nota 12 el autor también cuestiona que la ramita funcione como determinativo vegetal general.

El dato que resuelve la ubicación está en [Davletshin (2012b, fig. 1c y p. 251)](https://doi.org/10.15286/jps.121.3.243-274). En el [pie de la figura](https://www.researchgate.net/figure/B-Ca09-x-Cb14-x-Bv02-C-Two-lists-of-plants-from-the-Great-Santiago-Tablet-Verso-Line_fig2_287517735) y en el texto sitúa expresamente las dos listas en Hv11 y describe las mismas figuras introductorias. En 2012 las relaciona con tres formas intercaladas en el pasaje de Mamari. El propio autor ya había señalado esa semejanza.

Se cotejaron los dibujos y las transcripciones del CEIPP de [Hr5](https://kohaumotu.org/rongorongo_org/h/hr05.html), [Hr6](https://kohaumotu.org/rongorongo_org/h/hr06.html) y [Hv11](https://kohaumotu.org/rongorongo_org/h/hv11.html). Se verificó la ubicación por los textos y pies de figura. El detalle de las ligaduras de la figura 6b no se pudo cotejar visualmente contra su original. Las dos ventanas del verso que siguen son recortes de trabajo del catálogo.

## El control que distingue los pasajes

| Lugar | D1 | D2 | Ficha ilustrada |
|---|---|---|---|
| Inicio de la serie del recto | Hr5 G48–50 | Ha5 G48–50 | `554 015a 022bfy` |
| Pares 015 022 del recto | 3 en Hr5 y 3 en Hr6 | 3 en Ha5 y 5 en Ha6 | En la parte erosionada de Hr6 hay dos 022cf con interrogante |
| Grupos con 022 en la línea del verso | Hv11 G2, G18, G31, G32 | Hb11 G2, G18, G32, G33 | `022bf`, `022` y dos `022bf` seguidos |
| Componentes 015 en esa línea del verso | 0 | 0 | Ninguno consignado |

En las dos ediciones, los cuatro 022 del verso tienen por contextos `? 022 054`, `093 022 093` y `062.067 022 022 607`. En el corpus por líneas se cuentan 20 pares consecutivos 015 022 en D1 y 22 en D2. Todos están en el tramo correspondiente de H, P y Q. Se cuentan componentes aunque compartan grupo. El resultado excluye una repetición literal del mismo par en Hv11, incluso leyendo en sentido inverso. Las lagunas no se rellenan. Tahua usa 022 solo, razón para no generalizar la necesidad de 015 a todas las posibles enumeraciones.

## Dos ventanas que conviene mantener separadas

| Segmento visible | D1 | D2 |
|---|---|---|
| Cuatro 068 | G21–27 · `068 / 030.068 / 035.043 / 068 / 144 / 068 / 059.005` | G21–28 · `068 / 030 / 068 / 043.034 / 068 / 144 / 068 / 005.059` |
| Arcos consecutivos | G39–43 · `048.042 / 011.042 / 041.074 / 040.062 / 040` | G40–44 · `042.048 / 042.011 / 041.074 / 040.062 / 040` |

El punto reúne componentes. La barra separa grupos. La primera ventana contiene 005 y 059, también presentes por separado en los intervalos cerrados del recto de H. La segunda no comparte ningún código con esos intervalos. La comparación pierde las variantes alfabéticas y se limita al tramo recuperado. No se equiparan automáticamente 040, 041 y 042, ni se presupone la lectura de 068.

El segundo tramo incluye precisamente el grupo [041.074bf ya estudiado en relación con Mamari](../mamari/tresHua.md). Esta propuesta vegetal es una interpretación alternativa que obliga a cuidar la segmentación antes de trasladar a Hv11 el nombre de una noche lunar. La especie, el valor fonético y el significado de la secuencia siguen abiertos.

Ejecutar `node serie022/plantasH.js`. Las posiciones de grupo comienzan en uno. La inspección abarca toda Hv11 para no depender del límite que se adopte para cada lista.
