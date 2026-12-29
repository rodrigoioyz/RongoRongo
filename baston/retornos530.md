# Dos 530 a tres posiciones de distancia

**B03 · 25 de diciembre de 2026** · [Pregunta anterior](ventanas530.md#siguiente-control) · [Programa](retornos530.js) · [Datos de control](retornos530.json)

**Actualización del 26 de diciembre.** [B21](horleyIT.md) documenta el antecedente de Paul Horley (2010, p. 219, fig. 3), que ya señaló esta reordenación. Su propuesta de reflexión vertical concierne a 451 y 079. [B22](contextosIT.md) examina por separado las otras terminaciones.

## Dos pares, con los inicios en orden inverso

Se buscó cada 530 de las dos matrices sin imponer tríos. Al mirar a ambos lados de los objetivos apareció este contraste exploratorio. Cada fila conserva el orden en que se transcribe el renglón. Los guiones de separación de grupo se han sustituido por espacios.

| Lectura | Primer tramo | Segundo tramo |
|---|---|---|
| Bastón, Ia03 g74–80 (D1) e Ia9 g73–79 (D2) | **023.076** 022 **530** 451 | **430.076** **530** 298 |
| Honolulu, Tb4 g3–8 (D2), Ta08 en la concordancia | **430.076** **530** 020 | **023.076** **530** 079 |

Los dos 530 caen en g76 y g79 en Ia03, en g75 y g78 en Ia9 y en g4 y g7 en Tb4. Los inicios cambian de orden y las cuatro continuaciones difieren. No hay inversión literal del texto. El 022 del Bastón, transcrito **022h** en [I, 315–316](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt#L315-L316), queda **antes** del primer 530, fuera del espacio entre ambos. En [T, 26–27](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/T_stanzas.txt#L26-L27) el segundo tramo prosigue más allá de 079. Las cuatro continuaciones no son necesariamente cuatro finales de frase.

### La inserción se puede separar del inicio

En I y T están documentadas las cuatro combinaciones que se obtienen al cruzar los dos inicios con la presencia o ausencia de 022. El recuento permite **cualquier** intermedio de un grupo. Al mostrar las coincidencias el único intermedio resultó ser 022.

| Inicio | 530 inmediato, con su continuación | 022 antes de 530, con su continuación |
|---|---|---|
| 430.076 | 381 y 298 en I, 020 en T | 062.050 en I, Ia13 g40 en D1 / Ia13 g39 en D2 |
| 023.076 | 079 en T | 451 en I, Ia03 g74 en D1 / Ia9 g73 en D2 |

La [transcripción de I, 448](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt#L448) conserva también 022h. Exigir contacto directo en las dos piezas elimina la correspondencia doble. No se infiere equivalencia entre 020 y 022 ni que 022 sea prescindible al leer.

### Cuántos paralelos hay

Sin seleccionar 530, se buscaron dos grupos simples legibles idénticos a distancia de tres índices, en la misma línea. Para cada uno se exigió un inicio de dos componentes X.076 a uno o dos pasos antes, sin otro inicio interpuesto. Se exigió lectura completa entre el primero de esos inicios y el grupo siguiente al segundo centro. No se exigió un fin de frase.

| Matriz | Pieza | Pares a distancia 3 | Pares con ambos inicios y ventana legible | Pares 530 a distancia 3 |
|---|---|---:|---:|---:|
| D1 | I | 14 | 3 | 1 |
| D2 | I | 17 | 3 | 1 |
| D2 | T | 2 | 1 | 1 |

En I los tres centros que pasan el filtro son 631, 071 y 530. El único de T es 530. La única pareja cruzada en D2 conserva el centro e intercambia los dos inicios diferentes. **La distancia, los dos inicios y el permiso de intercalar un grupo se eligieron después de ver los pasajes.** Es una descripción de dónde buscar en los originales. La rareza observada no es una probabilidad de azar ni una réplica.

## Cuánto distingue el retorno a X

Se tomaron todas las ventanas de I y T que empiezan con un grupo legible terminado en .076 y tienen dos grupos posteriores legibles que no son inicios ni 076 aislados. Se retiraron los casos de partida, sin excluir otros casos de la misma línea. Para Y y Z por separado se retuvieron los grupos simples. Cuenta como retorno que el código aparezca como X.076 en **otra línea de I**. Un código distinto entra una vez en el numerador si al menos una de sus apariciones cumple el criterio. La columna estricta exige que el lugar de retorno sea además un trío según B02.

| Posición y muestra | D1, cualquier largo | D1, retorno en trío | D2, cualquier largo | D2, retorno en trío |
|---|---:|---:|---:|---:|
| Y en todas las ventanas | 49/98 | 38/98 | 48/96 | 35/96 |
| Z en todas las ventanas | 67/128 | 57/128 | 66/129 | 53/129 |
| Z únicamente en tríos | 60/114 | 53/114 | 59/111 | 51/111 |
| Z si sigue otro inicio legible | 51/89 | 46/89 | 46/84 | 40/84 |
| Z tras los otros X.076 – 530 | 7/7 | 6/7 | 7/8 | 6/8 |

El retorno ocurre con cerca de la mitad de los códigos de ambas posiciones. Si se cuentan apariciones en vez de códigos, en Z son 190/271 y 191/271. Las cifras más elevadas tras 530 merecen atención pero incluyen signos que aparecen en muchas líneas. En D2, **079** es la excepción sin retorno, justo después del segundo 530 de T. **376** sí reaparece como 376.076 en I pero en un tramo que no cumple la longitud exigida. Las tres coincidencias centrales de B02 no bastan para identificar una clase de palabras.

Para reproducir los dos barridos, ejecutar `node baston/retornos530.js --verificar`. En el JSON, `candidatos` y `bloque` numeran el inicio, y `dobles` y `cruces` el primer centro. En `bloque`, «tercero» es el grupo posterior a 530 incluso si hay un intermedio.
