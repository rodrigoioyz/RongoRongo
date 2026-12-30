# B421 · La misma expresión ante tres formas en Keiti

29 de diciembre de 2026 · [Plan](planHenua.md) · [Código](anclasHenua.js) · [Posiciones y controles](anclasHenua.json)

En Ev8, las posiciones del recitado W24, W28 y W40 contienen exactamente *te henua*. **La primera queda frente a 050, la segunda frente a 001 y la tercera frente a 001.006**, si se alinean sin huecos tres pasajes locales de Ev3 y Ev8 utilizando otras palabras. Una etiqueta oral que se aplica a figuras diferentes no permite reconstruir cuál de ellas se talló.

G significa grupo gráfico en la dirección del recitado. W conserva el número del segmento oral de la fuente. En esta cara de Keiti se recorre en sentido inverso la serie de grupos del [impreso de Barthel, p. 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66), sin invertir los componentes internos. Véanse [el sentido de lectura](../baston/sentidoKeiti.md) y [la discusión de Barthel, p. 202](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=34).

## Una repetición que deja variar el artículo

En [Ev3, recitado XII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=30), las posiciones 1, 4 y 7 repiten *maitaki* y las posiciones 3 y 6 contienen *moko*. Los dos grupos intermedios G2 y G5 son 050 y coinciden con *te henua*. Las dos apariciones de V760 del impreso se corresponden con *tagata moko* y *te tagata moko*. En D2 la figura repetida se numera 255, pero no cambia entre las dos apariciones. En ambos casos se conserva la repetición gráfica y se añade un artículo al recitar la segunda vez.

Este es un control local de que el artículo puede variar en una fórmula repetida. No se ha observado esa alternancia precisamente en los dos 050 de esta fórmula. Esos dos presentan la misma expresión.

## Dos partes de un mismo renglón

[Ev8, recitado XVII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31). Se usaron los cinco indicios léxicos especificados abajo. Las posiciones de *henua* se leen después de elegir la ventana.

| Voz | G en D1 / D2 | Figura | Resultado local |
|---|---|---|---|
| W24 | 22 / 21 | 050 | *te henua* entre el segmento con *tapamea* y el que contiene *ariki*. |
| W28 | 26 / 25 | 001 | *te henua* antes de la primera de las dos menciones de *tara* del tramo. |
| W39 | 38 / 37 | 011 | *ku tu ua*. En esta alineación el 011 contiguo no recibe *henua*. |
| W40 | 39 / 38 | 001.006 | *te henua* entre dos segmentos vecinos de una repetición de 073.006. |
| W42 | 41 / 40 | 200.007 | Aparecen *tagata* y *Rei*. Se usaron para localizar la ventana, por lo que este caso no sirve para demostrar por separado que 200 signifique persona. |

## Cómo se ubicaron los fragmentos

Se buscó la secuencia gráfica completa en las dos matrices y se comprobó que cada una tenía un solo lugar. En la voz se recorrieron todas las ventanas de la misma longitud sin cruzar líneas. Se dio un punto por cada palabra elegida en su lugar, sin usar el artículo ni *henua*. En cada bloque el resultado se conserva al retirar cualquiera de las cinco comprobaciones.

| Bloque | Palabras utilizadas, en orden | Ventanas | Mejor inicio | Puntos del primero y del segundo |
|---|---|---:|---|---|
| Ev3, siete grupos | maitaki, moko, maitaki, moko, maitaki | 3.723 | W1 | 5 y 3 |
| Ev8, nueve grupos | tapamea, ariki, rima, tara, tara | 3.557 | W23 | 5 y 2 |
| Ev8, seis grupos | kahi, rima, rima, tagata y Rei, estas dos en el último segmento | 3.806 | W37 | 5 y 3 |

Las palabras y los tramos se escogieron al leer estas líneas. Es una comprobación retrospectiva de localización. No es una predicción sobre un texto desconocido. La restricción de un grupo por segmento en cada tramo impide saber si hubo una omisión compensada por una ampliación. Las dos ventanas en Ev8, además, comienzan con desfases diferentes. No se extiende una alineación rígida a toda la línea.

**Alcance.** El artículo variable y el reparto de *te henua* entre figuras distintas son compatibles con explicaciones orales que Metoro adaptaba al contexto. También son compatibles con grafías alternativas, signos compuestos y palabras gramaticales añadidas al leer. No prueban que Metoro improvisara ni que fuera incapaz de leer.

Verificar con `node cotejo/anclasHenua.js --verificar`.
