# ¿Qué palabra de Aa8 W50 se encuentra cerca de 522 en otros lugares?

**B178 · 27 de diciembre de 2026** · [Regla depositada](planCentroAa8.md) · [Programa](separarHanau.js) · [Datos por segmento y posiciones compartidas](separarHanau.json)

Se apartó toda Aa8. Para cada segmento W con el código 85 de *hanau* o el 48 de *ariki* se tomó el grupo 1 + parte entera de (W − 0,5) × número de grupos / número de segmentos. Se contaron por separado la presencia de 522 simple en ese centro y la presencia a distancia máxima uno. Se distingue el número de menciones alcanzadas del máximo de emparejamientos en orden con un grupo gráfico distinto por mención. No se suman máximos calculados por separado.

| Fuera de Aa8 | Segmentos | Centro D1 / D2 | Hasta un grupo D1 / D2 | Con grupo distinto a ese margen D1 / D2 |
|---|---:|---:|---:|---:|
| *hanau* sin *ariki* | 19 | 1 / 1 | 1 / 1 | 1 / 1 |
| *ariki* sin *hanau* | 75 | 11 / 10 | 19 / 19 | 17 / 17 |
| Ambas | 1 | 0 / 0 | 1 / 1 | 1 / 1 |
| Conjunto | 95 | 12 / 11 | 21 / 21 | 18 / 18 |

**El único caso de la primera fila comparte el mismo signo con la segunda.** En [Aa4, p. 188](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20), W55 *ka hanau* va seguido por W56 *ki to ariki*. Ambas ventanas incluyen G49. En [Bv8](https://kohaumotu.org/rongorongo_org/metoro/bv08.html) W17 incluye las dos voces en un solo segmento. Su centro proyectado es G12 y 522 está en G11. La proximidad entre *hanau*, *ariki* y *tino* ya fue observada en [la bibliografía sobre las recitaciones](https://www.academia.edu/41301304/Rekonstruktionen_fr%C3%BCher_Rapanui_Texte). La novedad aquí es separar las menciones que compiten por la misma figura.

Al quitar toda Tahua, 522 queda cerca de **0/7** menciones de *hanau* sin *ariki* y **16/42 en D1, 14/42 en D2** de *ariki* sin *hanau*. Al exigir figuras distintas para estas últimas se obtienen 14 y 12. Admitir grupos que contengan 522 además de otros componentes no altera los resultados. La asociación con *ariki* es más transportable en esta muestra. El contraste usa palabras de distinta frecuencia y proximidad proporcional. No asigna una traducción única a 522.

## Cuánta oportunidad hay para contrastar 076

Solo 11 grupos de D1 y 13 de D2 fuera de Aa8 tienen dos o más componentes, terminan en 076 y carecen de cero. Ninguno cae a distancia máxima uno de cualquiera de los 95 segmentos. **Solo dos de los veinte segmentos que contienen *hanau* tienen siquiera una terminación de este tipo en la misma línea.**

| Línea | Segmento | Centro | Grupos de D1 | Grupos de D2 |
|---|---|---:|---|---|
| Bv5 | W24 | 19 | 37 y 40 | 37 |
| Er8 | W27 | 20 | 34 | 33 |

No conviene tratar esto como veinte intentos independientes. En la siguiente comprobación se conservará cada línea y se rotarán los grupos de cada una por todos los desplazamientos posibles. Se calculará la probabilidad de obtener cero coincidencias con *hanau* en el centro y a distancia máxima uno. Se cotejarán las frases completas con las de Aa8 y se examinarán los límites gráficos de ambas líneas antes de atribuir significado al cero. Se comprobará también Bv8 por sus vecinos *henua*, *ragi* y la repetición de los dos segmentos del hombre y la tierra sin usar las dos palabras de W17 para elegir la posición.

`node baston/separarHanau.js I.csv --verificar`
