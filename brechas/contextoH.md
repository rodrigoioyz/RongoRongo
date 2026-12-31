# B743 · Las primeras glosas de H frente a tres pasajes de E

30 de diciembre de 2026 · [17 consultas](entornoE.tsv) · [Programa](entornoE.cjs) · [Ubicación de las filas](fuenteE.md) · [Independencia frente a Jaussen](contrasteE.md)

**Se encontró una correspondencia parcial fuera del pasaje de Oti.** Un término de la primera glosa de H y la expresión de la tercera aparecen en ese orden en el episodio de Ira, con once palabras entre ambos. Falta el verbo de la segunda y la cuarta glosas. La asociación de la quinta con el episodio de Oroi, propuesta por Horley y López Labbé, presenta una inserción de dos palabras en E. Estos resultados impiden trasladar la lista de glosas a la fotografía como una traducción literal continua.

## Qué se puso a prueba

La [lámina de A y H](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=3) permite reconocer varios contornos al comienzo de la **fila superior** de la fotografía de E. La [tabla 1 de Horley y López Labbé, 2015, p. 26](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=4) da textos en alfabeto latino asociados a esos dibujos en A y H. En la misma página, los autores relacionan varias explicaciones con el relato de la confrontación entre Hotu Matu‘a y Oroi. La hipótesis que se prueba aquí es más estrecha y literal. Si las primeras glosas de H se repitieran como un pasaje continuo de E, deberían recuperarse los elementos intermedios, en el mismo orden, donde se reconocen los extremos.

Se buscó en los 1.597 renglones y 16.200 palabras delimitadas por espacios del bloque normalizado de E en [W. Scheuermann, *Alt-Rapanui*, V8-1.4, 2024, pp. 58–74](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=58). Se mantuvo el texto de la edición en minúsculas. Para la búsqueda se representa *pū* de la tabla como *pu*. La normalización puede reunir voces distintas. Los números de fila siguientes son de esa edición, no de las hojas originales ni de las filas F1–F5 de E. Se cuentan secuencias exactas de palabras completas y se permiten saltos de renglón.

## Tres contextos que se deben distinguir

| Lugar en la transcripción | Observación | Límite |
|---|---|---|
| [63.22–23 y 63.30–32](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=63) · Ira | *hahata* aparece tres veces en el bloque. La segunda precede a *ki roto ki te pu* por once palabras intermedias. Las dos únicas apariciones de esa secuencia se encuentran en 63.23 y 63.32, ambas con *rei* en el entorno. | Se recuperan solo parte de H1 y la fórmula de H3. En 63.23 aparece *hahao* y en el tramo paralelo aparece *hakauru*. H2 y H4 contienen *ruku*. No hay una sola aparición literal de esa palabra en el bloque consultado. |
| [74.1–28](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=74) · Oroi | En 74.16 aparecen las dos mitades de H5, *kikita kikita* y *ki raro koe*, cada una única en este bloque. Entre ellas se intercala *taviri tavara*. En el entorno previo hay dos casos de la construcción con *taura* en lugar de *pu*. | La afinidad con la fórmula de H5 es específica. El texto no conserva las mitades contiguas ni la glosa íntegra de H3. La comparación narrativa ya fue publicada en 2015. |
| [74.29–33](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=74) · Oti | La tercera aparición de *hahata* está en 74.29. Hay dos apariciones de *kioe* antes del rótulo de 74.31 y otra después en 74.32 dentro de esta ventana. Es el entorno visible del [segundo Tori 4](https://evols.library.manoa.hawaii.edu/bitstreams/23805d30-cd30-48cb-8abf-9cc7f0bf6eaf/download#page=8). | La coincidencia de *hahata* no se prolonga con la glosa H3. La secuencia de H5 aparece antes, en el episodio de Oroi. El texto contiguo a la foto no identifica el valor de una figura. |

El primer elemento de H se buscó también con más contexto. Ni *haka hahata* ni *i te rima* aparecen literalmente en el bloque. El resultado negativo depende de la separación de palabras y de la edición. Los recuentos en minúsculas de *oti* incluyen usos que no tienen por qué corresponder al nombre propio.

## Qué se puede inferir

El vínculo de contornos con A y H es más fuerte que una equivalencia literal entre las explicaciones de H y el texto que rodea a los signos en E. Una hipótesis de selección de fórmulas de distintos episodios es compatible con esos datos. También lo son el uso de expresiones comunes y la adaptación posterior. La proximidad de las dos expresiones en el relato de Ira se detectó durante la exploración. La ventana se describe después del hallazgo y carece de significación estadística preestablecida.

No se convierte ninguna palabra en lectura de un signo. No se usan las glosas de H como clave para las tres filas inferiores. La [falta de prueba de independencia en F3–F5](contrasteE.md) permanece sin cambios.

## Reproducción

Usar las páginas 58–74 de la versión V8-1.4 con los saltos de página y de línea preservados, según las [indicaciones de B736](vakaE.md#repetir-el-recuento). El programa comprueba la extensión de cada página y las posiciones clave. Desde la raíz, ejecutar con Node.js 20 o posterior.

```sh
node brechas/entornoE.cjs paginas58-74.txt --verificar
```

El [TSV](entornoE.tsv) identifica cada inicio por página, renglón y palabra, todos desde 1. Las columnas de ventanas exigen que la secuencia quepa completa en los límites indicados. Sin la opción de verificación se regenera el TSV. Se conservan únicamente formas de búsqueda, recuentos y coordenadas.
