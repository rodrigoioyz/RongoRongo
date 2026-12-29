# Dos 088 de Keiti con las palabras vecinas como control

**B271–B272 · 28 de diciembre de 2026** · [Criterios y observaciones previas](planVozParentesco.md) · [Código](anclasKeiti.js) · [Todos los emparejamientos](anclasKeiti.json)

## B271 · Recuperar el compuesto que sigue a 088 en el sentido del recitado

En [Barthel, transcripción de Ev4 y Ev5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=64) se lee 380.1 – 88. En el [sentido seguido por Metoro](sentidoKeiti.md) el orden es 088 – 380.001. Los lugares de 088 son G41 y G27 en D1, G42 y G26 en D2. G designa un grupo del renglón en el sentido oral. W designa un segmento del recitado.

Se usa *kiore* como referencia tentativa del compuesto vecino. Se emparejan, en orden, tantas apariciones exactas de 380.001 y segmentos con *kiore* como sea posible. No se usa la palabra anterior, la siguiente ni el valor propuesto para 088. Las dos líneas ofrecen siete menciones cada una. Para desempatar se minimiza la suma de las diferencias absolutas entre distancias de anclas consecutivas, incluyendo inicialmente los extremos artificiales 0 y longitud + 1. En D1 hay seis compuestos en Ev5 porque la otra forma al final se codifica 308.001 como en Barthel. D2 registra siete, pero pierde uno en Ev4 al escribir 000.001.

| Línea | Matriz | Todas las opciones de la referencia posterior a 088 | Mínimo con bordes | Mínimo sin bordes |
|---|---|---|---|---|
| Ev4 | D1 | W52 una vez | W52 | W52 |
| Ev4 | D2 | W46 una vez, W52 seis | W52 | W46 o W52 |
| Ev5 | D1 | W32 una vez, W40 seis | W32 | W32 |
| Ev5 | D2 | W32 una vez | W32 | W32 |

En Ev5 hay que explicar por qué se prefiere la opción minoritaria de D1. El salto final hasta W40 es largo para los grupos que lo preceden. La correspondencia con W32 cuesta menos aun sin los bordes. En Ev4, si se admite que el primer componente perdido de G38 de D2 podría ser 380, queda W52 como única posibilidad con siete parejas. La restauración no se incorpora a los datos.

## B272 · Los segmentos vecinos y el coste de una omisión

Solo ahora se inspecciona el segmento inmediatamente anterior al elegido. La hipótesis adicional es que 088 disponga de un segmento propio. En [Barthel, recitados, XIII y XIV de Keiti, referencias del manuscrito 288 y 290](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) se obtienen los siguientes resultados.

| Línea | Dos segmentos antes de la referencia | Un segmento antes, candidato para 088 | Referencia y siguiente |
|---|---|---|---|
| Ev4 | W50, *te henua* | W51, *te vero* | W52–53, *te kiore* y *te henua* |
| Ev5 | W30, termina en *o te heke* | W31, *kua tu te Ao* | W32–33, *te kiore* y *te henua* |

- Hay 76 segmentos con *kiore* en las 83 líneas. Dos vienen inmediatamente después de un segmento con *vero* y solo el de Ev5 después del código de *Ao*. Esto no es una prueba estadística, pues las palabras se eligieron viendo el pasaje. La nota en la edición de Ev5 remite a una imagen de *Ao*, p. 77, n.º 3. No asigna un valor al 088 del Bastón.
- Permitir una pareja menos deja, con bordes, algunas soluciones óptimas que pierden la propia ancla. Las que la retienen siguen dando W52 y W32. **Sin bordes y con una pareja menos**, Ev5 conserva W32 en ambas matrices. Ev4 en D2 pasa a W46, precedido por *te henua*. El segundo resultado es frágil.
- Moverse un segmento hacia atrás alcanza una expresión con *o* en Ev5. En Ev4 no hay un *o* correspondiente. Moverse uno hacia delante llega a la referencia *kiore* ya utilizada. La cercanía de una partícula en una ventana amplia no la identifica con el centro.
- [Ca13](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) termina en 088 y en *vero hia*. De las otras dos líneas con *vero* en el segmento final, Br8 y Cb10, ninguna termina en 088. La coincidencia en un borde es menos informativa que la comparación de dos referencias.

**Alcance.** En estas ventanas no hay un enlace posesivo común para 088. Los candidatos apuntan a palabras diferentes en la recitación. Pueden deberse a descripciones de las figuras, a otra segmentación o a que una palabra se haya omitido. El candidato *vero* tiene un competidor en 086. La prueba no identifica el valor de 087 del Bastón, cuya numeración debe mantenerse separada.
