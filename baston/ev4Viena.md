# Dos tortugas escritas y dos menciones en Keiti

**B94 · 27 de diciembre de 2026** · [Plan B93](planAbreviatura.md) · [Programa](ev4Viena.js) · [Resultados y alternativas](ev4Viena.json)

El emparejamiento central de Ev4 ya figuraba en [R171](../mamari/huri002.md). Aquí se contrasta el intervalo ampliado con la propuesta de abreviación y la transcripción de Viena.

**Ev4 ya contiene dos 280 distintos para las dos menciones orales de *honu*.** Queda abierta una cuestión diferente, si 002 reemplaza una tercera figura en otra versión de la tradición. No hay que añadir una tercera palabra al registro de Metoro para explicar las dos que están documentadas.

## Qué comparó Wieczorek

La [figura 4 y la discusión de Wieczorek, 2017, pp. 60–61](https://www.academia.edu/43898559/Putative_duplication_glyph_in_the_rongorongo_script) proponen una función de repetición para una de las formas que Barthel clasifica como 002. La comparación abreviada de la figura no cuenta todos los signos del pasaje. Al recuperar la secuencia más larga se observa lo siguiente.

| Fuente | Introducción | Tramo de interés en el orden del impreso | Continuación |
|---|---|---|---|
| [Keiti, Ev4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66) | 380.001 | 280 – 001 – 280 – 002 – 001 | 380.001 – 001f |
| [Pequeña Viena, Na3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=85) | 380.001.052 | 280? – 001 – 280? – 001? – 280? – 001? | Laguna, luego 001.006 |

En D1 solo Ev4 G6 presenta el marco 380.001, cinco grupos, 380.001 y 001 numérico. D2 tiene 000.001 en el primer extremo. En Na3 los tres presuntos 280 están marcados con duda en el libro y no se conservan como 280 en ninguna de las dos matrices. El comienzo también difiere y hay una laguna a la derecha. El texto de Viena se localiza por la cita, el inicio y la continuación, pero no se recupera un marco exacto común por ambos flancos. La relación propuesta sigue siendo posible. Estas fuentes no bastan para demostrarla independientemente.

## Proyección fijada de antemano

El arreglo oral de Ev4 invierte el orden de los **grupos** del impreso y conserva el orden de componentes dentro de cada grupo. El programa verifica esta propiedad frente a las dos matrices. En D1 son 42 grupos, en D2 son 43. El [recitado publicado, sección XIII, indicación manuscrita p. 288](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=30) tiene aquí dos menciones separadas por *te henua*. El número 430 del diccionario **oral** en W42 corresponde en este pasaje a *paka* y no al glifo 430.

| Signo en orden oral | G en D1 / D2 | Centro proyectado | Mención de honu | Desvío |
|---|---|---|---|---:|
| Primer 280 | 34 / 35 | W43 | W42, *te honu paka* | 1 |
| Segundo 280 | 36 / 37 | W45 | W44, *te honu* | 1 |

Ambas menciones se cubren con grupos distintos en el margen fijado de dos. Ninguna está exactamente en el centro proyectado. Por posición, el 002 también se proyecta a W42. Sería circular darle la mención solo por su proximidad, ignorando el primer 280.

## Control exploratorio con los extremos

Contar nueve componentes e invertirlos uniformemente, exigiendo 380 como los dos extremos, no recupera una alineación. Si se mantienen enteros los dos 380.001, hay tres ventanas con cinco grupos interpuestos en D1. Solo una, G31–37, carece de otro 380.001 en el interior. No se puede repetir el control estricto en D2 porque el extremo está incompleto.

En la voz hay dos ventanas con *kiore* y *henua* en cada par exterior y cinco segmentos internos. Empiezan en W38 y W45. Se dejó libre el orden de las dos palabras exteriores. En la primera, los dos grupos 001 interiores coinciden con segmentos que contienen *henua*. En la segunda solo uno lo hace. Este control fue diseñado viendo el pasaje. Selecciona la primera opción sin usar *honu*, pero no es una predicción ciega.

| Posición interna | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Grupos G32–36 de D1 | 001 | 002 | 280 | 001 | 280 |
| Segmentos W40–44 | *te henua* | *te maitaki* | *te honu paka* | *te henua* | *te honu* |

El paralelo da una razón para estudiar por separado el 002 y el calificativo oral. No establece que *paka* traduzca un componente, que *maitaki* sea el valor convencional de 002 ni que 280 se pronunciara siempre *honu*. El registro de Jaussen puede ser abreviado, como se documentó en [R217](../mamari/registroJaussen.md). Dos menciones con otras palabras interpuestas en Keiti no son la voz de dos signos adyacentes en el Bastón.

Comprobar con `node baston/ev4Viena.js --verificar`. La inspección de los interrogantes y de las palabras impresas se hizo sobre las dos ediciones digitales del libro de Barthel.