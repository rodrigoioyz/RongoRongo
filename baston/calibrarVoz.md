# ¿Se distingue la clase de construcción en otra tablilla?

**B125 · 27 de diciembre de 2026** · [Plan](planPapeles.md) · [Etiquetas](marcosVoz.md) · [Código](calibrarVoz.js) · [Resultados por línea](calibrarVoz.json)

**La comparación no supera el criterio previo.** Las etiquetas del recitado tienen algún poder local, especialmente en Aruku Kurenga. La dirección no se mantiene en las cuatro tablillas.

| Pieza apartada | Principal D1 | Principal D2 | Líneas evaluables D1 / D2 |
|---|---:|---:|---:|
| A, Tahua | 47,4 % | 28,5 % | 11 / 9 |
| B, Aruku Kurenga | 71,6 % | 60,8 % | 11 / 11 |
| C, Mamari | 40,8 % | 31,3 % | 6 / 4 |
| E, Keiti | 62,5 % | 75,0 % | 4 / 2 |
| Media por pieza | **55,6 %** | **48,9 %** | 32 / 26 |

Se entrena en tres piezas y se puntúa la cuarta. Cada predicción compara dos posiciones de la misma línea. Acierta cuando el código que se proyecta sobre *kua* tiene puntuación mayor. Los empates valen medio. Las líneas pesan igual dentro de cada pieza, luego cada pieza pesa un cuarto. No se supone que la proyección proporcional sea una alineación conocida.

La puntuación de un código es la media de sus etiquetas binarias (uno para la primera clase) menos la proporción de esa clase **en la línea de cada observación**, con al menos tres apariciones repartidas por dos líneas. Se excluye del entrenamiento por completo la pieza evaluada. Las puntuaciones de `exterior` se recalculan con las cuatro solo para aplicarlas después fuera de esas piezas.

| Prueba | Media observada | Percentil 95 al rotar | Fracción de cola corregida | Rotaciones utilizables |
|---|---:|---:|---:|---:|
| Principal D1 | 0,556 | 0,642 | 0,257 | 1986/1999 |
| Principal D2 | 0,489 | 0,646 | 0,553 | 1972/1999 |
| Ampliada D1 | 0,510 | 0,565 | 0,410 | 1999/1999 |
| Ampliada D2 | 0,605 | 0,565 | 0,0025 | 1999/1999 |

La versión ampliada D2 destaca, pero en Tahua marca 47,3 % y la señal global no se reproduce en D1. Se conservan los cuatro resultados. La fracción de cola es (1 + controles iguales o superiores) / (1 + controles evaluables). Cada rotación conserva las secuencias orales locales de cada línea con retorno circular y recalcula las puntuaciones. Se dejan fuera réplicas sin pares en alguna pieza. No es una prueba de independencia entre textos relacionados.

La [comparación de los calendarios polinésicos](https://academic.oup.com/book/58672/chapter/485388496) documenta usos de *kua* y *ku* por Metoro. El hecho de que una partícula tenga usos aspectuales no asegura que su presencia en el recitado esté codificada sobre la madera. La [gramática de Kieviet](https://langsci-press.org/catalog/view/124/303/581-1.pdf) distingue predicación y clase léxica. Esta prueba solo contrasta los contextos de [B124](marcosVoz.md).

Ejecutar `node baston/calibrarVoz.js --verificar` después de B124. La semilla es 123076 y se reinicia para igualar los desplazamientos de la misma voz en cada comparación.