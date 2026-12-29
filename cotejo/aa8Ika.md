# B490 · En Aa8 el candidato de la voz es *kahi*

29 de diciembre de 2026 · [Programa](aa8Ika.js) · [Repartos y controles](aa8Ika.json)

**El único 710 que queda en una línea recitada al retirar Aa7 está codificado como 700 en el impreso.** La palabra *ika* de esa zona corresponde mejor al grupo con 730. En el sitio discutido encaja *kahi*, nombre de un atún en el [diccionario de Englert](https://www.kohaumotu.org/Rongorongo/Dictionary/k.html). Esto amplía el indicio de vocabulario de peces, sin fijar la lectura de 710.

## Diferencia entre fuentes

La [transcripción digital](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) en G16 de Aa8 conserva 010y.710 entre 025a.009:005t y 053a. [Barthel 1958, p. 45, Aa8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=55) imprime 10.700 antes de 53. Las dos matrices normalizadas empleadas en la prueba oral dan 10.710. No son dos comprobaciones independientes de la clasificación.

| G en Aa8 | Grupo numérico | Segmento del [recitado](https://www.kohaumotu.org/rongorongo_org/metoro/aa08.html) | Función en la prueba |
|---:|---|---|---|
| 11 | 053 | W13, *ua roa* | Referencia izquierda |
| 12 | 730 | W14, *e ika vero tai* | Palabra reservada para evaluar |
| 13 | 007 | W15, *Rei* | Referencia |
| 14–15 | 056 y 025.009.005 | W16–18, final *i te ragi* | Se exige W18 en G15 |
| 16 | 010.710 | W19, *kua hua ko te kahi* | Palabra reservada para evaluar |
| 17 | 053 | W20, *ua roa* | Referencia derecha |

Se mantiene el bloque comprendido entre las dos figuras 053 y las dos expresiones *ua roa*. De G11 a G17 se distribuyen en orden los ocho segmentos W13–20, conservando las cuatro referencias de la tabla. No se usan las palabras de W14 ni W19 como condición para aceptar un reparto.

- Si cada grupo recibe uno o dos segmentos, hay tres repartos. En los tres, W14 cae en G12 y W19 en G16. Al retirar por turno una referencia, dentro de los mismos límites, G16 nunca recibe *ika*. Al retirar la de G15 solo cuatro de cinco soluciones le dan *kahi*.
- Si se permite que haya grupos sin voz, quedan 25 repartos con las cuatro referencias. Solo diez vinculan G16 con *kahi*. Ninguno le da W14. La separación entre el *ika* y G16 depende en parte de los límites propuestos y de las anclas intermedias.

## Comprobación externa de las referencias

Fuera de Aa8 se mide la cercanía de los grupos exactos a finales de segmento con las palabras indicadas, a dos segmentos del centro proporcional. En D1 y D2 el 007 simple queda cerca de *Rei* en 25/38 casos, frente a una media de 5,03 al girar las posiciones en cada línea. El grupo 025.009.005 da 6/8 y 8/8 con *ragi* frente a 2,86. Para 053 y *ua roa* solo se observan 2/24 y 2/23 frente a 0,36. Este último apoyo es escaso. El control admite reutilizar una palabra y no sustituye al emparejamiento de [B489](vozIka.md).

El análisis es retrospectivo. [R097](../mamari/vecinosAa8.md) investigaba una zona posterior de la línea. La prueba actual no asigna una palabra al componente 010 ni equipara *ika*, *kahi* y 730 de forma general.

Ejecutar `node cotejo/aa8Ika.js DATOS --verificar` con el directorio que contiene tablets.json.