# B455 · Dos figuras en contacto y dos barras lisas

29 de diciembre de 2026 · [Primer examen de las parejas](personasDoble.md) · [Búsqueda](piriDoble.js) · [Los 28 casos por edición](piriDoble.json)

**Hay una propuesta publicada para el dibujo exacto.** La [concordancia de Helulf, fila Aa3-73 a Aa7-18](https://www.helulf.se/Rongorongo/Objects/A/At76t4.htm) coloca *ka piripiri – i te henua* debajo de [Aa5-37](https://www.helulf.se/Rongorongo/Glyphs/A/Aa5-37F.jpg). En el dibujo se tocan dos figuras y la de la derecha sostiene una barra dividida. El mismo grupo es G39 en D1 y G36 en D2. El número 37 de la imagen no es una dirección del recitado.

Conviene separar dos decisiones. [Barthel, p. 187](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20) imprime W37 y W38 en ese orden. La concordancia reúne ambos bajo **un dibujo**. No deja marcado qué palabra, si alguna, corresponde a la barra. Se usa su selección como hipótesis comprobable. No se adopta su interpretación astronómica ni se cuenta el dibujo como otro objeto.

## Un control visual dentro de Tahua

En [Ab4-7](https://www.helulf.se/Rongorongo/Glyphs/A/Ab4-7F.jpg) dos figuras de piernas dobladas están en contacto. La de la derecha alcanza una pieza apuntada sin rayas. La secuencia de [Ab4 en Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) contiene *piri* dos veces, la segunda con *raua* en W6. La concordancia asocia W6–7 al dibujo. En ambas matrices da **487.004**, entre 300.460.004 y 756. Cerca, [Ab4-9](https://www.helulf.se/Rongorongo/Glyphs/A/Ab4-9F.jpg) muestra dos formas apuntadas, 004.004, con *pipiri* en W9.

Esto ofrece una explicación visual de la elección de palabras de Metoro que se puede contrastar con otros dibujos. El contacto o el emparejamiento pudo sugerirle la familia de *piri*. Cambian postura, componentes y voz. **004 no es 001** y Ab4 no constituye el par mínimo buscado para Aa5.

## ¿Cuándo vuelve a aparecer *henua* tan cerca?

Se tomaron por separado 411 (*piri*, 7 casos), 370 (*pipiri*, 18) y 390 (*piripiri*, 3). Se buscó el código 6 después de cada forma en el mismo segmento o en el inmediatamente siguiente de la misma línea. Las dos matrices tienen el mismo recitado en estos lugares. Las tres coincidencias son las siguientes.

| Lugar | Lo que figura en el recitado | Control del dibujo |
|---|---|---|
| [Tahua Aa1 W58](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=18) | *pipiri* e *i te henua* dentro del mismo segmento | [Aa1-51](https://www.helulf.se/Rongorongo/Glyphs/A/Aa1-51F.jpg) es la última de tres piezas apuntadas antes de 007. En D1 son G47–49 y en D2 G49–51. |
| Tahua Aa5 W37–38 | *piripiri* y luego *i te henua* | El dibujo identificado por la concordancia es 200.200.011. |
| [Keiti, sección XVI, p. 198](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31), Ev7 W1 | *Ku pipiri ko te henua* | Al iniciar el [recorrido inverso de Metoro](../baston/sentidoKeiti.md) hay 001 – 001, luego dos 079.010. Compárense [Eb7-41](https://www.helulf.se/Rongorongo/Glyphs/E/Eb7-41F.jpg) y [Eb7-42](https://www.helulf.se/Rongorongo/Glyphs/E/Eb7-42F.jpg). |

En **Aa1 y Ev7 falta 011 en toda la línea** en ambas matrices. La observación sobre las rayas se mantiene aun si se desplaza la alineación de las palabras dentro de la línea. Para Keiti se cita el *ko* impreso en la sección XVI. La concordancia escribe *kua* en lugar de *ku*. La búsqueda no filtra por estas partículas. Las tres construcciones difieren y solo Aa5 tiene la secuencia exacta de W37–38.

## Alcance lingüístico

[Churchill, 1912, voces *piri* 3 y 4](https://upload.wikimedia.org/wikipedia/commons/2/29/Easter_Island_%3B_the_Rapanui_speech_and_the_peopling_of_southeast_Polynesia_%28IA_easterislandrapa00chur%29.pdf#page=257) recoge sentidos de adherencia y reunión. La forma completa *piripiri* tiene también [usos específicos en el vocabulario botánico](https://pollex.org.nz/language/easter-island/?page=20). Hay que distinguir la forma simple y las dos reduplicaciones. [Barthel, D1, p. 217](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=50) discute además otra fórmula con *pipiri* y estrellas ante 080 y 004.

La idea de «juntarse» es una **posible descripción del contacto** en Aa5. No está demostrado que las rayas signifiquen «unido», que *piripiri* tenga aquí el sentido de la forma simple, ni que se nombre una tierra. La clave pendiente es comprobar si el reparto elegido por la concordancia encaja con las dos apariciones de 011 de Aa5.

Comprobación desde la raíz con `node cotejo/piriDoble.js --verificar`. El archivo conserva la dirección W, el segmento, el siguiente y la presencia de 011 en la línea entera. Las imágenes se enlazan por separado para que se pueda revisar la identificación.
