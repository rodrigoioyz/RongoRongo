# Tres formas que pueden ocupar el centro

**B289–B291 · 28 de diciembre de 2026** · [Diseño](planDosLados.md) · [Programa](formasTresCentros.js) · [Inventario con posiciones](formasTresCentros.json)

## B289 · Conservar las letras

En el [sistema original de Barthel, p. 40](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf), una V mayúscula antepuesta indica variante. El [sistema ampliado del C.E.I.P.P.](https://www.kohaumotu.org/rongorongo_org/corpus/extended.html) reúne variantes y derivados bajo una V final. No significa «vuelto», «varón» ni una vocal. Se hace el cotejo por vecinos, porque el CSV no conserva cada marca editorial.

El texto de Barthel en I3, I5 dos veces e I6 imprime V13 en lugares que el CSV representa como 013. En I13 hay 13 después de 90.76 y otra forma dudosa después de 696.76. En Keiti, Ev6, Barthel imprime V13 entre dos 400.65. El inventario con letras de Rongopy escribe 13. En Br5 da 13 donde Barthel escribe V13. En lo que sigue «013» designa el registro numérico del CSV. No se supone identidad material de todas sus variantes.

La búsqueda literal admite ceros de relleno y conserva la V de 001V. Fuera del Bastón hay cinco campos sueltos de esta clase en el [archivo con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), Aa2 #68, Br10 #3, Bv6 #2, Ev4 #30 y Sa1 #10. Solo los cuatro primeros tienen voz. No se ha usado el 001 sin V como sustituto.

## B290 · Función en el Bastón

Se recorren los 14 renglones de [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) una sola vez por campo suelto. La primera categoría aplicable gana. Un inicio es un grupo legible con otro componente antes de 076 final. La tercera posición es una distancia gráfica de dos campos y no implica que se cierre una frase.

| Campo | Tras 090.076 | Tras 021:090.076 | Tras otro inicio | En tercera posición | Resto | Total suelto | Como X en X.076, aparte |
|---|---:|---:|---:|---:|---:|---:|---:|
| 013 | 5 | 0 | 0 | 0 | 0 | 5 | 0 |
| 001V | 3 | 0 | 3 | 5 | 2 | 13 | 9 |
| 087 | 1 | 3 | 1 | 2 | 0 | 7 | 1 |
| 001 | 0 | 0 | 1 | 1 | 1 | 3 | 0 |

**013 es el más restringido.** Los cinco lugares seguros siguen al mismo grupo en I3, I5, I6 e I13, con cinco continuaciones diferentes. Solo tres tienen barra o comienzo inmediato tras el tercero. Incluir el 013? de I13 #136 introduce 696.076 y la proporción pasa a cinco de seis.

**001V es el más flexible.** También entra tras 240.076, 059f.076 y 430.076. Aparece cinco veces dos campos después de un inicio y tiene nueve usos como base de 001V.076. Entre los seis centros seguros, cinco entradas tienen límite inmediato. En I10 #73–75 figura 430.076 – 001V – 076. I13 #111–113 tiene una secuencia semejante con el primer 076 dudoso. La posibilidad de abreviación no autoriza a restaurarlo.

**087 se asocia al comienzo marcado.** Tres de cinco centros están tras 021:090.076. Hay uno tras 205.076 y otro tras 090.076 simple. Los cinco tienen límite inmediato tras el tercero. Existen además dos usos sueltos en tercera posición. Su uso central no define una partícula exclusiva de la forma con círculo.

## B291 · Control de línea para 013

Conservar la cantidad de 013 libres de cada línea y preguntar qué proporción de asignaciones sin reemplazo entre los campos legibles posteriores a un inicio los situaría todos detrás de 090.076. Se excluyen otros comienzos como candidatos a centro. No se filtra por la continuación.

| Línea | Puestos posibles | Tras 090.076 | Lugares de 013 |
|---|---:|---:|---:|
| I3 | 29 | 4 | 1 |
| I5 | 26 | 7 | 2 |
| I6 | 25 | 2 | 1 |
| I13 | 32 | 5 | 1 |

El producto de las cuatro proporciones hipergeométricas es 0,0001114. Es un control descriptivo elegido tras observar la concentración. Mezclar libremente puestos dentro de una línea ignora fórmulas repetidas, y la selección de signos, las dudas y las búsquedas anteriores no están corregidas. El resultado mide la concentración de las grafías, no la probabilidad de una filiación. Fuera de 090 no hay ningún 013 seguro que permita generalizar su función en el Bastón.
