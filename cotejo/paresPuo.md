# B569 · Solo dos parejas cubren todas sus apariciones y ambas contienen *puo*

29 de diciembre de 2026 · [Plan anterior al recuento](https://github.com/rodrigoioyz/RongoRongo/blob/77257fbcbfaf64619d7d22a3afbd28e7c808de93/cotejo/planParesPuo.md) · [Código](paresPuo.js) · [Resultados](paresPuo.json)

**De 572 parejas de palabras en seis líneas o más, dos tienen siempre una figura de la misma centena a un grupo o menos del centro oral.** Ambas remiten a 500–599. Se obtienen los mismos dos resultados en D1 y D2. La búsqueda principal recorre las siete centenas de 100 a 799. La clase 001–099 da un resultado muy diferente y se informa aparte.

| Palabras dentro del mismo segmento W | Segmentos | Coincidencias con 500–599 | Piezas |
|---|---:|---:|---|
| *puo* y *pouo* | 6 | 6 | A, B, C y E |
| *te* y *puo* | 7 | 7 | A, B, C y E |

Las parejas no exigen adyacencia ni orden. El artículo *te* puede pertenecer a cualquier otra palabra del segmento. Ambas listas comparten **cuatro** posiciones, Bv4 W26, Aa6 W85, Cb14 W5 y Ev7 W45. En conjunto cubren nueve posiciones distintas, no trece pruebas de una misma lectura. La segunda pareja agrega Br7 W37, Cb13 W7 y Er4 W51. El elemento informativo compartido es *puo*. No se ha establecido que la contigüidad de *te* y *puo* sea una expresión lingüística.

## Comparación completa

Se enumeraron las 5600 parejas de palabras distintas que coinciden dentro de un segmento. Se utilizaron las 572 que aparecen en seis líneas distintas como mínimo y, como subconjunto, las 225 documentadas además en las cuatro tablillas con voz. Se cruzó cada una con cada centena. Si la pareja aparece varias veces en una línea hay que acertarlas todas.

| Universo | Cruces | Completos D1 / D2 | Media bajo desplazamientos por línea D1 / D2 |
|---|---:|---:|---:|
| 572 parejas por 7 centenas | 4004 | 2 / 2 | 0,0774 / 0,0752 |
| 225 parejas por 7 centenas | 1575 | 2 / 2 | 0,0150 / 0,0134 |

De los 4004 cruces, solo 833 en D1 y 834 en D2 tienen alguna posibilidad de acierto completo al desplazar los recitados dentro de sus líneas. Para la centena 500 son 43 y 39 de 572. La comparación es exigente porque bastan una línea sin esa centena o una repetición mal situada para perder la coincidencia.

**Control con signos frecuentes.** En 001–099 hay 248 parejas completas en D1 y 229 en D2 entre las 572. Una categoría que cubre casi todas las ventanas hace fácil acertar. Por ello el resultado de dos parejas se circunscribe expresamente a 100–799.

## Cómo se obtuvo la media de referencia

Dentro de una línea se probó cada rotación del recitado manteniendo juntas todas las apariciones de una pareja. Para cada cruce se multiplicaron las fracciones de rotaciones favorables de sus líneas. Se sumaron esos productos para obtener el número medio de cruces completos. En *puo* y *pouo*, por ejemplo, los desplazamientos que aciertan en D1 son 4 de 55 en Bv4, 15 de 90 en Aa6, 3 de 21 en Cb14, 4 de 23 en Ca13, 4 de 45 en Er3 y 5 de 45 en Ev7.

La referencia presupone que, al perder la correspondencia con el dibujo, todas las posiciones de cada línea serían equivalentes. Una recitación con expresiones características de principio y fin puede incumplir ese supuesto. La media **no es una probabilidad de desciframiento**. Delimitar seis líneas, el radio y las centenas después de observar B565 deja margen de selección. Tampoco son testimonios independientes las dos matrices o los dos cruces que comparten cuatro segmentos.

El programa guarda en el JSON las parejas completas y los desplazamientos favorables de la pareja de B565. Ejecutar `node cotejo/paresPuo.js --verificar`.
