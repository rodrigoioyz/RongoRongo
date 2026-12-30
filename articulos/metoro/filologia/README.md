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

El diseño es descriptivo y posterior a la observación de algunos ejemplos. Se escogió la [p. 32 del repertorio de Jaussen](https://simurg.csic.es/download/attachment/2116694/4305229#page=36) y se inventariaron todas sus entradas. Hay diez filas en la columna izquierda (A) y once en la derecha (I). A9 solo tiene glosa francesa. Las veinte restantes se compararon por orden de palabra con las etiquetas operativas del [corte de 98 segmentos](../analisis/recitado_98.json). Los códigos de las dos columnas son locales a la página y no identifican tablillas.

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
