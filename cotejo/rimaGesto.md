# B535 · La mención explícita de la mano en las otras tres líneas

29 de diciembre de 2026 · [Contraste de Keiti](keitiGesto.md) · [Programa](rimaGesto.js) · [Distancias y controles](rimaGesto.json)

La [expresión de tres palabras](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=12) *tagata rima oho* se repite cinco veces. [B502](marcos386.md) ya documentó el inventario. Esta vez se pregunta si aparece en una posición distinta dentro de la línea según la clase de la mano, sin exigir el cuerpo 386.

## Regla y controles

Dejar aparte Aa8 y Er5, que motivaron el contraste. Br7 contiene la expresión corta, sin *rima*, y no entra. Para cada segmento con *tagata*, calcular como centro 1 + piso((posición − 0,5) × grupos / segmentos). Buscar la menor distancia en grupos a una forma simple sin duda de [Barthel A.5 o A.6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12), añadiendo 006 o 064 como componentes. Repetir A.5 sin 006. La pertenencia se copia explícitamente del catálogo y no se infiere por la cifra final. Se omiten formas que requieran un sufijo no recuperable y números entre paréntesis.

| Lugar | W | A.5 con 006, distancia D1 / D2 | Candidato | A.6 con 064, distancia D1 / D2 |
|---|---:|---|---|---|
| Br8 | 39 | 0 / 0 | 069.006 | 11 / 11 |
| Bv2 | 29 | 2 / 2 | 006.074.326.077, dividido en dos grupos en D2 | 20 / 21 |
| Cb7 | 27 | 0 / 1 | 296.003, con 003 en el grupo siguiente en D2 | no hay |
| Aa8, origen | 10 | 0 / 0 | 386 | 28 / 27 |
| Er5, origen | 29 | 4 / 4 | 206 | 17 / 17 |

Con un margen de dos se cubren los tres casos adicionales con la mano extendida. La media al elegir al azar **otra posición posible entre todas las que contienen persona en esa misma línea**, incluida la real, es 1,60 y 1,71. La mano bifurcada no cubre ninguno y sus medias son solo 0,42 y 0,31. La disponibilidad es diferente para las dos formas.

Al retirar el componente 006 quedan dos casos de tres frente a una media de uno en ambas ediciones. Con margen cero y 006 incluido quedan dos en D1 y uno en D2. La propia referencia de Er5, bien localizada por otros medios, se pierde con un margen menor de cuatro.

**La mano extendida es una pista para buscar dónde se nombra una mano.** La cobertura de tres casos no demuestra que esa mano escriba *rima*. En Bv2 hay otra mención de *rima* a dos segmentos y otros candidatos entre los signos. Las líneas se habían inspeccionado, de modo que esta comprobación no tiene el valor de una predicción ciega. Hay que probar si el patrón se extiende a expresiones diferentes y si se mantiene al controlar el cuerpo de la figura.

Ejecutar `node cotejo/rimaGesto.js --verificar`.
