# B594 · Los cuatro signos se conservan juntos, los extremos cambian

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planEntre.md)

[Programa](cortesEntre.js) · [Resultados](cortesEntre.json) · Ejecutar `node cotejo/cortesEntre.js --verificar`

**En todas las apariciones legibles de 011 seguido de 007, la continuación es 004 y 600.** Y en todos los casos de 007, 004 y 600 el elemento anterior es 011. Pero solo hay dos contextos textuales, el de H/P/Q y el de Aa2. En el segundo, 522 está delante del tramo y el signo posterior es 741. No puede afirmarse que el final se dirija siempre al segundo personaje.

| Vecinos inmediatos, por componentes | Total en la matriz con letras | Fuera de H/P/Q | También sin Aa2 | En un mismo grupo en esa última selección |
|---|---:|---:|---:|---:|
| 099 y 011 | 2 | 0 | 0 | 0 |
| 522 y 011 | 2 | 2 | 1 | 0 |
| 011 y 007 | 4 | 1 | 0 | 0 |
| 007 y 004 | 8 | 5 | 4 | 0 |
| 004 y 600 | 25 | 15 | 14 | 6 |
| 600 y 522 | 3 | 0 | 0 | 0 |
| 522 y 606 | 3 | 0 | 0 | 0 |

Las últimas dos columnas se refieren a la misma selección. La tercera aparición de 099 y 011 en Q solo figura sin duda en D2. En el caso de 004 y 600, D1 conserva las cifras indicadas. D2 deja trece ocurrencias fuera de las cuatro piezas o líneas indicadas y cinco dentro de un mismo grupo. Las dos matrices D1 y D2 añaden respecto del registro con letras una secuencia de 522 y 011 en el Bastón de Santiago, seguida de un valor desconocido en la matriz. Hay que inspeccionar ese lugar antes de utilizarlo.

## ¿Hay evidencia para dividir la serie?

Al retirar los pasajes de partida no quedan casos libres de 011–007, ni del trío 007–004–600. El par 004–600 aparece también unido y en otros entornos. Es la parte final con apoyo gráfico independiente más claro. La fijación de los cuatro componentes dentro de la muestra no determina si formaban una sola palabra, varias palabras o el final de una expresión seguido del principio de otra. 007–004 también se repite sin 011 y sin 600.

## ¿Se exige esta serie entre dos figuras?

Con 099 o 522 en los extremos y cuatro grupos intermedios, el registro con letras conserva, además de H y P, Bv8, Cb13, Ev8 y Rb2. Entre 099 y 522 en Bv8 están 166, 068, 045.009.037 y 010.001. En Ev8, en dirección de inventario, figuran 755, 001, 046 y 073.006. Cb13 tiene cuatro grupos simples distintos entre dos 522f. En Rb2 el primer grupo es compuesto. Al exigir cuatro **componentes** interiores en lugar de cuatro grupos, fuera de H/P/Q quedan Cb13, Rb2 y Sb4 en las tres matrices, con dos 522 en los extremos y otros contenidos. Por tanto ni la separación ni la presencia de dos figuras bastan para elegir esta serie.

En el JSON, *fusion* significa que los componentes consultados comparten grupo, aunque haya componentes adicionales. *Sueltos* exige un grupo completo por componente. Para buscar los extremos en grupos se admite un elemento ilegible en el interior y se informa por separado si los seis son simples y conocidos. La versión por componentes exige números conocidos en los seis lugares.
