# Qué palabra reaparece cerca de 001V y 013

**B299–B302 · 28 de diciembre de 2026** · [Programa](henuaTresCentros.js) · [Cada posición y los controles](henuaTresCentros.json) · [Distinción de variantes](formasTresCentros.md)

## B299 · Un antecedente que cambia la pregunta

[Barthel, 1958, p. 204, tipo d y nota 1](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=37), reunió bajo *henua* nueve números, 1, 11, 13, 15, 50, 101, 105, 164 y 165. Es una clasificación de las explicaciones de Metoro. La nota específica para 13 lo relaciona con *henua puku* y remite también a 101. [Scheuermann, registro 13](https://forschungskontor.hier-im-netz.de/4-Metoros%20Beschreibung%20der%20Rongorongo-Zeichen%20V4-3.3.pdf#page=31), lista varias expresiones para ese número. Estos repertorios no constituyen lecturas de dos informantes independientes.

Lo comprobable aquí es más estrecho. ¿Se conserva la asociación al separar los cuatro 001V, identificar los 013 sueltos y aplicar una misma regla sin decidir a mano qué segmento oral asignarles? ¿La comparte 087?

## B300 · Elegir la palabra con otras líneas

Se usan las dos segmentaciones de la [matriz oral del proyecto](../experimentos/Viento_lluvia.js). En 83 líneas hay 4 224 segmentos de recitado y 736 códigos de palabra. El 6, *henua*, aparece en 358 segmentos. Los números de palabras y los números de glifos son sistemas diferentes. Se retiran de la selección las siete líneas de 001V y 013 simples. Se conservan grupos numéricos de un solo 1 fuera de ellas. No se garantiza que todos esos grupos sean una sola variante material.

Para el grupo k de G en orden de recitación se toma la posición 1 + piso((k − 0,5) × W/G), con W segmentos de voz. Se busca cada palabra a distancia de uno o dos segmentos de esa posición, incluyéndola. Solo se cuenta una vez por grupo. Para calcular la referencia se desplaza circularmente **el recitado entero** por todos los desfases dentro de su línea. Los bordes de la ventana se recortan antes de desplazar la voz. Se ordenan las palabras por el exceso de casos respecto de esa media. La lista y la comparación son retrospectivas.

| Edición y radio | Grupos de 1 en otras líneas | Primer código | Aciertos | Media al desplazar | Exceso del segundo |
|---|---:|---|---:|---:|---:|
| D1 ±1 | 112 en 47 líneas | *henua* | 67 | 36,28 | 6,17 |
| D2 ±1 | 111 en 48 líneas | *henua* | 64 | 35,63 | 5,96 |
| D1 ±2 | 112 | *henua* | 83 | 50,37 | 8,13 |
| D2 ±2 | 111 | *henua* | 83 | 49,51 | 7,16 |

## B301 · Trasladar el resultado a las siete líneas retiradas

Los tres números de cada columna cuentan, por orden, la coincidencia en el segmento proyectado, a ±1 y a ±2. No se corrige a mano ningún desplazamiento.

| Objetivo | D1 | D2 | Media a ±2 |
|---|---|---|---:|
| 001V en Aa2, Br10, Bv6 y Ev4 | 3, 4, 4 de 4 | 3, 4, 4 de 4 | 2,09 |
| 013 en Br5, Er4 y Ev6 | 1, 2, 3 de 3 | 0, 1, 3 de 3 | 1,17 |
| Ambos | 4, 6, 7 de 7 | 3, 5, 7 de 7 | 3,26 |
| 087 en Aa2, Aa8 y Ab7 | 0, 0, 0 de 3 | 0, 0, 0 de 3 | 1,40 |

**El indicio más preciso corresponde a 001V.** En 013 se necesita la ventana mayor para recuperar los tres casos. En Ev6 entran dos segmentos con *henua*, W4 y W8. La proyección sola no los distingue. En 087 hay solo tres casos, dos sin sufijo y un 087a en la fuente con letras. [B243](../baston/README.md) advirtió que en el impreso de Barthel estos tres puestos llevan 88. Por tanto el cero no demuestra una diferencia léxica con el 087 del Bastón.

## B302 · ¿Cuánto valen los siete aciertos?

En ambas matrices solo dos códigos se encuentran en las siete ventanas de radio dos, *te* y *henua*. Si cada línea se gira de manera independiente, la fracción de combinaciones que cubre las siete es 0,6931 para *te* y 0,00324 para *henua*. Este último cálculo multiplica siete fracciones locales. **Es un control de concentración exploratorio.** La palabra y las distancias se examinaron tras ver los ejemplos. Los giros alteran las fórmulas iniciales y finales. No hay corrección por todas las hipótesis del proyecto. Además las dos matrices proceden de las mismas voces e inscripciones.

Como control aparte, los compuestos con 013 también tienen *henua* a distancia de uno, tres de tres en D1 y dos de dos en D2. Corresponden solo a Bv3 y Cb2. La segunda posición 379.013 de Cb2 pierde el 013 en D2. Dos ventanas pueden usar una misma palabra. Por eso no se suman a las siete líneas.

**Alcance.** La asociación ya conocida de Metoro abarca el pequeño conjunto de variantes 001V y alcanza también a 013 con más incertidumbre. Compartir vocabulario puede deberse a un dibujo semejante, una denominación amplia, una fórmula de recitación o una lectura. Para atribuir el mismo valor al Bastón haría falta una prueba adicional. No hay voz de Metoro para el Bastón.
