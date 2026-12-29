# Cuándo se conserva la combinación al cambiar 076

**B328–B329 · 28 de diciembre de 2026** · [Diseño B320](planAlcance.md) · [Programa](alcance021.js) · [Detalle por campo](alcance021.json) · [Contraste de sustitución](sustituir021.md)

## B328 · Trasladar el mismo apilamiento a otra posición

Si 021 distinguiera de forma constante a un segundo 090, interesaría reconocer **esa misma combinación fuera de la fórmula inicial**. Como control se hace la pregunta a todos los pares apilados del Bastón que admiten 076. Se retira solo el punto y 076 final, conservando los dos elementos, las letras y el orden. Es el contraste complementario al de [B241](quitar021.md), donde se quitó 021. Se retienen grupos legibles, con campos numerados desde uno en [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv).

| Mismo par | Con 076, en I | Sin 076, en I | Se hallan ambos en D1 / D2 |
|---|---|---|---|
| 600:090 | I2 #111 | I4 #51 | Sí / sí |
| 021:090 | I4 #82, I5 #23, I6 #53, I8 #76 | Ninguno | No / aparente |
| 021:090V | I13 #11 | Ninguno | Las matrices pierden la V |
| 021:290 | I5 #54 | Ninguno | No / no |
| 021:095 | I9 #133 | I7 #53 | Sí / indeterminado |
| 021:700 | I11 #33 | Ninguno | No / no |
| 092:005 | I11 #82 | Ninguno | No / no |
| 008:007 | I12 #54 | I6 #87 | Sí / indeterminado |
| 006:700 | I12 #89 | I9 #79 e I12 #95 | Sí / sí |
| 011:440 | I12 #96 | Ninguno | No / no |

Hay cuatro de diez pares literales en las dos posiciones. Dos subsisten con todos los componentes en las dos matrices. Para comprobar la composición numérica se admite cualquier orden interno y se exige la misma multiplicidad. Así se puede detectar un cambio de segmentación, pero no deducir qué figura va encima. 021:090 y 021:090V se reducen a una sola clase en la comprobación numérica.

- **090 sí admite el cambio** cuando la figura de arriba es 600. En [Barthel, p. 71](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81), 600:90 en I4 va justo antes de 208.76. En I2 el propio grupo lleva la terminación.
- **021 también lo admite con otra figura**, 095. [I7 lleva 21:95 antes de una barra](puntosI6.md) e [I9 lleva 21:95.76](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83). D2 conserva 95.21 en Ia5 #54 y deja 95.0.0 en Ia3 #129. Los ceros impiden confirmar el segundo. Lo mismo ocurre con 008:007 de I6, reducido a 7.0 en Ia6 #83. No se imputan los valores.
- **El aparente segundo puesto de 021 con 090 en D2** es Ia13 #81, entre 071 y 600. En [el impreso, p. 74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84) y en I13 #82–83, 021h y 090 están separados. La h indica posición elevada. No se obtiene un segundo 021:090 por fusionar esos dos campos. En [las otras trece piezas](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) tampoco hay 021:090 literal sin 076.

## B329 · ¿Se transfiere el cambio de centro o el círculo al final?

En el inventario literal de I, después de 021:090.076 se ve 087 en tres de cuatro casos, frente a uno de 61 tras 090.076. La comparación solo exige el comienzo, sin filtrar por lo que viene después del centro. Al retirar **todos los 090, incluido 090V**, quedan tres inicios con círculo.

| Inicio | Grupo siguiente | Misma base sin 021 en un comienzo de I | De ellos, seguidos de 087 |
|---|---|---:|---:|
| 021:290.076 | 057 | 0 | Sin comparación |
| 021:095.076 | 760? | 0 | Sin comparación |
| 021:700.076 | 001.009 | 16 | 0 |

En 290 la página impresa especifica V290. El 095f.076 de I8 no es el mismo 095.076 literal. **El único control con las dos formas de inicio es 700**. Ni su único ejemplo marcado ni los 16 simples recuperan 087. Por eso falla la regla obligatoria «añadir 021 selecciona 087» fuera de 090. La muestra no tiene fuerza para descartar una tendencia ni una función restringida a 090.

La segunda prueba busca 291, 224 o 755 con 021 dentro del mismo grupo, inmediatamente después de un grupo con 021 o tras 087. Se examinan los tres inventarios por separado, sin sumar copias.

- Ningún grupo con 021 contiene uno de esos tres números en los tres inventarios. Todos los casos de 021 seguido por 087 y un tercero simple de la lista incluyen 090. D2 reúne el 224 de I5 con 222.
- En I11 #101 aparece 021t – 291 después de 004.076. Es una proximidad sin 090, pero **cambia la variante, la posición y el final impreso**. La [p. 73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83) da 291 y la [p. 71](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81) da D291 en las dos entradas de interés. En Qr9 #29 el archivo con letras dice 021e? – 755a? donde D2 ofrece 21 – 755 sin la incertidumbre. No se rescata una réplica segura con esa simplificación.

En resumen, el círculo pertenece al grupo inicial en la transcripción de I4–I6. La restricción de **021:090** a este tipo de inicio favorece describir una construcción local. No identifica por sí misma una clase de palabra. Tampoco permite decir que una persona solo pueda mencionarse dentro de esa fórmula.
