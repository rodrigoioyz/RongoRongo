# R217 · ¿Se acorta el registro a partir de Mamari?

24 de diciembre de 2026 · [Guy, 1999, p. 128](https://doi.org/10.3406/jso.1999.2083) · [Programa](registroJaussen.js) · [Recuentos y grupos](longitudRegistro.json) · [Prueba de vecinos](sensibilidadMetoro.md)

**El registro contiene alrededor de un 31 % menos de unidades orales por posición gráfica después de la primera línea recitada de Mamari que en las dos tablillas anteriores.** Entre las dos piezas anteriores también se aprecia una caída. Con estos testimonios no se puede estimar cuánto omitió Jaussen.

## La nota y el recuento

Al final de la primera línea recitada de Mamari, Jaussen anotó que procuraba consignar solo la palabra esencial de cada signo y que había procedido de manera similar en Keiti (Barthel, 1958, p. 191, citado en Guy, 1999, p. 128). Guy no observa la reducción drástica que esperaba y plantea que Metoro pudo extender el canto mientras Jaussen lo condensaba. Carecemos de una versión simultánea íntegra para medir cualquiera de los dos procesos.

Se sigue el orden de las matrices orales, B, A, C y E. En C figura primero Cb1. Se reserva esa línea para evitar fijar el instante exacto en que habría cambiado la toma de notas. Se cuentan las apariciones de identificadores orales, incluidos los ceros orales, y por separado los segmentos y grupos gráficos, incluidas las lagunas. El cociente se calcula sobre los totales. Los identificadores pueden conservar anotaciones, y la segmentación es editorial. No son una medida directa de palabras pronunciadas ni una reproducción del recuento de Guy.

| Tablilla | Líneas | Unidades orales | Segmentos | Unidades por segmento | Por grupo D1 | Por grupo D2 |
|---|---:|---:|---:|---:|---:|---:|
| Aruku-Kurenga, B | 22 | 4.826 | 1.093 | 4,42 | 5,06 | 5,11 |
| Tahua, A | 16 | 5.521 | 1.552 | 3,56 | 4,07 | 4,08 |
| Mamari, C | 28 | 2.386 | 802 | 2,98 | 3,10 | 3,06 |
| Keiti, E | 17 | 2.049 | 777 | 2,64 | 3,12 | 3,17 |

| Corte | Líneas | Unidades orales | Grupos D1 / D2 | Por grupo D1 / D2 |
|---|---:|---:|---:|---:|
| B y A | 38 | 10.347 | 2.309 / 2.297 | 4,48 / 4,50 |
| Cb1 | 1 | 101 | 30 / 28 | 3,37 / 3,61 |
| Resto de C y toda E | 44 | 4.334 | 1.397 / 1.399 | 3,10 / 3,10 |

El descenso es del 30,77 % en D1 y del 31,23 % en D2. Incluyendo Cb1 en el tramo final se obtienen 3,108 unidades por grupo en ambas. Retirar el identificador 640 de W14 en Cb4, una posible anotación, deja el resultado principal en 3,10 en las dos ediciones.

Guy (p. 131) distingue las ligaduras de los signos dañados. Como aproximación, si se excluyen del denominador todos los grupos vacíos o con algún componente 0 o 999 y se conserva íntegro el numerador oral, la caída se reduce a **27,39 % y 26,20 %**. No tenemos la correspondencia exacta entre cada laguna y la voz.

## ¿Lo explica la selección de figuras?

Se agrupan los códigos completos sin lagunas, usando valores absolutos. Para cada aparición se toma la longitud del segmento más cercano al centro proporcional del grupo, con los empates asignados al segmento posterior. Un mismo segmento puede servir a dos grupos. Para cada tipo presente al menos m veces en cada período se comparan sus medias. Cada tipo pesa una vez.

| Mínimo por período | Tipos con media menor después, D1 | D2 |
|---|---:|---:|
| 3 | 54 de 60 | 59 de 62 |
| 5 | 38 de 40 | 41 de 42 |
| 10 | 18 de 18 | 17 de 17 |
| 5, desplazando media línea la voz | 37 de 40 | 42 de 42 |

El último control desplaza los segmentos de cada línea circularmente en la mitad de su longitud, redondeada hacia abajo. Romper la proximidad entre grupo y voz conserva casi toda la diferencia. El acortamiento es general y no exige una selección de palabras específica de cada signo. La identidad del texto, el momento del recitado y su transcripción cambian juntos.

## Consecuencia para la interpretación

La prueba de vecinos opera sobre lo que quedó registrado. Una abreviación selectiva podría debilitar las conexiones entre palabras próximas incluso si el recitado completo las contenía. La reducción de longitud observada tampoco identifica qué clase de información se habría perdido. Para distinguir el efecto de la toma de notas del contenido harían falta registros paralelos de un mismo pasaje o una comprobación documental de las omisiones.

Ejecutar `node mamari/registroJaussen.js`. Los datos proceden de [Viento_lluvia.js](../experimentos/Viento_lluvia.js). Para cotejar el archivo de resultados guardado se usa `node verificar.js`.

En la p. 129, Guy atribuye a Barthel la impresión de una mayor verbosidad en Mamari y Keiti. La extensión de ciertos fragmentos y la media de unidades por posición son medidas distintas. La [prueba de vecinos por período](vecinosPorPeriodo.md) examina si al separar estas muestras se detecta una dependencia local.
