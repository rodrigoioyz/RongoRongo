# B990 · La pista del final de la frase en Mamari

[Programa](rastroHoi.cjs) · [Todas las posiciones con hoi](rastroHoi.tsv) · [Comparaciones de palabras](tasasHoi.tsv) · [Candidatos gráficos](candidatosHoi.tsv)

En Ca2 W16 se puede segmentar *ki te huaga / o te hoi hatu*. La primera parte motivó la pregunta por el fruto. ¿Se repite la segunda parte con el puño aunque cambie el objeto?

| Línea y W | Giro oral | Candidato en RRC | Diferencia entre W y el centro proporcional, en valor absoluto |
|---|---|---|---:|
| Ca2 16 | *ki te huaga o te hoi hatu* | [![Cr2-019](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr2-019.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr2-019.png) 074.062 | 2 |
| Ca3 17 | *tagata hoi hatu* | [![Cr3-018](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr3-018.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr3-018.png) 062.256.062 | 1 |
| Ca12 6 | *tagata hoi haatu* | [![Cr12-006](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-006.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cr12-006.png) 226.062 | 0 |
| Cb13 22 | *te hokohuki hoi haatu ia* | [![Cv13-023](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv13-023.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv13-023.png) 022.062.010 | 0 |
| Ev6 14 | *te hoi hatu ma te huki* | [![Ev6-030](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-030.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-030.png) 022.062 | 3 |
| Bv10 16 | *ma te inoino ma te hoi hatu* | [![Bb10-013](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb10-013.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb10-013.png) [![Bb10-014](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb10-014.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb10-014.png) 002 – 022.600 cerca de *inoino* y *manu* | No hay 062 en RRC en esa línea |

El inventario distingue las secuencias de índices 117–154 y 117–653, sus órdenes inversos, *hoi atu*, *hoi atua*, *hoki* y los otros usos de cada palabra. La unión de los dos primeros pares supone que importa la secuencia común y que la diferencia vocálica podría ser ortográfica. Se publican también por separado. Ver [Barthel, 1958, p. 193](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=25), [p. 195](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=27), [p. 198](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=30) y [Bv10](https://kohaumotu.org/rongorongo_org/metoro/bv10.html).

## Prueba sin la línea que motivó la hipótesis

El programa usa la posición proporcional de B875 con la inversión de Ev. Para cada W cuenta una vez cada número en los grupos con centro a distancia 0, hasta 1, 2 o 3 W. Ordena los componentes por número de W objetivo cubiertos, luego por menor cobertura del conjunto de W y finalmente por código numérico. Compara los diez primeros y varios controles. En RRC se examinan 110 números en la muestra sin Ca2.

| Margen sin Ca2 | W con 062 entre los cinco objetivo | W con 022 entre los cinco | Todos los W cubiertos por 062 | Por 022 |
|---|---:|---:|---:|---:|
| 0 | 2 | 2 | 56 | 143 |
| 1 | 3 | 3 | 158 | 380 |
| 2 | 3 | 3 | 252 | 578 |
| 3 | 4 | 4 | 344 | 758 |

**062 queda primero por el desempate de cobertura.** Hay 4.196 W tras retirar Ca2. Con dos W de margen, 062 cubre Ca3, Ca12 y Cb13, 022 cubre Ca3, Cb13 y Bv10. Hay una razón local para contrastar las dos alternativas, pues *hokohuki* y *huki* nombran el implemento o la acción en Cb13 y Ev6, y 022 reaparece con otras palabras. Los dos casos con *tagata* son el control más informativo.

Con las 83 líneas y dos W de margen, 062 alcanza a 4/6 de la familia, 5/26 de los restantes W con *hoi*, 0/22 de los otros W con *hatu*, 0/2 del orden inverso, 0/8 con *hoki*, 2/15 con *huaga*, 9/90 con *mau*, 1/18 con *maú* y 0/19 con *rave*. El resultado depende del análisis gráfico. Con ese margen y sin Ca2 el 062 numérico solo cubre uno de cinco en T, D1 y D2. Ca12 es 222 y Ca3 contiene 252 en esas ediciones. En Ev6 T descarta el campo dudoso 1?.62. Los repertorios difieren en la separación de una extremidad del cuerpo. La cifra no debe interpretarse como una réplica entre ediciones.

## Qué se puede inferir

Solo Ca2 contiene a la vez *huaga* y la secuencia oral estudiada en un mismo W. En los otros candidatos cambia la figura que lleva el puño. Esto sugiere una explicación alternativa a «recibir el fruto» y exige estudiar el valor del gesto fuera de los frutos. Ni el orden del catálogo ni estos márgenes asignan una traducción a *hoi hatu*. La selección de la expresión fue exploratoria. Las ventanas se superponen y no son ensayos independientes.

La función local de glosa repone los índices 800 a 803 a partir de la columna de forma original del vocabulario. En particular 801 representa *maú*. La columna normalizada está vacía para ellos y una búsqueda textual que use solo esa columna puede omitirlos. Las comparaciones aquí se hacen por índice.
