# B567 · Dónde se puede situar *puo* sin buscar la palabra

29 de diciembre de 2026 · [Resultados con los índices de cada ancla](anclasPuo.json) · [Programa](anclasPuo.js) · [Contraste por proximidad](cabezasPuo.md)

**De las seis menciones de B565, las tres con *tagata* se pueden situar también por el orden de los vecinos.** Los entornos conducen a 574, 520 y 566. En la primera figura la mano es bifurcada, en la última se dirige hacia fuera. Otra comparación da dos variantes de la serie 520 con *ariki puo haú*. El indicio concierne a la expresión del recitador y deja abierta la lectura original.

Se hicieron dos búsquedas separadas sobre las 83 líneas. Se enmascaró el número de la figura y se excluyeron del criterio *tagata*, *ariki*, *puo*, *poo* y *pouo*. Se buscó el orden de componentes de los vecinos en los grupos y el de otras palabras en W. Las formas de las ventanas se eligieron al conocer los pasajes, por lo que su unicidad es una comprobación de ubicación, no una predicción prospectiva. Cada regla recuperó una sola ubicación gráfica y una sola oral en cada edición.

## El orden de *vae oho* en Aruku Kurenga

| Grupos D1 y D2 en Bv4 | Voz |
|---|---|
| G14, 060 | W19, *ki to vae oho* |
| G15–16, 755 y 600 | W20–21, *tara huki* y *rere te manu* |
| G17, 029 | W22, intervalo dejado libre |
| G18, 022.600 | W23–24, *hoko huki* y *rere te manu* |
| G19, 060 | W25, *vae oho* |
| G20, 574s.003 | W26, donde aparece *tagata puo pouo* |

La segunda mención de *oho* en este tramo forma parte de la expresión del pie que precede al grupo. Usarla como verbo de la mano de 574 desplazaría la correspondencia de los dos 060. [Recitado de Bv4, XIV, p. 178](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10).

Para medir la ambigüedad se usó el primer 001 posterior y el siguiente *henua* como límites derechos tentativos. Entre W25 y W31 quedan cinco segmentos para cuatro grupos en D1 y tres en D2. Si se mantiene el orden y cada grupo recibe al menos un W, los cuatro repartos de D1 y los seis de D2 empiezan en 574. Si se permite exactamente un grupo sin voz, W26 sigue correspondiendo a 574 en 18 de 24 y 8 de 12 repartos. Son distribuciones posibles, no probabilidades. Tampoco prueban que todo W26 corresponda exclusivamente a 574.

## Controles en otras piezas

| Línea | Anclas sin el número candidato | Grupo recuperado D1 / D2 | Segmento recuperado |
|---|---|---|---|
| Ca13 | 060, dos grupos, 088. En la voz, *vae*, dos segmentos y *vero hia*. Se toma el segundo hueco. | G18 / G19, 520f | W22, *tagata puo pouo* |
| Ev7 | 074 y un último grupo en sentido oral. *Hipu* y un último W. | G43 / G44, 566s | W45, *te tagata puo pouo* |
| Aa6 | Un grupo antes de 041, 002, 022.200.091 y un grupo final. En la voz se usa la posición anterior a *marama* y tres antes de *hokohuki*. | G84 / G83, 524afs | W85, *ahine puo i te pouo* |
| Er4 | 074, un grupo, 001 y 005 al final. *Hipuga* en el segmento anterior a *henua* y *hau tea*. | G37, 526y | W51, *ariki puo haú* dentro de una frase más larga |
| Cb13 | 001 seguido de tres 086 separados por dos grupos y uno, respectivamente. *Henua* y tres menciones de *vero* con las mismas distancias. | G7, 522f | W7, *te ariki puo haú* |

[Aa6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=21) · [Mamari](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=25) · [Er4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28) · [Ev7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31).

En Er4 se usa una palabra del propio W51 que corresponde tentativamente al 074 contiguo. Es una frontera interna, más débil que dos segmentos separados. En Aa6 se fijan desplazamientos distintos hasta el extremo porque el recitado tiene más segmentos que grupos. El grupo 002 no se iguala a *inoino* por fuerza. Los resultados no determinan una segmentación única. Er3 y Cb14 se mantienen en B565 sin sumar aquí supuestas confirmaciones por sus vecinos.

## Qué varía

- El mismo núcleo *tagata puo pouo* aparece en entornos de tres tipos gráficos. Esto dificulta asignar *puo* exclusivamente a la mano extendida.
- 524afs y 526y cambian la mano y también los detalles marcados por letras. Ambos aparecen cerca de *puo*. Cambian *ahine* y *ariki*, así como *pouo* y *haú*. No se puede aislar la mano como causa.
- La fórmula con *ariki* de Er4 también se encuentra en Cb13 con 522f, clasificado por Barthel con el puño cerrado. La coincidencia de esta pareja ya fue señalada por [Miguel Valério, nota 22](https://academic.oup.com/book/58672/chapter/485388496). Su referencia a un tocado es una interpretación de la voz.

Ejecutar `node cotejo/anclasPuo.js --verificar`. Para consultar las separaciones exactas, en el JSON *g* es la regla gráfica, *w* la oral, *null* admite un grupo cualquiera y *fin* fija el borde derecho. Los números dentro de una regla pueden formar parte de grupos o segmentos más largos.
