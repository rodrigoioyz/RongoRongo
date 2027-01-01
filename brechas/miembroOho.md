# B947 · Mantener oho y ocultar el nombre del miembro

[Programa](miembroOho.cjs) · [Los 46 candidatos](miembroOho.tsv) · [Asignaciones](asignarMiembro.tsv) · [Cuatro registros y márgenes](tasasMiembro.tsv)

En el recitado hay **23 W con oho y rima y 23 con oho y vae**. Se prueba una predicción de dos opciones que procede de la bibliografía. [Barthel 1958, p. 203 y n. 1](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=35) asocia 60 a *vae* y recoge *oho* como uso verbal, remitiendo al número 237 de Jaussen. En [p. 206](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=38) asocia las manos aisladas 6 y 61 a *rima*. La prueba no redescubre esas glosas. Mide si sirven para anticipar el nombre cuando el verbo permanece constante.

Se informa al algoritmo de cuáles son los W con *oho* y uno de los dos nombres. Se oculta cuál. Se admiten G con 006 o 060, excluyendo aquellos que contienen ambos. Se maximiza el número de parejas en orden sin reutilización y después se minimiza la distancia total al centro proporcional. El ajuste no usa el nombre oculto ni decide el ganador por el significado. 006 predice *rima*, 060 predice *vae*. Si las soluciones de igual coste discrepan sobre el nombre o sobre la presencia de pareja, se declara ambiguo. Se admiten inicialmente compuestos, después solo grupos de un componente.

| Dos W de margen | Respondidas | Aciertos | Errores | Sin resolver |
|---|---:|---:|---:|---:|
| RRC | 39/46 | 37 | 2 | 7 |
| T y D1, por separado | 34/46 | 33 | 1 | 12 |
| D2 | 35/46 | 34 | 1 | 11 |
| RRC sin Mamari, Aa7 ni Bv8 | 22/28 | 20 | 2 | 6 |
| RRC solo formas aisladas | 22/46 | 21 | 1 | 24 |

En RRC hay 17 aciertos para *rima* y 20 para *vae*. A cero, uno y tres W se obtienen 18/19, 32/34 y 38/41 entre las preguntas respondidas. Los dos errores del margen principal son Br5 W31, donde se elige Ba5-043 en lugar de la mano distante, y Bv4 W25, donde G20 desplaza al pie de G19. En Bv8 capta G23, no el grupo de dos manos. En Er9 asigna la primera de las dos piernas a W3 y la segunda a W5. La proximidad no permite certificar cada unión.

## Un contraste dentro de Mamari

| Ca12 G9 | G13 | G16 | G18 | G24 | G25 |
|---|---|---|---|---|---|
| [![Cr12-009](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-009.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-009.png) | [![Cr12-013](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-013.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-013.png) | [![Cr12-016](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-016.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-016.png) | [![Cr12-018](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-018.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-018.png) | [![Cr12-024](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-024.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-024.png) | [![Cr12-025](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-025.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-025.png) |
| W9 | W14 | W17 | W19 | W26 | W28 |

Los primeros cuatro pies aparecen cerca de *oho te vae*. El quinto cae sobre *te vae paupau*, sin *oho*. Para W28, *oho te rima o te niu*, se elige 67.6u. W26 queda fuera del conjunto de 46. La tabla combina dos búsquedas con y sin verbo y hace visible el cambio local del nombre. La mención de una parte del *niu* no implica que se describa una mano humana desplazándose literalmente.

La cifra 37/39 es rendimiento **condicionado a dos alternativas conocidas y a que haya respuesta**. La fracción sobre los 46 segmentos es 37/46. Los pasajes repetidos no son ensayos independientes. Esta prueba no localiza la palabra *oho* ni decide si el nombre es sujeto.
