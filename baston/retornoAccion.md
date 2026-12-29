# Dos partos y una acción intermedia como control

**B168 · 27 de diciembre de 2026** · [Texto rapanui y predicciones](tresAcciones.md) · [Código](retornoAccion.js) · [61 ventanas y seis órdenes posibles](retornoAccion.json)

Se recuperan las seis posiciones del control abstracto al permutar las columnas conocidas. En I hay 61 ventanas contiguas de tres tríos estrictos en la misma línea. En 35 se conserva cada trío hasta el inicio siguiente en las dos matrices. Varias ventanas se solapan.

| Lugar del elemento que vuelve después de un cambio | Ventanas A–D–A | De ellas con marco completo en D1 y D2 | Otra columna constante | Coincidencia completa |
|---|---:|---:|---:|---:|
| X.076 | 3 | 1 | 0 | 0 |
| Y | 1 | 0 | 0 | 0 |
| Z | 0 | 0 | 0 | 0 |

De seis ventanas que empiezan con 090.076, en dos vuelve el mismo inicio. Incluso si solo se pide que el primero y el tercero compartan el inicio y un segundo grupo en su puesto, **ninguno** lo cumple. El 090 liso suelto solo ocupa Z en estas ventanas, sin conservarse entre la primera y la segunda entrada. Ni el tratamiento numérico ni la retirada de la terminación recuperan la predicción completa. Esto no excluye una inscripción abreviada, otros relatos o un cambio de orden entre entradas.

## Los tres retornos de inicio

| Comienzo en I.csv | Primera entrada | Intermedia | Última |
|---|---|---|---|
| I7#93 | 090.076 – 070 – 532a | 084.076 – 670 – 700 | 090.076 – 607 – 073f:490 |
| I4#79 | 090.076 – 070 – 600 | 021:090.076 – 087 – 291 | 090.076 – 386 – 202s |
| I3#90 | 205.076 – 070 – 430.061 | 200.076 – 160 – 070 | 205.076 – 071 – 202s |

En I7 cambia la división de 084 y 076. En I4, 090 figura además en el comienzo compuesto del medio y D2 cambia el orden de los componentes. El único retorno con todos los marcos cotejados es el de **205.076**. Hay una barra después de su primera entrada. El retorno en Y es 011 en I12#26, #29 y #33. En los dos extremos de esa serie cambian X y Z.

## Observación surgida al leer las filas

Las tres ventanas con retorno de inicio tienen **070 en Y de la primera entrada**. Ocurre en seis de las 61 ventanas. La coincidencia se descubrió al consultar los resultados. Usar 3 de 6 frente a 0 de 55 como prueba confirmatoria induciría a error.

Para contrastarlo se fijan ahora las reglas siguientes. Recorrer todas las secuencias de tres entradas adyacentes de B99, con un inicio compuesto legible y terminado en 076 en cada una y sin barras internas. Pedir un segundo grupo legible sin 076 al principio de la primera entrada. No exigir longitudes iguales. Reservar como contraste principal las ventanas que **no compartan ninguna entrada** con las 61. Separar las parcialmente solapadas. No variar el salto. Mantener el cambio de inicio intermedio, el mismo inicio íntegro en los extremos y 070 literal como único candidato. Contar también cuántos casos sin 070 permiten el retorno. No interpretar la falta de ejemplos como ausencia del fenómeno. Como comprobación externa buscar en las demás piezas tres inicios comparables sin cruzar línea, cero ni signo incierto.

`node baston/retornoAccion.js I.csv --verificar`
