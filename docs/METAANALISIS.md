# R157 · ¿Qué nos falta para descifrar el rongorongo?

23 de diciembre de 2026 · [Inicio](../README.md) · [Tesis](TESIS.md) · [Fuentes en APA 7](BIBLIOGRAFIA.md) · [R158, el caso de Hua](contrasteHua.md)

**El paso pendiente es demostrar que un cambio en la inscripción obliga a cambiar la interpretación de una manera previsible.** Podemos reconocer parte del vocabulario de Metoro y reconstruir posiciones. Todavía necesitamos una prueba que distinga entre alguien que lee una relación escrita y alguien que nombra lo que ve y completa la escena de memoria.

## Qué evidencia tenemos

Esta síntesis cubre [90 versiones en 19 etapas](../iteraciones/historico.md) y [156 hitos](../iteraciones/hitos.md) anteriores. Se revisaron también los balances del 19 de diciembre sobre V90 y Mamari, registrados en R001 y R006. Se trata de una revisión de resultados publicados en el proyecto. Parte del archivo temprano solo tiene un resumen por etapa. Las versiones, los protocolos y las correcciones comparten datos. Las tareas difieren en su unidad de medida, sus controles y sus criterios de acierto. Por eso se comparan dentro de cada tarea y se evita calcular una tasa global.

| Pregunta | Mejor evidencia para responderla | Qué limita la interpretación |
|---|---|---|
| ¿Hay reglas gráficas? | [R010](../iteraciones/hitos.md#r010) anticipa 076 en 67 de 67 grupos legibles de dos componentes unidos tras un separador del Bastón. | [R033](../iteraciones/hitos.md#r033) muestra que la lectura como partícula *ko* sigue sin respaldo. |
| ¿Los signos ayudan a reconocer un recitado? | [R004](../iteraciones/hitos.md#r004) identifica 81/83 líneas entre opciones al reservar una tablilla por turno. Las palabras funcionales solas dan 14/83. | En las cuatro piezas la voz es de Metoro. Las opciones ya incluyen la respuesta. |
| ¿Qué pasa al producir la expresión? | [R005](../iteraciones/hitos.md#r005) recupera una palabra por segmento en orden en 3/172 ventanas y siete segmentos completos en 0/172. | La longitud se eligió tras explorar otras. Las ventanas se pueden superponer. El fallo de reproducción literal tampoco excluye una paráfrasis correcta. |
| ¿Una forma predice una palabra? | En [R043](../iteraciones/hitos.md#r043), 007 y *rei* coinciden en cantidad en 32/36 líneas con 007. | El total de 75/83 incluye 43 ausencias compartidas. Contar no resuelve qué significa cada mención ni fija el verbo del compuesto. |
| ¿El orden añade gramática? | En [R034](../iteraciones/hitos.md#r034) las dos ediciones dan 60,6–60,9 % al elegir el orden léxico y 50,8–51,4 % para los inicios gramaticales con la misma palabra. El azar da 50 %. | Con la segmentación disponible no podemos estimar el porcentaje de gramática escrita ni la contribución exacta del recitador. |
| ¿Qué ocurre al cambiar de contexto? | El paralelo del [ariki, el alimento y el ave](../mamari/cuatroTablillas.md) permite localizar cuatro pasajes sin voz. En [R151](../mamari/lineasCb.md) dos perfiles de ave conservan *manu rere*. | [R111](../mamari/verboFormula.md) no recupera de forma general la acción de alimentar. [R155](../mamari/bloqueCa8.md) falla al trasladar el orden a Ca8. |

La evidencia histórica ayuda a interpretar la distancia entre estas tareas. Guy (1999) evaluó la fiabilidad del testimonio de Metoro. Valério (2024) lo considera útil para proponer pistas, aunque una descripción de los dibujos puede dar palabras acertadas sin transmitir el enunciado original. Esa es la alternativa que la próxima prueba debe superar.

## Cuántas oportunidades hay para probar una frase

**Reanálisis exploratorio de R054.** La pregunta nueva es si los aciertos de las tres asociaciones se dan juntos en los mismos renglones. [R050](../mamari/orden.md) examinó una secuencia oral consecutiva. [R054](../mamari/especificidad.md) midió por separado las asociaciones de cada signo fuera de Mamari. Aquí reutilizamos los [emparejamientos guardados](../mamari/especificidad.json) y comprobamos la cobertura de los tres pares posibles y de la terna completa a escala de línea. El análisis es retrospectivo y no modifica el margen original de 0,08 de longitud relativa.

| Asociación propuesta | Pares en D1 y D2 | Segmentos orales comunes a ambas ediciones | Líneas que los contienen |
|---|---|---:|---:|
| 670 con *moe* | 16/38 y 15/38 | 15 | 12 |
| 008 con *ahi* | 16/57 y 16/57 | 16 | 10 |
| 711 con *ika* | 16/20 y 16/20 | 16 | 8 |

Se comparó el identificador de línea y la posición oral para cada término. Solo Ev3 W32, con *moe*, queda en D1 y fuera de D2. Un mismo segmento oral puede quedar cerca de grupos gráficos distintos al cambiar de edición. Ambas ediciones usan las mismas palabras. La coincidencia entre ellas mide estabilidad de la anotación.

En las **55 líneas de Tahua, Aruku-Kurenga y Keiti**, contamos por separado las líneas que contienen los signos en cualquier posición, las que contienen las palabras y la intersección. La última columna exige además que cada asociación tenga por lo menos un par en el resultado guardado de R054, dentro del mismo renglón. No se exige contigüidad, una misma frase ni un emparejamiento conjunto. Es un criterio deliberadamente amplio.

| Signos y palabras | Con todos los signos | Con todas las palabras | Con ambos conjuntos | Con todas las asociaciones de R054, D1 / D2 |
|---|---:|---:|---:|---:|
| 670, 008 · *moe, ahi* | 13 | 9 | 2 | 0 / 0 |
| 670, 711 · *moe, ika* | 4 | 23 | 2 | 1 / 0 |
| 008, 711 · *ahi, ika* | 5 | 11 | 5 | 4 / 4 |
| 670, 008, 711 · *moe, ahi, ika* | 2 | 8 | 1 | 0 / 0 |

**La terna aparece repartida.** Solo Bv8 y Aa1 contienen los tres códigos. En Bv8 falta *moe*. En Aa1 aparecen las tres palabras. Los grupos con 670 y 711 están en ese orden, G81 y G82 en D1, G83 y G84 en D2. En el registro oral, *ika* aparece en W55 y W78, y *moe* en W83. Se invierte el orden relativo de estos dos términos. Las tres palabras podrían pertenecer a partes diferentes del renglón. Aa1 contradice una sustitución mecánica que conserve ese orden. Las otras 53 líneas carecen de al menos uno de los tres códigos. No corresponde presentar esto como 55 traducciones fallidas.

**El par con mayor cobertura conjunta es 008 y 711.** Las cinco líneas contienen *ahi* e *ika*, y cuatro conservan ambas proximidades. El recuento inverso da cinco de once líneas. Por tanto, inferir los signos a partir de las palabras deja seis casos sin explicar.

| Línea | Orden de los signos | Orden oral | Observación |
|---|---|---|---|
| Br7 y Bv8 | 711 antes de 008 | *ika* antes de *ahi* | Mismo sentido en ambas líneas de B. |
| Er6 | 008 antes de 711 | *ahi* antes de *ika* | Sentido contrario al de B. Los signos están muy separados. |
| Aa8 | 711 a ambos lados de 008 | *ika* a ambos lados de *ahi* | Hay más de una elección posible. |
| Aa1 | 008 antes de 711 | *ahi* antes y después del primer *ika* | El orden oral es ambiguo y 711 carece de emparejamiento en R054. |

Solo consideramos inequívoco el orden cuando todas las apariciones de un elemento preceden a todas las del otro. Por ejemplo, en Aa1 hay *ahi* antes y después del primer *ika*. Las tres líneas inequívocas vienen de dos tablillas. Esta selección posterior a la inspección, el pequeño número de casos y la separación entre términos impiden afirmar que exista una expresión fija o una regla sintáctica. Una persona que describe figuras en orden también podría producir este resultado.

## Qué prueba cambiaría la conclusión

1. **Fijar el dato material.** Empezar por [Ca7, Gv4 y Hv11](contrasteHua.md). Dos lectores de las imágenes clasificarían por separado los trazos visibles sin ver la glosa propuesta. Conservar los desacuerdos y marcar las partes ilegibles.
2. **Buscar un contraste de significado.** Preferir dos pasajes con las mismas figuras principales y una sola diferencia gráfica. Formular por adelantado dos interpretaciones que pronostiquen resultados incompatibles. Por ejemplo, si una marca especifica vuelo, debe distinguir ave en vuelo de ave sin acción incluso cuando ambas imágenes permiten reconocer un ave. Los casos de Br2 y Cb10/Cb12 ya se utilizaron para formular esta pregunta.
3. **Reservar una familia textual completa.** Mantener juntas G/K y H/P/Q cuando comparten texto. Separar las familias antes de escoger las palabras, el margen o el sentido de lectura. Un caso que ya motivó la regla solo permite revisarla. Si faltan casos reservables, registrar esa falta de cobertura.
4. **Comparar con una descripción de la imagen.** Pedir a lectores que desconozcan la hipótesis que nombren solo lo visible. Otra referencia conserva la frecuencia y la posición de las palabras. La lectura propuesta debe acertar algo que ambas referencias dejen abierto, por ejemplo una acción, un participante o una distinción de número.
5. **Conseguir una comprobación externa.** Buscar una glosa histórica situada inequívocamente en un grupo concreto o una serie identificable por evidencia independiente. Registrar autor, informante, fecha, objeto, línea, sentido y relación entre copias. Un canto de tema parecido sin vínculo localizable no decide entre las opciones. Revisar las interpretaciones con hablantes y especialistas rapanui, distinguiendo el juicio lingüístico actual del testimonio histórico.

**Criterio para avanzar.** Una primera lectura parcial ganaría respaldo si anticipa una distinción de sentido que el dibujo por sí solo deja abierta, se verifica con una fuente que no intervino en su selección y vuelve a funcionar en otra familia sin reajustar la regla. Para defender el desciframiento del sistema habría que encadenar varias lecturas así y explicar pasajes nuevos, con sus excepciones y lagunas.

Hasta conseguir esa prueba, 007–*rei* sirve como control de conteo y 008/711 como control de orden. La comparación pendiente de 016/017 con *koti* y *kotia* es útil para revisar una hipótesis interna. Una foto mejor de Nb5 podría resolver una duda gráfica si se conservan los trazos. Ninguno de esos resultados basta, por sí solo, para adjudicar una traducción.

## Reproducción

Ejecutar `node docs/cobertura.js` desde la raíz y comparar con [cobertura.json](cobertura.json). El [programa](cobertura.js) lee las matrices de [R045–R046](../experimentos/Viento_lluvia.js) y los pares ya calculados de R054. Verifica que cada par corresponda a su signo y palabra. No selecciona alineaciones nuevas. D1 y D2 conservan el orden orientado al recitado en la matriz oral, incluso en el reverso de E. Las posiciones se numeran desde uno. Los renglones identifican la unidad de cobertura y pueden contener varias fórmulas relacionadas.

[Bitácora R157](../iteraciones/hitos.md#r157) · [Fuentes y procedencia](BIBLIOGRAFIA.md) · [Discrepancia de Gv4](contrasteHua.md)
