# 430 y 048 ocupan el mismo lugar una vez

**B33 · 27 de diciembre de 2026** · [Plan B30](planTres.md) · [Antecedente B29](paralelosIT.md) · [Índice](README.md)

En el marco **006.074 – X.076 – 070** se conserva la posición de 076 y cambia su portador. La mejor descripción es una alternancia local de la figura central. Con solo dos testimonios del marco ni siquiera se puede establecer cuál sería anterior. Falta sustento para una equivalencia general, fonética o semántica.

## Hasta dónde se parece el pasaje

| Texto | Dos grupos antes | Uno antes | Centro | Uno después | Dos después |
|---|---|---|---|---|---|
| Gv3 | 608:700 | 006.074 | **430.076** | 070 | …062 |
| T2 | 073?f | 006.074 | **048.076** | 070 | 053 |
| I2 | 020.010 | 050 | **V048.076** | 070 | 600 |

Transcripción abreviada de [Barthel, pp. 58, 71 y 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf). La coincidencia G–T se interrumpe por incertidumbre a la izquierda y daño a la derecha. I2 confirma que una variante de 048.076 también puede preceder a 070 con otro vecino izquierdo. No confirma el trío. Sería circular reconstruir la laguna de G con el 053 de T.

## Prueba fuera de Gv3 y T2

Se descartaron completas las dos líneas de partida en las ediciones que las incluyen. D1 carece de T. Cada número de oportunidades requiere ambos vecinos legibles según B30. Un marco es la pareja ordenada de vecinos completos, sin reducirlos a su primer signo.

| Forma central | Matriz | Casos de 430 | Casos de 048 | Marcos compartidos |
|---|---|---:|---:|---:|
| Simple | D1 | 62 | 44 | 0 |
| Simple | D2 | 65 | 49 | 0 |
| Con .076 | D1 | 26 | 1 | 0 |
| Con .076 | D2 | 30 | 1 | 0 |

**El único 048.076 con los dos vecinos utilizables en cada recuento es el mismo I2.** Las barras de I6 e I8 ocupan una posición codificada 000 en las matrices. Por tanto el resultado negativo con .076 tiene muy poco poder. D1 comparte el vecino izquierdo 002 en I8 e I9, pero el segundo caso presenta variante gráfica y una incógnita después. D2 no conserva ese par de centros. Entre simples hay vecinos sueltos comunes a la izquierda y a la derecha, sin coincidir por los dos lados simultáneamente.

## Dos comprobaciones contra una explicación demasiado amplia

- **¿Basta 070 para identificar al portador?** En la matriz completa hay 22 grupos de la forma X.076 inmediatamente antes de 070 en D1 y 23 en D2. En ambas aparecen **13 bases distintas**. El lado derecho por sí solo discrimina poco. En D2, después de 006.074 hay 20 grupos legibles y tres de forma X.076, con bases 596, 048 y 430. Solo estos dos últimos tienen después 070. Son justamente los ejemplos que originaron la pregunta.
- **¿Obliga la pieza T a cambiar 430 por 048?** T8 usa 430.076 ante 530. Además, en T5 Barthel imprime `027 – 430 – 070`, mientras D2, Tb7, agrupa `027.430 – 070`. Se conserva el desacuerdo de segmentación. Ninguna de esas dos lecturas de T5 incluye 076 en 430. La escritura de T permite las dos figuras y conocer la pieza no basta para elegir entre ellas.

Quedan abiertas una fórmula con un elemento variable, dos maneras de representar una misma expresión y el parecido fortuito de secuencias cortas. Para distinguirlas interesa otro ejemplo con ambos vecinos íntegros y evidencia que cambie según la hipótesis. En las matrices orales de Metoro no hay lectura de G, T o I.

[Casos y controles de un vecino](marcosTres.json) · [Código](marcosTres.js) · [Control exploratorio de 070](lados070.js) · [Datos](lados070.json). Ejecutar `node baston/marcosTres.js --verificar` y `node baston/lados070.js --verificar`. Las variantes y lagunas se comprueban en el impreso.
