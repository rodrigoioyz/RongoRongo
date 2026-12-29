# Misma secuencia, voces interiores diferentes

**B225 · 28 de diciembre de 2026** · [Regla anterior a la comparación](planInteriores.md) · [Programa](interioresMetoro.js) · [Pares y exclusiones](interioresMetoro.json)

El método deja **muy pocos casos**. Entre las 83 líneas se repiten 13 ventanas numéricas de tres a siete grupos con extremos elegibles en D1 y 14 en D2, contando cada tipo que aparece una sola vez por línea en al menos dos renglones. Al exigir una sola colocación oral por línea y ventana, quedan seis pares de casos en cada edición, correspondientes a cinco parejas distintas de renglones. Ningún par enfrenta dos tablillas diferentes y ninguno de los interiores seleccionados contiene 090. La prueba sirve para examinar el comportamiento de la voz, con un alcance local.

## Qué queda tras exigir las letras del catálogo

En las dos matrices pasan los mismos pares. Solo quedan dos fórmulas con coincidencia literal de la variante en [el inventario de signos](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Se verificó la posibilidad de reconocer el texto en uno u otro sentido. Cuando no se puede recuperar una forma inequívoca no se da por idéntica. Las letras de variante son una codificación del dibujo y no agotan los detalles del surco.

| Secuencia en el sentido recitado | Lugar | Interior oral según el reparto |
|---|---|---|
| 700 – 001 – 005j | Aa3, W16 | *ko te henua* |
| 700 – 001 – 005j | Aa4, W48 | *i te henua* |
| 700 – 001 – 005j | Ab4, W97 | *ma te horo* |
| 007 – 001 – 002 | Ev3, W47 | *te henua* |
| 007 – 001 – 002 | Ev5, W37 | *henua* |

En Tahua se requieren *ika* y *hau tea*, separados por un segmento libre. En Keiti, *Rei* y *maitaki*. En los cinco puestos se identifica el mismo número **001**. Las cuatro menciones de *henua* no son literalmente iguales. En [Ab4, última parte de la p. 183](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=15) la voz interior es *horo*. Se conserva esa forma, código 513, sin enmendarla por analogía. [Aa3](https://kohaumotu.org/rongorongo_org/metoro/aa03.html) · [Aa4](https://kohaumotu.org/rongorongo_org/metoro/aa04.html) · [Ev3](https://kohaumotu.org/rongorongo_org/metoro/ev03.html) · [Ev5](https://kohaumotu.org/rongorongo_org/metoro/ev05.html).

Entre las cuatro comparaciones con letras iguales, ninguna conserva íntegro el interior. Dos conservan *henua* y dos, las que incluyen el único Ab4, solo comparten *te*. Por eso el resultado depende de una sola divergencia léxica y los pares no son independientes. En Aa5 y Ab7 se recuperaron además 002d – 046 – 002d frente a 002a – 046 – 002a y 007 – 208 – 007 frente a 007 – 208f – 007. La selección por pareja de líneas conserva el primer caso. Ninguno pasa la comprobación literal.

**Alcance.** Un mismo dibujo con los mismos vecinos admite más de una expresión en el registro. La conservación del nombre con partículas distintas es compatible con expansión oral, abreviación escrita o sintaxis del contexto mayor. No basta para determinar si la voz era descripción o lectura. La prueba presupone que cada segmento interno corresponde a un grupo. Una omisión compensada puede deshacerlo.

Desde la raíz, `node baston/interioresMetoro.js tablets.json --verificar` con el [archivo de B195](flancos.md#cómo-repetirlo). La lista de códigos omitidos al evaluar coincidencias parciales figura en el JSON. En los dos marcos literales solo afecta a *te*. Esta comparación usa las distancias del plan y no impone una glosa para 001.
