# B424 · 001 entre 097 y 380.001 y junto a la serie de 200

29 de diciembre de 2026 · [Programa](serieNueva.js) · [Resultados y alineaciones](serieNueva.json) · [Materiales](README.md)

Una comparación que distingue *henua* de *te henua* está en dos líneas de Mamari. En ambas se repite *henua* a ambos lados de *kiore*. En una aparece el artículo, en la otra falta. La relación cambia en Keiti. Es una prueba exploratoria sobre el recitado de Metoro y la transcripción gráfica. Las ediciones comparten los objetos y el recitado.

## 1. El único marco corto común a 001 y otro final

En el [inventario con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) y el [Bastón](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) quedan 265 casos de 001 suelto, incluidas sus variantes, con dos vecinos legibles en la misma línea. Se compararon con todos los grupos simples 013 (10), 027 (38), 110 (5) y 200 (69) bajo el mismo filtro. Después del barrido de [B423](parientes.md), este control añade el Bastón y las dos matrices, y exige el acuerdo de las tres capas. Esta pregunta extiende [B370](../baston/vecinosFinales.md) a un centro nuevo. Se exigieron los mismos grupos enteros a izquierda y derecha.

| Objeto y centro | Dos grupos antes | Centro | Dos grupos después |
|---|---|---|---|
| Mamari Cb3 #12 | 254 – 097a | 001 | 380.001 – 607 |
| Gran Washington Sa6 #18 | 015 – 097 | 110 | 380.001 – 006 |

Este es el único par con vecinos numéricos iguales en el archivo con letras y también en cada matriz. En D2 el segundo lugar es Sb7 #20. Al conservar las letras del vecino 097 desaparece el emparejamiento. El [impreso cotejado en B389](../baston/salidaFinales.md) además presenta 097b y V110 en S. A dos puestos cambia el entorno en ambos lados. No hay recitado de S que permita poner una palabra donde está V110. No se obtuvo un marco equivalente para 013, 027 ni 200.

## 2. Una segunda aparición de *henua* en Mamari

Se tomó el sentido de la [capa de voz corregida](../baston/notasRecitado.md). Por renglón se emparejaron en orden las copias exactas de 380.001 con los segmentos que contienen *kiore* o *kikiu* (códigos orales 635 o 241). La palabra *henua* no interviene en el emparejamiento. En seis líneas de Mamari coinciden las cantidades de marcas escritas y orales, con veinte pares en total. El procedimiento presupone que las dos series son correspondientes. En otras líneas se oyen esas palabras sin el compuesto.

En los veinte pares está *henua* en el segmento de la marca oral o en el siguiente. Esto por sí solo no distingue el 001 interno de la fórmula 380.001. La pregunta nueva es si hay **otra** mención en el segmento inmediatamente anterior a la marca cuando el **grupo gráfico anterior** contiene a su vez 001. Se excluyen Ca3 G1 por el borde y Cb3 G3 por la laguna en su vecino.

| Línea y posición de 380.001 en D1 / D2 | Grupo anterior | Marca oral | Segmento inmediatamente anterior |
|---|---|---|---|
| [Cb3](../mamari/lecturaCb.md#cb3) G13 / G13 | 001 | W19 | W18 *henua* |
| Cb3 G21 / G21 | 001.062 | W29 | W28 contiene *henua* en una expresión mayor |
| [Ca14](../mamari/lecturaCa.md#ca14) G16 / G18 | 001 | W16 | W15 *te henua* |
| Otras 15 posiciones elegibles | Sin 001 | Varias | Ninguna con *henua* |

El recitado de [Cb3, III](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) coloca *henua – kiore – henua* en W18–20. El de [Ca14, XV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=25) da *te henua – kiore – te henua* en W15–17. El grupo 001 anterior está en ambas líneas y solo en una se oye *te*. La dependencia podría corresponder a la manera de enunciar la fórmula entera. El conjunto de tres casos se concentra en dos renglones. Tampoco basta el *taketake* de Cb3 W17 para leer 097. Las otras cuatro apariciones de 097 en las líneas con voz están en Aa6 y Aa7, donde falta esa palabra.

## 3. Qué ocurre al cambiar de pieza o perder una marca

Se mantuvo el [sentido de lectura de Keiti](../baston/sentidoKeiti.md), que invierte el orden de las posiciones del archivo en el reverso. Con cantidades desiguales se enumeraron todos los emparejamientos que respetan el orden y usan tantas marcas como es posible. Se minimizó la suma de diferencias absolutas entre las distancias de las marcas consecutivas, con y sin los extremos, como en [B271](../baston/anclasKeiti.md). La palabra que se busca no puntúa las opciones.

| Keiti, Ev2 a Ev5 | Alineaciones máximas | Con 001 anterior y *henua* anterior | Sin 001 anterior y con *henua* anterior |
|---|---:|---:|---:|
| D1, mínimo con bordes | 1 de 7 | 0/1 | 9/20 |
| D2, mínimo con bordes | 1 de 140 | 0/1 | 7/19 |

El caso con 001 anterior es Ev4 G31 en D1 y G32 en D2, contando la posición de 380.001. La mejor correspondencia sitúa la marca en W38 y W37 carece de *henua*. Omitir los bordes no cambia ese fallo. Algunas alineaciones de D2 de mayor coste permiten el acierto. En D1 no hay ninguna. Por tanto, el resultado de Mamari no funciona como regla entre piezas. En Keiti es frecuente oír la palabra antes de *kiore* sin un 001 anterior.

Como sensibilidad adicional, se omitió una marca gráfica y una oral en una sola línea de Mamari por vez. La más sensible es Cb3. Sus 25 combinaciones dejan, en el total de Mamari, entre uno y tres aciertos con 001 anterior y de cero a dos coincidencias sin él. Las cinco soluciones de menor coste con bordes conservan todos los aciertos evaluables (dos o tres) sin coincidencias adicionales. Sin bordes las tres soluciones mínimas dejan entre uno y tres aciertos y hasta una coincidencia adicional. Las opciones son incertidumbre de alineación, no nuevos testimonios.

## 4. En las copias H, P y Q, 001 se conserva donde cambia el cuerpo

[B406](../baston/crucesCopias.md) había cotejado las tres posiciones de 200 con 050 o 132. Ahora se examina el grupo intermedio que incluye 001. Se buscan seis grupos de forma X – A – X – A.Y – B – X, sin fijar ningún número ni exigir que Y sea idéntico a X. Se permiten grupos de varios componentes y se eliminan letras solo en la comparación numérica.

| Lugar | X | A | X | A.Y | B | X |
|---|---|---|---|---|---|---|
| Pv7 #18–23 | 200.50d | 1 | 200.50d | **1.200.50d** | 22bfy | 200.50d |
| Hv5 #35–40 | 200.50a | 1a | 200.50a | **1.240.50a** | 22bf | 200.50a |
| Qv8 #18–23 | 200.132 | 1 | 200.132a | **1.240.132a** | 22bf | 200.132a |

Es el único pasaje en tres copias entre 6.593 ventanas legibles del inventario con letras. Las dos matrices lo conservan entre 6.502 y 7.108 ventanas. Con letras estrictas en X y A solo queda P. El mismo componente 001 aparece libre y luego unido. En la posición unida se conserva el acompañante de cada versión y se alternan 200 y 240. La comparación no implica que 001 provoque el cambio ni que todos los usos de 240 sean variantes de 200.

Dentro de P se repite una secuencia como dos grupos seguidos de su unión exacta, 001 – 200.50d – 001.200.50d. El control general A – B – A.B, sin prefijar números, devuelve tres casos en el inventario con letras y en D1, cuatro en D2. Solo el de P se conserva en las tres capas en el mismo pasaje. Es evidencia de cómo se agrupa una serie. H, P y Q carecen de una lectura de Metoro que permita trasladar *henua* a esta posición.

**Verificación** desde la raíz con `node cotejo/serieNueva.js DATOS --verificar`. DATOS contiene tablets.json e I.csv. El [archivo de resultados](serieNueva.json) conserva las ventanas, el desglose por línea y los costes de las omisiones.
