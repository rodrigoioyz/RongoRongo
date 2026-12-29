# B551 · Dos manos con el mismo espacio en I4

29 de diciembre de 2026 · [Medidas](mismaLineaI.json) · [Cálculo y control del inventario](mismaLineaI.js) · [Construcción de la lámina](parejaI.ps1) · [Fotografía de G55](brazoI.md)

![I4, grupos 55 y 86 del calco de Barthel. Las dos manos se extienden unos 16 píxeles y dejan unos 6 hasta la figura siguiente.](espacio/dosI.png)

**El calco muestra que se puede dibujar la mano de dos maneras sin ganar espacio horizontal.** En I4 G55 y G86 se estiman 22 píxeles del eje de la cabeza al vecino. En ambos, 16 corresponden al alcance de la mano y quedan 6. La comparación se identificó al revisar los tres renglones mixtos. La altura varía dos píxeles. En G55 el vecino es 090.092 y en G86 es 202. No constituyen un par mínimo lingüístico.

Las marcas son aproximadas. La distancia es una proyección horizontal en la franja de la mano, no la mínima distancia entre dos curvas. La lámina amplía diez veces sin suavizar. Los intervalos se miden entre centros de píxeles del original. La coincidencia a esta resolución es compatible con pequeñas diferencias en la superficie de la pieza. Solo G55 se pudo medir también en la fotografía. Esta lámina procede del **calco**.

## Los tres renglones que mezclan las dos grafías

Se tomó el inventario de [B525–B542](piezaGesto.md) para seleccionar en D1 todos los renglones del Bastón con ambos números. El programa verifica la lista contra la matriz. Esta vez se mide la geometría dentro de cada uno. Se conserva el orden del calco, sin invertir I14. La primera columna ubica el grupo en D1. D empieza en el eje de cabeza, H es la altura y el alcance termina en la punta lateral de la mano. Todas las figuras se orientan hacia la derecha en el dibujo. El rastro superior de la mano queda a cero o un píxel del nivel superior de la cabeza en las diez.

| Sitio | Grupo | Siguiente | D | H | D/H | Alcance | Resto hasta el vecino |
|---|---|---|---:|---:|---:|---:|---:|
| I2 G48 | 384.076 | 011 | 26 | 25 | 1,04 | 15 | 11 |
| I2 G61 | 386 | 020.010 | 18 | 27 | 0,67 | 15 | 3 |
| I2 G83 | 384 | 570.591 | 22 | 28 | 0,79 | 16 | 6 |
| I2 G100 | 384 | 200.076 | 21 | 25 | 0,84 | 14 | 7 |
| I4 G55 | 384 | 090.092 | 22 | 28 | 0,79 | 16 | 6 |
| I4 G86 | 386 | 202 | 22 | 26 | 0,85 | 16 | 6 |
| I14 G3 | 386.076 | 590 | 26 | 28 | 0,93 | 17 | 9 |
| I14 G14 | 386 | 440 | 21 | 27 | 0,78 | 18 | 3 |
| I14 G19 | 386.076 | 531 | 24 | 28 | 0,86 | 20 | 4 |
| I14 G44 | 384 | 076 | 19 | 25 | 0,76 | 16 | 3 |

En los compuestos se llega al siguiente grupo y se indica aparte qué pasa al retirar 076 unido a la figura. El extremo distal depende del dibujo de los dedos. Se incluye por su valor descriptivo y se mantiene fuera de la definición de D.

| Media de D/H dentro de la línea | 384 | 386 | 384 sin compuesto | 386 sin compuesto |
|---|---:|---:|---:|---:|
| I2 | 0,89 | 0,67 | 0,81 | 0,67 |
| I4 | 0,79 | 0,85 | 0,79 | 0,85 |
| I14 | 0,76 | 0,85 | 0,76 | 0,78 |

En I2 hay más espacio relativo para 384. En I4 e I14 el orden se invierte. Si se mueve un píxel cada punto, el intervalo de D/H queda entre (D−2)/(H+2) y (D+2)/(H−2). Se solapan seis de los siete cruces entre códigos dentro de cada línea. El único que se separa es G48 frente a G61 en I2, con **más espacio para la mano bifurcada** y un 076 adicional unido al cuerpo. Al retirar los tres grupos compuestos se solapan los cuatro cruces restantes. Los cruces comparten figuras, por lo que no se contaron como observaciones independientes.

## Fuente y reproducción

T. S. Barthel, 1958, *Grundlagen zur Entzifferung der Osterinselschrift*, [Barthel I.png en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barthel_I.png), 2835 × 617, ficha en dominio público. El programa registra su SHA-256. Se amplían dos recortes y se añaden guías, sin completar los dedos. La regularización del copista y la resolución del archivo pueden igualar distancias originalmente diferentes.

Ejecutar `node cotejo/mismaLineaI.js --verificar` desde la raíz. Para rehacer la lámina con PowerShell 7 y System.Drawing en Windows, usar `./cotejo/parejaI.ps1 Barthel_I.png salida.png` con el archivo original y una salida nueva. El cálculo verifica la selección y las operaciones sobre los puntos manuales. No certifica la identificación de cada trazo.
