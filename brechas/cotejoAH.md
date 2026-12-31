# B751 · ¿Se pueden recomponer las demás glosas con dos fragmentos de un relato?

31 de diciembre de 2026 · [Resultados por glosa](tramosAH.tsv) · [Todos los cortes](divisionesAH.tsv) · [Control de vocabulario](formasRua.tsv) · [Programa](cotejoAH.cjs)

**No apareció otro caso tan extenso como el de la posición 20 de A.** En nueve textos distintos del Rapa Nui Corpus y en la transcripción latina de E, ninguna glosa evaluable se reconstruye con dos tramos de al menos tres palabras cada uno. Al admitir un tramo de solo dos palabras aparece un caso nuevo en A3 en un relato de Oroi. Depende de la separación de palabras y de invertir dos fragmentos de la misma oración.

## Muestras usadas

| Código | Alcance |
|---|---|
| R | 568 filas de nueve textos completos de la [copia de trabajo de R201](../serie022/corpus.md). Se incluyen ariki01–03, ethnology01, 02 y 04, y tradiciones07, 11 y 18. Proceden de las colecciones de Métraux y Englert. Se compara solo el rapanui. |
| E | 1 597 renglones, 16 200 palabras antes de normalizar, de la sección de Barthel en [Scheuermann V8-1.4](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=58), desde el encabezado inicial de E hasta antes de Thomson. E sirve de comparación interna y no se cuenta como confirmación externa de Tori 4. |

La vista disponible de *corpus_rapanui.csv* alcanzó los primeros mil registros. No fue posible descargar el archivo completo ni comprobar de nuevo su huella de bytes. De ese tramo se conservaron los textos completos al margen del manual escolar, retirando la copia idéntica ethnology03 y el fragmento de ethnology05. Los identificadores se fijan en el programa. No se generaliza a las 95 páginas del inventario. El texto agrícola que motivó la prueba de [B748](bloquesA.md) queda fuera de estas dos muestras.

## Prueba

Se compararon 21 posiciones en cada columna de [la tabla 1 de 2015](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=4). Las 42 versiones incluyen coincidencias entre A y H y no constituyen 42 fuentes independientes. En cada fila se buscó el máximo tramo continuo. La segunda prueba deja fuera las versiones con lagunas. Se admite descartar cero, una o dos palabras iniciales y se prueban todos los cortes del resto. Cada bloque debe estar completo dentro de una fila. Se permite un intervalo entre ellos y se admiten tanto el orden directo como el inverso, dentro de una fila o de dos consecutivas del mismo texto. Se prohíbe reutilizar una palabra. Las unidades de fila de R y E son distintas. El tamaño del intervalo no se interpreta como una distancia lingüística equivalente.

Hay **29 versiones** sin lagunas con longitud mínima para ensayar 2+2 y **13 versiones** para 3+3. Se separan las dos condiciones para no exagerar el número de pruebas posibles.

| Prueba | R | E |
|---|---|---|
| Glosa completa de dos palabras o más en una fila | Ninguna | H3 en dos sitios |
| Posiciones con dos tramos de al menos tres palabras | Ninguna | Ninguna |
| Al menos dos por tramo, sin abrir palabras unidas | Ninguna | H3, A3, H5 y A5 |
| Al menos dos por tramo, admitiendo siete separaciones | A3 | H3, A3, H5 y A5 |

La glosa de una sola palabra H12 se recupera cuatro veces en R y dieciséis en E. Se excluye del resultado de frases completas. Que los dos criterios recuperen las mismas etiquetas en E no convierte las coincidencias en varias pruebas independientes. La sucesión H5 en E ya se había estudiado en [B743](contextoH.md). Aquí sirve de control del programa.

## El único corte externo y por qué importa

En la [oración 25 del episodio de Oroi de Englert](https://rapanui.polycorpora.org/tradiciones11), la mención del lazo de cuerda contiene *i te pú*. Más adelante se describe la entrada del pie mediante *kiroto*. Al dividir la última palabra en dos, los grupos comienzan en los puestos 14 y 32. Para formar A3 hay que poner primero el segundo grupo. El texto conserva una acción y un objeto compatibles con la explicación. No contiene A3 como una frase continua. Hay quince palabras entre los bloques.

El [relato de Métraux, oración 50](https://rapanui.polycorpora.org/ethnology02), permite comprobar también el uso de *pu* para el lazo. Sin embargo, la forma H3 se encuentra completa en [E 63.23 y 63.32](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=63) en escenas de Ira que describen la colocación de un adorno en una abertura. La misma expresión espacial no identifica por sí sola el episodio de la trampa ni convierte el dibujo en la palabra para un lazo.

También se recuperan las tres últimas palabras de A7 y H9 en la [oración 42 de la lucha de los Hanau Eepe](https://rapanui.polycorpora.org/tradiciones18). El marco es de combate. La coincidencia parcial no localiza el origen de la glosa completa. Las dos versiones proceden de la redistribución de la misma fórmula entre posiciones señalada por Horley y López Labbé.

## Cómo reproducirlo

Se usa el CSV con las columnas de [R201](../serie022/plan.md), el texto de las [páginas 58–74 preparado para B736](vakaE.md#repetir-el-recuento) y una tabla local de 21 líneas sin cabecera. Para cada línea de *columnas.tsv* escribir el número, H y A separados por tabuladores. Usar la tabla impresa, no las paráfrasis de la prosa. Escribir en minúscula, separar palabras por un espacio, quitar puntuación y diacríticos, dividir guiones e ignorar la glotal. Mantener *ng* para ŋ. No modernizar letras ni corregir las partículas. En A15 conservar *take*.

Para H, reemplazar por un signo de interrogación cada palabra incompleta. En H9 se marcan los puestos 2 y 5, en H14 los puestos 2, 4 y 5, en H16 los puestos 1 y 2, en H19 el 9 y en H20 el 10. Los puntos suspensivos cuentan como una posición desconocida. Mantener la secuencia unida *iku* de H19. Lo dudoso no funciona como comodín. Se conservan los tramos seguros para la prueba continua. La prueba de dos bloques excluye siempre esas cinco filas.

La columna de segmentación 0 conserva las uniones gráficas. La 1 permite separar únicamente *iroto, kiroto, ite, kite, ote, hakaopo* y *uruuru* en la fuente de comparación. Así se evalúa la sensibilidad a convenciones de escritura. Las separaciones no son análisis morfológicos seguros. Los inicios se cuentan desde 1 en la fila ya normalizada. En el TSV de máximos se indica el inicio en la glosa, seguido de @, la primera localización y la frecuencia tras x. En los cortes, D es directo e I inverso.

```sh
node brechas/cotejoAH.cjs --pruebas
node brechas/cotejoAH.cjs corpus_rapanui.csv paginas58-74.txt columnas.tsv --verificar
```

Node.js 20 o posterior. Sin la opción final se regeneran los tres TSV. Las ocho pruebas internas cubren el orden inverso, las lagunas, los solapamientos y las fronteras. No se redistribuyen las transcripciones. El modelo detecta coincidencias literales bajo esas reglas. No decide si dos textos comparten un episodio por tradición oral ni detecta paráfrasis libres.
