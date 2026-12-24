# R207 · Dos 022 en Mamari y Keiti

23 de diciembre de 2026 · [Programa](pares022.js) · [Numerales](../mamari/numerales.md) · [Clasificación de variantes](../informes/Funcion_022.html)

**La frase con el numeral al final tiene un paralelo fuera de Mamari.** En Ca5 y Ev8, dos grupos 022 sin sufijo están cerca de una expresión que termina en *erua*. La serie de Aa1, en cambio, separa sus entradas con 022f. Hay que mantener esta diferencia al interpretar la prueba.

## Cotejo de los dos testimonios

La observación surgió al revisar los aciertos de R205. Se buscaron después los segmentos de las 83 líneas que contienen los identificadores 176 y 345 en cualquier orden. Se cotejaron los tres resultados con el impreso. El orden de las palabras se examinó después de identificar los casos.

| Testimonio | Registro oral de Barthel | Transcripción y posición |
|---|---|---|
| Mamari, Ca5 W10 | *te hokohuki erua*, [p. 194, XXIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26) | [p. 50](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=8), dos 022 simples después de dos 730. G10–11 en las dos matrices. Centro previsto W10. |
| Keiti, Ev8 W32 | *hoko huki erua*, [p. 199, XVII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31) | [p. 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=14), dos pares de 022 simples. G30–31 y G34–35 en D1, G29–30 y G33–34 en D2. Centros previstos W31 y W35. |
| Aruku Kurenga, Bv12 W33 | *erua hokohuki mau a ana*, [p. 181, XXII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13) | [p. 50](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=8), ningún 022 identificado en la línea. Hay lagunas. |

En Ev8 se conserva en el informe la separación *hoko huki* del impreso. La matriz reúne estas palabras en un solo identificador. El orden de los grupos del verso de E se invierte para seguir la voz, según el criterio previo del archivo. A distancia dos, W32 solo admite el primer par en ese orden. Si el margen sube a tres aparecen dos posibilidades. No puede saberse con seguridad cuál de las dos parejas inspiró la expresión.

## Búsqueda en sentido contrario

Se exigieron dos grupos consecutivos que contuvieran cada uno solo 022. El tipo se añadió tras la búsqueda utilizando las etiquetas conciliadas de [R039](../experimentos/Prueba_022.js). La letra b en ese fichero significa 22 impreso sin sufijo. Se mantuvo el radio de dos segmentos de R204.

| Pareja | Líneas y cantidad | Con *hokohuki* y *erua* en el mismo segmento cercano |
|---|---|---:|
| Dos 022 sin sufijo | Ca5, Er3, dos en Er7, dos en Ev8 | 2 de 6 |
| Dos 022f | Aa8 y Ab3 | 0 de 2 |
| 022f seguido de 022 simple | Cb12 | 0 de 1 |

La pareja mixta de Cb12 queda cerca de un segmento que reúne *hokohuki* y *tapamea*. En Aa8, con dos 022f, hay dos segmentos contiguos con esas palabras por separado. La voz puede acumular elementos o dividirlos de otra forma. En las fichas de [Ca5](../mamari/lecturaCa.md#ca5) y [Cb12](../mamari/lecturaCb.md#cb12) se conservan los demás candidatos.

## El caso que impide generalizar

En Bv12, G23 contiene **065.200.065**. Si se aplica la proyección a ese único grupo compuesto se obtiene W32 en D1 y W31 en D2, cerca de W33. Los dos 065 flanquean una figura y no son una pareja de grupos completos. No se contabilizan como acierto de R205. La secuencia dentro de un solo grupo aparece una vez por edición. La semejanza de Aa7 con 065.210.065 depende de D1 y allí falta la expresión. La posibilidad de que Metoro describiera dos partes simétricas en Bv12 merece examen visual. No hay fundamento para identificar 065 con 022.

La relación observada en Ca5 y Ev8 es exploratoria. Dos coincidencias sobre seis parejas simples, en dos tablillas, no establecen una lectura universal ni una regla de orden de palabras. El resultado tampoco autoriza a asignar *hokohuki* a los diez 022f de Aa1.

Ejecutar `node serie022/pares022.js` para ver la posición de cada pareja, su tipo y los tres segmentos orales, incluidos los casos sin correspondencia.
