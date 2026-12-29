# B492 · ¿A qué peces se refiere Metoro cuando dice *reva*?

29 de diciembre de 2026 · [Programa](revaIka.js) · [Casos y distancias](revaIka.json) · [Prueba desde la figura](vozIka.md)

La comparación inversa da una pista mejor que la mera presencia de un pez. **En tres de las cinco menciones conjuntas de *reva* e *ika* se encuentra cerca 711 sin 700 ni 710. En una hay tanto 711 como 700 y en otra solo 700.** Aquí «cerca» admite tres segmentos por lado. Uno de los tres aciertos exclusivos de 711 procede del mismo pasaje que otro.

## Acciones en la voz

Se parte de los 96 segmentos con la etiqueta oral de *ika* de las cuatro tablillas, incluidos los contextos que se retiraron en B489. Se conservan aparte los que contienen *reva* (247), *tui* (434) o *rave* (226). Se asigna a cada segmento la combinación de números cuyos centros proporcionales estén a la distancia elegida. Un mismo grupo gráfico puede quedar cerca de dos segmentos. Este diagnóstico de ambigüedad no vuelve a medir la capacidad predictiva de B489.

| Coaparición en un segmento | Solo 700 | Solo 710 | Solo 711 | Ambos 700 y 711 | Ninguno |
|---|---:|---:|---:|---:|---:|
| *reva* e *ika*, ±3 | 1 | 0 | 3 | 1 | 0 |
| *tui* e *ika*, ±3 | 3 | 0 en D1, 1 en D2 | 4 | 0 | 2 en D1, 1 en D2 |
| *rave* e *ika*, ±3 | 3 | 0 | 4 | 0 | 0 |

*Reva* permite hablar de algo que cuelga. *Tui* puede indicar ensartar y *rave* tomar o recoger. Son sentidos posibles en estos contextos. No se han tratado como tres sinónimos de «matar». El resultado es sensible al margen. Con ±2, los tres casos exclusivos de 711 con *reva* bajan a dos en D1 y a uno en D2.

## Los cinco lugares, con sus rivales

| Lugar de la voz | Posible correspondencia | Límite |
|---|---|---|
| Bv1 W1 | G1 700 | El segmento ya contiene *reva* e *ika*. Es un contraejemplo al requisito de encontrar un 711 cercano. |
| Bv9 W37 | 004.711, G29 en D1 y G28 en D2 | El centro queda a tres segmentos. [B181](../baston/paraleloBv9.md) ya mostró un problema de alineación en esta zona. |
| Er6 W47 | 711 cerca del final | También están 700 al final y un pez anterior dudoso en la transcripción con letras. |
| Ev3 W29 y W31 | 091.711 y 670.711 en grupos consecutivos, en el orden del recitado | Entre las dos expresiones se oye *tama*. Los dos centros más próximos a esas menciones pueden corresponder al mismo grupo. |

Fuentes para el cotejo en [Englert, *reva*](https://kohaumotu.org/Rongorongo/Dictionary/re.html), [Barthel, recitación publicada de las cuatro tablillas](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) y [Bv9](https://www.kohaumotu.org/rongorongo_org/metoro/bv09.html). La fuente con letras da Ev3 en orden opuesto al de la capa de voz. La identificación de los centros no supone lectura interlineal.

La pista útil es la **suspensión**, una propiedad que se puede buscar en el trazo. Se observa incluso cuando no se dispone de indicación textual de vida o muerte. Los contextos de *reva* se examinaron después de ver los datos. No demuestran que 711 lleve esa palabra incorporada.

Ejecutar `node cotejo/revaIka.js --verificar`.