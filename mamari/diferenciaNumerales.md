# R212 · De nueve a seis coincidencias fuera de Mamari

24 de diciembre de 2026 · [Protocolo](planNumerales.md) · [Resultados de R205](numerales.md) · [Cálculo](criteriosNumerales.js)

**La diferencia se explica por tres apariciones del índice oral 8, *rua*.** En ninguna de las tres aparece el índice 345, *erua*, ni la secuencia 7, 8 en el mismo segmento. Se verificaron ambas ediciones. El número 8 en esta comparación designa una palabra del recitado y es independiente del código gráfico 008.

| Línea | Grupos de D1 | Grupos de D2 | Grupo repetido | Segmento | Índices de palabras |
|---|---|---|---|---|---|
| Bv2 | 6–7 | 6–7 | 040 | W6 | 5 3 77 259 **8** 260 |
| Ab6 | 90–91 | 92–93 | 050 | W115 | 6 240 **8** |
| Er6 | 30–31 | 31–32 | 040 | W38 | 40 132 **8** |

## Cambiar una regla cada vez

El programa anterior admitía 345 u 8 para «dos» y 348 o 336 para «tres». Contaba rachas, aunque una mención sirviera para más de una. Se reconstruyó su puntuación observada con 108 rachas en D1 y 103 en D2, dejando fuera Ca10 y Ca11. Cada fila de la tabla añade un cambio a la anterior.

| Regla acumulada | Mamari D1 / D2 | Otras tres tablillas D1 / D2 |
|---|---:|---:|
| Criterio anterior | 16 / 17 | 9 / 9 |
| Restringir la voz a 345 y 348 | 16 / 17 | 6 / 6 |
| Proyectar al segmento entero y usar radio dos | 16 / 17 | 6 / 6 |
| Emparejar una sola vez y en orden | 16 / 17 | 6 / 6 |
| Usar los grupos completos y exclusiones de R205 | 16 / 17 | 6 / 6 |

Aquí se aíslan los cambios en los **aciertos observados**. Las medias y las probabilidades requieren el modelo de azar de cada prueba. El programa anterior usa 5.000 desplazamientos aleatorios. R205 combina todos los giros de cada línea y cuenta menciones con pareja. No se deben mezclar sus denominadores.

La coincidencia de nueve que daba el radio tres en R205 era insuficiente para reconstruir el criterio anterior. En el programa recuperado los tres casos adicionales entran por la selección de palabras. Esto no decide qué significaba *rua* en cada pasaje. Se mantiene el protocolo previo de R205 para el artículo.

Ejecutar `node mamari/criteriosNumerales.js`. La salida incluye las posiciones y los índices de los segmentos discrepantes.
