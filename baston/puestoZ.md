# El mismo comienzo admite un final simple o repetido

**B87 · 27 de diciembre de 2026** · [Plan B86](planPuestoZ.md) · [Programa](puestoZ.js) · [Datos](puestoZ.json)

El contraste más informativo para **048** es el de I4 con I7. Se mantiene la secuencia de dos grupos iniciales. En I4 siguen dos figuras 048. En I7 sigue una 071 y el escriba traza una barra. Esto sitúa a las dos figuras juntas en el lugar en que otra entrada admite una sola. Cambian a la vez la identidad de la figura y la cantidad de copias. Falta la alternancia de un 048 con dos 048 en esa misma posición.

## Dos cotejos con los calcos

| Línea y campo inicial de I.csv | Inicio común | Final variable | Límite visible o inferido |
|---|---|---|---|
| I4, 94 | 090.076 – 001V | **048 – 048** | Sigue 430.076, sin barra |
| I7, 60 | 090.076 – 001V | **071** | Barra, después 099.076 |
| I8, 31 | 499.076 – 532a | **631 – 631** | Barra, después 499.076 |
| I8, 36 | 499.076 – 532a | **501** | Barra, después 499.062.076 |

| I4 | I7 |
|---|---|
| ![Dos signos 048 entre 001 y 430.076](marcas/I4-090.png) | ![Un 071 antes de la barra vertical](marcas/I7-090.png) |

![I8 con dos 631, una barra, el mismo comienzo, un 501 y una barra](marcas/I8-499.png)

En I7, Barthel imprime V1 y V71. El CSV escribe 001V y 071. El contraste de los finales se mantiene sin tener que suprimir la V para igualar los comienzos. En I8 son dos entradas consecutivas delimitadas a la derecha por sendas barras. Esta comparación respalda un final de extensión variable sin depender de situar el corte antes de un compuesto con 076. No presupone que 631 y 501 sean la misma palabra. En las dos matrices cada una de las cuatro secuencias de componentes tiene una localización en I.

## Recuento para todas las longitudes

Entre inicios estrictos con 076 hay 259 intervalos admisibles con dos o más campos interiores. Se exige que el primer interior Y sea diferente de Z y que todo el resto sea una sola serie de Z. Se cuentan intervalos completos, sin convertir las cuatro copias en varios pares.

| Criterio | Un Z | Dos Z | Cuatro Z | Otras estructuras | Entre las otras, repeticiones al principio seguidas de un Y |
|---|---:|---:|---:|---:|---:|
| Literal con letras | 218 | 6 | 1 | 34 | 0 |
| Solo números | 217 | 6 | 1 | 35 | 1 |

De las siete series múltiples, solo dos tienen en esta muestra una versión con el mismo arranque, el mismo Y y un único Z. Son los cotejos de la tabla. **En ninguno se mantiene el mismo Z.** El tercer contraste observado en I6 en [B85](limitesPares.md) queda fuera porque a la barra de la versión con 593 le sigue 755.076.075, que no termina en 076. Conviene comprobar por separado los límites fijados por barra, independientemente de lo que siga.

Fuera del Bastón hay 15 ventanas en D1 y 17 en D2 entre inicios estrictos y con tres o más interiores admisibles. Solo cinco y cuatro, respectivamente, tienen exactamente tres interiores. Ninguna reproduce la disposición completa de una racha de dos o más al final o al principio con otro campo distinto. La comparación externa tiene muy pocas oportunidades. La pareja de Pr11, por ejemplo, aparece en otra construcción.

## Fuentes y reproducción

[Impreso de Barthel, 1958, líneas I4, I7 e I8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) · [Lámina íntegra del mismo autor](https://commons.wikimedia.org/wiki/File:Barthel_I.png) · [Recortes](recortarFinales.ps1) · [I.csv de De Souza, versión fija](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Recortes sin redibujar, ampliados seis veces. El calco y el texto impreso comparten autor. Ninguno sustituye una fotografía de las incisiones.

Ejecutar `node baston/puestoZ.js I.csv --verificar`. Los criterios y la fuente del CSV son los de B85. Las letras identifican las variantes tal como están en esa fuente. La coincidencia de componentes de las matrices no exige la misma segmentación.