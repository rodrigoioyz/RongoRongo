# B522 · Las cuatro letras de control

29 de diciembre de 2026 · [Predicción B520](planManos386.md) · [Resultados numéricos B521](alternar386.md) · [Control](detalle386.js) · [Posiciones](detalle386.json)

Se localizan los cuatro pares estrictos de B521 en la [transcripción con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) por los dos componentes anteriores y los dos siguientes. Se recuperan después todos los sufijos. Para el ejemplo de partida se usa el último 386 del tramo de P, antes de la continuación con 010. Se cuenta la igualdad de los cuatro vecinos sin evaluar la identidad de la figura central.

| Par | Figura central | Vecinos literales iguales | Diferencias del contexto |
|---|---|---:|---|
| Hv5 / Pv6 | 204 / 206 | 3 de 4 | 736b / 736 |
| Hr4 / Qr4 | 304 / 306as | 2 de 4 | 260s / 260b y 69 / 69d |
| Hr6 / Qr6 | 324 / 326 | 4 de 4 | Se conservan 27, 3ax a la izquierda y 76t, 700 a la derecha |
| Hr6 / Pr6 | 324 / 326 | 2 de 4 | 3ax / 3a y 700 / 700g |
| Hv6 / Pv7, origen excluido | 384 / 386V | 0 de 4 | 78x, 78by frente a 78, 78y a la izquierda y dos 78x frente a dos 78 a la derecha |

**El control digital que mejor pasa las letras es precisamente el que cambia de identificación en el impreso.** En [Hr6 del cuadro sinóptico de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=72) aparece 326.76. El hecho de que los cuatro vecinos coincidan ubica muy bien la figura. No decide si se debe codificar su mano como 324 o 326.

En el caso inicial todos los vecinos son de la misma familia numérica en la edición digital y varían los detalles de los cuatro. Tanto la hipótesis de abreviación de Barthel como la de una diferencia sistemática entre escribas admiten este resultado. Mantener la distinción entre variante, descripción y lectura léxica es importante incluso cuando el cuerpo corresponde a una persona en el recitado de otra pieza.

Usar el mismo archivo de [B517](letras386.md) y ejecutar `node cotejo/detalle386.js DATOS --verificar`.
