# B515 · ¿Basta la altura del extremo derecho para resolver 386 y 746?

29 de diciembre de 2026 · [Dudas del catálogo](catalogo386.md) · [Medición reproducible](mano386.ps1)

**La esquina superior derecha del calco no permite adjudicar a 386 la figura dudosa de Aa8.** El control con 746 en Ab1 da la misma altura que un 386 seguro. Es coherente con el catálogo de manos de Barthel, que coloca ambos signos en A.5.

## Método y control

Usar los originales de [Barthel Aa](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png) y [Barthel Ab](https://commons.wikimedia.org/wiki/File:Barthel_Ab.png) en PNG, sin ampliar ni girar. Las dimensiones son 1000 × 161 y 1000 × 160 respectivamente. El programa comprueba el SHA-256. Las cajas se fijaron visualmente. Se mide la primera fila con tinta en la parte derecha, desde la columna local ⌊0,75 × ancho⌋ hasta el borde. Las coordenadas empiezan en cero desde arriba a la izquierda. Cada terna indica las filas donde el canal rojo cae por debajo de 128, 160 y 192, respectivamente. Se repite ampliando la franja una columna a la izquierda.

| Sitio, G de D1 | x, y, ancho, alto | Franja original | Una columna más |
|---|---|---|---|
| Aa6 G53, 386 | 542, 102, 11, 14 | 1, 1, 1 | 1, 1, 1 |
| Aa6 G66, 386 | 701, 102, 12, 14 | 2, 2, 2 | 2, 2, 2 |
| Aa6 G88, en duda | 911, 101, 9, 13 | 6, 6, 5 | 2, 2, 2 |
| Aa8 G8, 386 | 77, 145, 12, 13 | 1, 1, 1 | 1, 1, 1 |
| Aa8 G87, en duda | 860, 141, 12, 13 | 1, 1, 1 | 1, 1, 0 |
| Ab1 G32, 746 | 331, 3, 14, 13 | 1, 1, 1 | 1, 1, 1 |

En Aa6 G88 el aparente descenso cambia cuatro filas al mover el corte un píxel. En Aa8 la posición siguiente, 001, también coincide con la de Ab1 tras 746 en la edición digital. Ninguno de los dos hechos resuelve la silueta. Se conserva la incertidumbre de [B500](catalogo386.md) y sus dos pruebas de sensibilidad en [B501](voz386.md).

Esta comparación acotada mide tinta en un calco pequeño. No mide el relieve de la madera, no clasifica cuerpos completos y no permite asignar una palabra. Para repetir la medición en PowerShell de Windows, con los dos originales en el directorio de ejecución, usar `./cotejo/mano386.ps1 -Aa ./Barthel_Aa.png -Ab ./Barthel_Ab.png`.
