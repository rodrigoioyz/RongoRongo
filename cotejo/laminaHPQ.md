# B601 · Las cabezas, las bases y el espacio entre 522 y 606

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planEntre.md)

![Comparación sin reordenar las figuras de Hr7, Pr7 y Qr7](espacio/laminaHPQ.png)

[Ver la lámina a tamaño completo](espacio/laminaHPQ.png) · [Recortes, escalas y coordenadas](muestrasHPQ.json) · [Programa](laminaHPQ.ps1)

En los tres dibujos se reconoce la barra rayada de 011 seguida de 007, 004 y 600. El 004b de Q tiene una proyección a la derecha. Antes de 011, la base del posible 099 de Q es angular y comparte ese aspecto con la figura que sigue a 600 en la misma copia. Los trazos de las dos cabezas siguen siendo distintos. La forma es compatible con la propuesta para 099, pero se conserva la duda en Q.

[Davletshin 2017, pp. 77–79, fig. 5](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=19) distingue dos motivos superiores y estudia la alternancia entre la base en aspa y el soporte angular de Q. El cambio de base puede relacionarse con la copia. El cambio de cabeza dentro de cada línea exige otro examen. En el mismo pasaje se mantienen las dos posiciones incluso al cambiar el soporte. No se puede ordenar los motivos por rango a partir de ello.

## ¿Se tocan 522 y 606?

En D2, Pa7 los incluye en un solo grupo. El calco permite pasar por una franja clara de arriba abajo entre ambas figuras. En P el recorrido cambia de columna a media altura. La franja persiste al contar como tinta valores del canal rojo inferiores a 128, 160 o 192. La elección visual del recorrido demuestra que existe un paso a esta resolución, sin estimar su anchura máxima ni el límite de una palabra.

| Calco | Copia usada, píxeles | Recorte x, y, ancho, alto | Mínimo rojo en el paso |
|---|---|---|---:|
| [H](https://commons.wikimedia.org/wiki/File:Barthel_Hr.png) | 1000 × 316 | 767, 158, 111, 26 | 252 |
| [P](https://commons.wikimedia.org/wiki/File:Barthel_Pr.png) | 1000 × 262 | 114, 143, 95, 24 | 197 |
| [Q](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) | 1000 × 301 | 504, 201, 136, 32 | 196 |

La [fotografía impresa de P](https://commons.wikimedia.org/wiki/File:Rongorongo_P-r_Great_St_Petersburg.jpg) en una copia de 1000 × 271 solo permitió revisar un área de búsqueda (25,67) de 310 × 150. La trama impide fijar el surco. No se obtuvo confirmación fotográfica equivalente para H ni Q. Las tres filas de la lámina proceden de los calcos de T. S. Barthel, 1958, vía Wikimedia Commons. Recortes, rótulos y composición de 2026 bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Con PowerShell 7 en Windows ejecutar `./cotejo/laminaHPQ.ps1` para revisar las franjas sin conexión. Añadir `-Destino salidaHPQ.png` para regenerar la lámina en un archivo nuevo. El JSON contiene las muestras sin rótulos y las huellas de las tres imágenes de entrada.
