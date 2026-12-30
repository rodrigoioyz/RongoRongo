# Cotejo dirigido de la edición de análisis

Inspección adicional asistida por IA de las páginas impresas, con acceso a las claves. Se seleccionaron dificultades ya conocidas. La inspección no es ciega y no permite estimar la frecuencia global de errores. La columna «margen» reproduce la paginación del cuaderno según Barthel. Se consultó la [edición de 1958, pp. 169–225](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf), sin acceso directo al autógrafo. Las posiciones empiezan en uno.

| Localizador | Página impresa | Margen | Evidencia y decisión |
|---|---:|---:|---|
| Br4.19, palabra 6 | 174 | 102 | Se ve *utu*, código 187. En Br4.25, margen 103, figura *gutu* en el mismo entorno *manu … huki*. Se conservan ambas grafías. |
| Bv9.24, palabra 3 | 180 | 142 | Se lee *metimeti*. Cambió la etiqueta del código 382, sin cambiar su única posición. |
| Bv12.22 | 181 | 150 | *haú* precede a la indicación alemana de que *ua* está tachado. Queda *haú hia*, también en Bv12.26. El código operativo de *haú* es 66. |
| Er5.37 | 196 | 274 | Hay tres aes en *haaati*, frente a dos en *haati* de Er5.45. Se adoptó 371. Bv11.10, p. 181, también presenta tres aes y lleva el código 401. |
| Er7.40 original, Er7.43 revisado | 197 | 278 | En *i te hatu hoi* se conserva *i*, código 2. Se repusieron cuatro segmentos tras el 13 y se retiró la posición vacía que representaba la cifra 2 en el 21 original. En Er6.39, margen 276, la cifra que sigue a *marama* tampoco recibe valor verbal. |
| Ev2.12–13 originales, Ev2.12 revisado | 198 | 284 | No hay raya entre *aveave* al fin de renglón y *te kahi* al inicio del siguiente. Se computan tres palabras en un segmento. |

Las rayas del cuaderno facilitan la localización de los signos (Barthel, p. 176). Los segmentos pueden abarcar desde una palabra hasta una oración (p. 199). Los paréntesis tampoco bastan para excluir texto. En Er8.8 y Er9.13 (p. 197) se retuvieron formas parentéticas sin indicación explícita de tachadura.

## Control de las etiquetas

El código 574 reúne *hahaua* (Aa2.54) y *hahaúa* (Aa2.59, Aa3.62 y Aa5.50), pp. 187–188. A la inversa, 26 etiquetas simples se reparten entre varios códigos. La coincidencia gráfica tampoco prueba identidad léxica. Kieviet (2017, pp. 19–20, 31, 71) documenta la variación en la escritura de la nasal velar, la oclusión glotal y la cantidad vocálica. Su registro moderno de *ŋutu* ‘boca’ ofrece un término de comparación para *gutu*. No autoriza a restituir una consonante en Br4.19 ni a traducir un signo.

El control `etiquetas.py` aplica el parche en memoria, conserva 574 y agrupa únicamente las etiquetas simples idénticas, respetando mayúsculas y acentos. Elige el código más frecuente y, en empate, el menor. Con 37 posiciones recodificadas entre 14.709, los 691 códigos pasan a 663. Se mantienen las semillas y los ajustes de la réplica. La columna de referencia de `etiquetas.json` procede del archivo previo de resultados. Solo se calculó la variante agrupada.

| Medida | D1 base | D1 agrupada | D2 base | D2 agrupada |
|---|---:|---:|---:|---:|
| Aciertos de 83 con posición | 78 | 78 | 78 | 78 |
| Aciertos de 83 sin posición al puntuar | 55 | 55 | 53 | 54 |
| Casos del glosario | 2.644 | 2.675 | 2.636 | 2.636 |
| Acierto | 40,4 % | 40,0 % | 40,1 % | 40,0 % |
| Cobertura de referencia | 14,6 % | 14,5 % | 14,8 % | 14,6 % |

En D2, B pasa de 13 a 14 identificaciones sin posición al puntuar. Los glosarios se aprendieron de nuevo y pueden cambiar los casos evaluados. Esta comparación se limita a identificación y glosario. No se recalibró la prueba de vecinos para esta recodificación.

Kieviet, P. (2017). [*A grammar of Rapa Nui*](https://doi.org/10.5281/zenodo.235525). Studies in Diversity Linguistics 12. Berlin, Language Science Press.

## Dos productos de las mismas sesiones

El diseño es descriptivo y posterior a la observación de algunos ejemplos. Se escogió la [p. 32 del repertorio de Jaussen](../Jaussen_1893_CSIC.pdf#page=36) (p. 36 del PDF) y se inventariaron todas sus entradas. Hay diez filas en la columna izquierda (A) y once en la derecha (I). A9 solo tiene glosa francesa. Las veinte restantes se compararon por orden de palabra con las etiquetas operativas del [corte de 98 segmentos](../analisis/recitado_98.json). Los códigos de las dos columnas son locales a la página y no identifican tablillas.

Se normalizaron mayúsculas, espacio en blanco y punto final, sin cambiar letras, tildes, guiones ni divisiones de palabras. En I3 se segmentó la inicial como partícula separada. Se excluyeron de la coincidencia las ventanas que contienen la etiqueta múltiple 574. No se atraviesan límites de segmento. Estas son coincidencias con el vocabulario digital, que ya incorpora decisiones editoriales. No se estiman equivalencias entre dibujos.

| Fila | Palabras | Segmentos iguales | Casos dentro de un segmento mayor |
|---|---:|---|---:|
| A1 | 6 | — | 0 |
| A2 | 4 | Aa6.30 | 0 |
| A3 | 3 | — | 0 |
| A4 | 1 | — | 15 |
| A5 | 1 | Er6.9 | 177 |
| A6 | 1 | — | 1 |
| A7 | 6 | — | 0 |
| A8 | 7 | Br7.26 | 0 |
| A10 | 3 | Br8.35 | 0 |
| I1 | 5 | — | 0 |
| I2 | 3 | Ca14.26, Er6.38 | 3 |
| I3 | 4 | — | 0 |
| I4 | 5 | — | 0 |
| I5 | 5 | — | 1 |
| I6 | 3 | — | 0 |
| I7 | 3 | — | 2 |
| I8 | 4 | — | 0 |
| I9 | 2 | — | 0 |
| I10 | 4 | — | 1 |
| I11 | 4 | — | 0 |

Cinco de veinte entradas coinciden con segmentos completos en seis lugares. Otras cinco solo se localizan dentro de segmentos mayores. Las diez restantes no tienen coincidencia bajo esta regla. No son diez errores demostrados. La p. 32 mezcla formas muy frecuentes con secuencias extensas, y ni la selección ni la fuente son independientes del recitado.

- **A8.** *Koia ra kua hai ki tona matua* coincide en Br7.26 (Barthel, 1958, p. 176, margen 110). Jaussen traduce la expresión como una predicación sobre el afecto hacia el padre. La traducción se atribuye a la edición. El ejemplo basta para advertir que la glosa puede ser una oración. No establece que un grupo gráfico codifique las siete palabras.
- **A2 e I8.** *Mai tae oho mai* coincide con Aa6.30. En Aa6.31 la única aparición de *hikuti* lleva un numeral unido y dos palabras iniciales adicionales respecto a I8 (p. 189, margen 214). En el repertorio ambas entradas están en columnas distintas. La coincidencia del primer segmento y la proximidad del segundo son compatibles con una reorganización por temas. No prueban por sí solas el origen de cada dibujo.
- **A10 e I5.** La primera entrada coincide con todo Br8.35 (p. 176). La segunda ocupa solo parte de Aa1.21 (p. 186). Es importante declarar el criterio de coincidencia antes de contar.

### Dos grafías con distribución desigual

En Jaussen, p. 29, columna derecha, figura *te maitai*. El vocabulario de análisis registra *maitai* una sola vez, al inicio de Bv8.14 (p. 179), y *maitaki* 101 veces, 100 con el código 47 y una con el 211. Como segmentos completos hay cero casos de la primera secuencia con artículo y 24 de la segunda. Entre estos últimos están Ev3.1, Ev3.4 y Ev3.7 (p. 198). No se ha alineado ningún dibujo particular de la lista con esas posiciones. Ni el recuento ni la proximidad formal permiten decidir la lengua de cada caso. Véanse [Kanada y Horley et al.](../BIBLIOGRAFIA.md).

### Numerales y cortes de palabra

La variante ya prevista por el programa de numerales se recuperó para el corte de análisis. Se añaden los pares contiguos de códigos 7 y 8 o 7 y 336 dentro del mismo segmento, sin incorporar toda aparición aislada de un numeral. Aparecen cinco secuencias *e rua* y dos *e toru*. Solo una corresponde a Mamari, en Ca13.10. Se conservan las exclusiones iniciales y el margen de dos segmentos.

| Conjunto | Menciones antes y después | Pares D1 / D2 después | p por giro D1 / D2 después | p por etiqueta en ambas |
|---|---|---|---|---:|
| C | 32 → 33 | 16 / 17 | 0,000011 / 0,000002 | 0,0093 |
| A, B y E | 34 → 40 | 6 / 6 | 0,223 / 0,221 | 1 |
| C sin Ca6–8 | 24 → 25 | 12 / 11 | 0,00025 / 0,00094 | 0,083 |

El número de pares permanece igual. Los denominadores cambian y también la referencia por giro fuera de C. El seguimiento de las etiquetas y la ampliación de numerales son controles separados. Ninguno sustituye el análisis principal.

## Cómo comprobarlo

Ejecutar desde la raíz del suplemento conforme al [entorno de la réplica](../README.md). Usar una carpeta nueva para el control, o aprovechar el corpus corregido de una ejecución previa.

```sh
python articulos/metoro/filologia/repertorio.py
python articulos/metoro/filologia/etiquetas.py
python articulos/metoro/replica/reproducir.py . control
node articulos/metoro/filologia/numerales.cjs control/corpus
```

Comparar los tres resultados con [repertorio.json](repertorio.json), [etiquetas.json](etiquetas.json) y [numerales.json](numerales.json). En las ubicaciones, el primer número tras el punto es el segmento de la línea revisada y el segundo, si lo hay, es la palabra inicial. Los índices comienzan en uno.

Para comprobar también la lectura de las veinte filas, transcribir las expresiones en cursiva en un archivo UTF-8 con una fila por entrada, primero a la izquierda y luego a la derecha. Sustituir la fila A9 por un guion. Conservar el guion interior de I9. Usar `python articulos/metoro/filologia/repertorio.py --lectura lectura.txt`. El programa compara la longitud y la huella SHA-256 de cada cadena normalizada con [huellas.json](huellas.json) y señala las filas discrepantes. Estas huellas fijan una lectura y permiten detectar cambios. No certifican que la lectura sea correcta.

## El caso 009 en Fischer

Barthel (1958, pp. 201–202, tipo a, fila 4) asocia 9 con *rangi*. Los números 23 y 490 remiten a la entrada del repertorio y a la página del vocabulario de Englert. Ninguno cuenta casos. Jaussen (1893, p. 22, sección *Ciel*) imprime *Ragi*. En la misma línea del recitado impreso aparecen *ragi* (Ab1.12, 20, 21 y 22) y *rangi* (Ab1.29), Barthel, p. 181, margen 154. Se conservan los códigos 4 y 436.

[Fischer (1997), pp. 227–228 y n. 16](../fuentes/FISCHER.md) propone aproximadamente un 95 % de constancia para este ejemplo. [Valério (2024), tabla 10.2](https://academic.oup.com/book/58672/chapter/485388496) mantiene abierta la interpretación semántica. El problema estadístico es previo a la traducción. ¿Cuántos grupos se pueden emparejar con un segmento distinto en la misma línea?

### Regla de comparación

Se buscó 009 explícito, solo o dentro de un grupo, en valor absoluto. No se descomponen 591 ni 599. Los ceros ocupan su lugar y se marcan como lagunas. Hay 119 apariciones de *ragi* y una de *rangi*, repartidas en 119 segmentos. Se cuenta un segmento una sola vez. A diferencia de [R180](https://github.com/rodrigoioyz/RongoRongo/blob/2c1897d4c90bd51bf629b3e6037257677a98582f/mamari/figuras290.md#r180) y [R191](https://github.com/rodrigoioyz/RongoRongo/blob/2c1897d4c90bd51bf629b3e6037257677a98582f/mamari/nukuRagi.md), se usa la versión cotejada completa y se prohíbe reutilizar un segmento o grupo. La comparación se eligió después de conocer la hipótesis y es descriptiva.

Para un grupo *i* de *G* y un segmento *j* de *S*, con índices desde uno, la distancia es el valor absoluto de *(i − ½) − (j − ½) G/S*. En cada línea se maximiza el número de parejas en orden. A igualdad, se minimiza la suma de distancias y después se eligen los índices menores en orden lexicográfico. El margen de 2,5 grupos procede de la identificación de líneas. Se incluyen también 1 y 4 para mostrar cuánto afecta la elección de ventana.

| Medida | D1 | D2 |
|---|---:|---:|
| Grupos que contienen 009 | 93 | 89 |
| Pares a distancia ≤ 1 | 49 | 50 |
| Pares a distancia ≤ 2,5 | 77 | 78 |
| Media de pares con giros, margen 2,5 | 24,68 | 24,95 |
| Solo *ragi* a distancia ≤ 2,5 | 76 | 77 |
| Pares a distancia ≤ 4 | 87 | 84 |
| Máximo posible en la misma línea, sin límite de distancia | 88 | 84 |

La media de referencia suma, por línea, los promedios de **todos** los giros de los segmentos incluida la identidad. Cada giro conserva el número de menciones y la disposición circular interna. No es una comparación con textos independientes. El límite superior suma el menor de los dos recuentos en cada línea. Aun sin exigir proximidad, como máximo coinciden el 94,6 % y el 94,4 % con esta definición. La proximidad de esos límites al 95 % no valida la estimación histórica.

En Bv10 hay dos grupos para un segmento. En Ab5 hay tres para dos. En Ca1 hay dos y en Ev1 uno sin ninguna de las dos grafías en sus líneas. Los cuatro déficits suman cinco en ambas transcripciones. Guy (1999, fig. 2) advirtió un problema de límite entre Ev1 y Ev2. Los segmentos Ev2.2 y Ev2.3 sí contienen *ragi*. No se trasladan para mejorar el resultado.

A distancia 2,5, los grupos simples aportan 18/25 y 20/25 coincidencias, los compuestos 56/65 y 55/61 y los incompletos 3/3 en cada edición. La presencia de 009 en un grupo de varios componentes no basta para identificar la figura que ocupa la parte superior o demostrar que Metoro omitió la inferior. Tampoco se deriva una lectura de *rangi*.

## Numerales y partes de una figura

Las coincidencias de esta tabla exigen contigüidad dentro del segmento. El número que sigue al nombre de la línea es el índice en la versión corregida. Los números de entrada 244 y 250 son los de Barthel.

| Expresión | Localizadores | Barthel (1958), páginas impresas |
|---|---|---|
| *nuku rua* | Ab6.13, 58, 66, 106 y Aa5.52, 88 | 184–185, 188 |
| *nuku erua* | Aa2.3 y Cb1.16 | 186, 190 |
| *manu kake rua* | Ab5.19, Aa3.58, Ca14.26, Er6.38 y Ev5.6 | 184, 187, 193, 197, 198 |
| *hikuti erua* | Aa6.31 | 189 |

De los 34 casos de *rua* como palabra separada, cinco llevan *e* inmediatamente antes en el segmento. Los dos de *toru* llevan *e*. Agregar todo *rua* sumaría 29 menciones potenciales a una sola clase. Se mantienen los objetivos originales. En la p. 32 del repertorio de Jaussen, I2 e I8 ilustran un ave de dos cabezas y un pez de dos colas. Barthel (pp. 206, nn. 2–3 y 209, tipo f, fila 85) discute estos referentes. Una expresión cuantitativa puede describir dos partes de una figura sin que haya dos grupos iguales seguidos. Las cinco ocurrencias internas de *manu kake rua* y los tres segmentos completos de I2 responden a reglas de búsqueda diferentes.

[Programa](formas_009.py) · [Concordancia, denominadores, parejas e histogramas de giros](formas_009.json). Desde la raíz, ejecutar `python articulos/metoro/filologia/formas_009.py`. Se requiere NumPy. Los resultados no cambian las matrices ni los filtros del contraste de numerales.

## Efecto de ampliar la clasificación gráfica

[Barthel (1958, p. 162, n. 8, continuación en la p. 163)](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=173) analiza los tipos 590–599 como personificaciones con 9. El segundo control conserva las mismas reglas de M20 y acepta grupos con 009 **o** cualquiera de esos diez números. Cada grupo se cuenta una vez. Esta clasificación sigue una propuesta del investigador. Las matrices no conservan todas sus distinciones de variante y soporte.

| Inventario ampliado | D1 | D2 |
|---|---:|---:|
| Grupos candidatos | 116 | 111 |
| Pares a distancia ≤ 1 | 57 | 60 |
| Pares a distancia ≤ 2,5 | 94 | 93 |
| Media de giros, margen 2,5 | 30,36 | 30,35 |
| Pares a distancia ≤ 4 | 105 | 102 |
| Máximo dentro de línea | 107 | 103 |

El comienzo de Br1 ilustra la diferencia (Barthel, pp. 47, 173 y 211). Las dos transcripciones registran 595 en el primer grupo y 595 con 001 en el sexto. Hay *ragi* en los segmentos 1 y 5. Al ampliar el inventario, Br1 pasa de cero a cinco pares en cada edición. Entre todas las líneas se incorporan 23 y 22 candidatos, con una ganancia neta de 17 y 15 pares. La proporción por candidato baja del 82,8 al 81,0 % y del 87,6 al 83,8 %. El cambio de clasificación afecta tanto al numerador como al denominador.

Los campos `ampliado_*` de [formas_009.json](formas_009.json) separan el segundo control. En ellos, `g9` recoge todos los candidatos de la familia ampliada y `simple` significa un único código en la matriz, aun cuando Barthel lo analizara como compuesto. No se cambió ninguna matriz.
