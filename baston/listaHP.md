# La lista de H y P conserva 070 al inicio y alterna 048 dentro de las entradas

**B61 · 27 de diciembre de 2026** · [Predicción B60](figurasExternas.md) · [Código](listaHP.js) · [Datos sin completar lagunas](listaHP.json)

**070 abre la primera entrada en las dos versiones. El 048 de la sexta coincide en la matriz, pero el signo siguiente cambia y hay un conflicto con el impreso. Los dos 430 de H preceden al comienzo de la lista.** La lectura marina es una propuesta publicada. No se presupone que cada elemento sea un animal ni que el contenido esté traducido.

## Cómo se limita el intervalo

[Davletshin, 2022, pp. 211–212, fig. 10](https://doi.org/10.15286/jps.131.2.185-220) delimita Hv9:17–53 y Pv10:29–Pv11:1. El mismo autor ya describía el patrón en [2017, fig. 10 y discusión posterior de los colores](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/522/385#page=34), hasta las últimas introducciones. Cuenta como una propuesta. La repetición de dos signos alternantes en la segunda entrada y el salto de línea final permiten situar el pasaje sin escoger por 070 o 048.

Hay siete comienzos **011.010** en H y solo seis exactos en P. En P g46 se conserva **001.010**, justo después de 019 y antes de 309, también presente en H. Su posición como quinta introducción es una inferencia. Incluso si se la descarta, las posiciones primera y penúltima se reconocen por los extremos de la serie. Se informa el contenido tras cada marca en D2. Los números de grupo se cuentan desde 1.

| Entrada | H, grupo de marca | Contenido de H | P, grupo de marca | Contenido de P |
|---|---:|---|---:|---|
| 1 | 17 | **070** 066 600 670 | 29 | **070** 670 |
| 2 | 22 | 790 001 790 001 040 **048** 005 | 32 | 730 001 730 001 040 098 |
| 3 | 30 | 022 022 | 39 | 022 022 |
| 4 | 33 | 301 **048** 017 **048** 019 | 42 | 356.076 017 019 |
| 5 | 39 | 381 381 309 054 381 068 381 600 | 46, distinta | 309 054 380 054 401 |
| 6 | 48 | **048** 021 | 52 | **048** 017 |
| 7 | 51 | 230 324.711.711 | 55 | 230 y 324.711 en la línea siguiente |

En D1 la quinta tiene lagunas y el contenido de la séptima en P es ilegible. La primera y la sexta conservan las mismas cifras que en D2. No aparece 280, 400, 430, 630, 047 ni 049 dentro del intervalo en ninguna edición. Los 430 de H están en g7 y g10. H y P son una familia, D1 y D2 no suman testigos.

## ¿Se está nombrando un pulpo?

- B37 ya conocía el 017 de la cuarta entrada y el desacuerdo 021/017 en la sexta. El avance es situar **todos los 048 y 070 respecto de las siete entradas definidas por otro investigador**, comprobar los rivales y reconocer el 001.010 divergente.
- La cuarta conserva el orden 017, 019 con dos 048 en H y ninguno explícito en P. La primera conserva 070 y 670, con dos signos de más en H. No se atribuye a P una omisión deliberada, ni se da por hecho que 356.076 codifique lo que falta.
- La sexta satisface la condición posicional mínima solo en las matrices. En [Barthel, p. 69](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=79) H presenta 048 seguido de 102f. La fila sinóptica de P contiene la notación D596 junto a 017. Se deja pendiente la comparación de trazados. No se normaliza 102f a 021 o 017.
- En la figura 4c del artículo, utilizada aquí **solo para identificar qué interpreta el autor**, las categorías marinas corresponden a los elementos que cambian después de la figura repetida. [Barthel, ejemplo b de las series de elemento constante](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) da 320.048 ante 017, 019 y 102f en Bv7. B no se incluye en el recuento externo. Si esa correspondencia es correcta, identificar automáticamente el elemento compartido 048 con un animal determinado confunde dos lugares diferentes de la construcción.

**Límite de la independencia.** El pasaje de H/P es exterior al recitado. La interpretación marina de Davletshin se apoya también en el parecido de las figuras de las tablillas A y B y en la presencia de la supuesta concha. Argumentar que 070 es concha porque figura en una lista declarada marina en parte por esa misma concha sería circular. La lista tampoco ofrece las palabras *vai* o *heke*. Se necesitan pruebas externas al dibujo y a la selección temática.

Desde la raíz, ejecutar `node baston/listaHP.js --verificar`.