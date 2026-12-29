# ¿Distinguen 016 y 017 las formas de Metoro?

**B32 · 27 de diciembre de 2026** · [Plan previo](planTres.md) · [Antecedente R046](../iteraciones/hitos.md#r046) · [Índice](README.md)

**017 tiene una asociación posicional reproducible con *kotia*. La de 016 con *koti* es más frágil.** La distinción estricta falla en Br1. La muestra no permite atribuir la vocal final a una marca gráfica.

## Una sola tabla para las dos formas

Se utilizan las 82 líneas orales de O tras excluir Bv11. Hay 6 grupos con 016 y 14 con 017 en cada edición. El margen principal es ±2 segmentos. Cada celda muestra las coincidencias y, entre paréntesis, su media al desplazar circularmente el recitado dentro de cada línea.

| Grupo | D1 *koti* | D1 *kotia* | D2 *koti* | D2 *kotia* |
|---|---:|---:|---:|---:|
| 016 | 3/6 (0,33) | 0/6 (0,16) | 2/6 (0,33) | 0/6 (0,16) |
| 017 | 1/14 (0,16) | 7/14 (1,72) | 1/14 (0,16) | 7/14 (1,72) |

El 7/14 ya estaba en R046. La comparación con *koti* y la asignación conjunta son nuevas. En ambas ediciones las siete parejas 017 con *kotia* proceden de Br2, Cb6 dos veces, Cb14, Ca9 y Er5 dos veces. Son cinco líneas de tres piezas, leídas por la misma persona. El caso cruzado es [Br1](https://kohaumotu.org/rongorongo_org/metoro/br01.html), donde la secuencia se imprime *koti ïa* en la web y *koti iā* en [Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf). Se mantienen dos tokens en ambos casos.

Para 016 con *koti*, [Bv8](https://kohaumotu.org/rongorongo_org/metoro/bv08.html) y [Er2](https://www.kohaumotu.org/rongorongo_org/metoro/er02.html) coinciden en D1 y D2. En Aa6, el segmento 28 queda a distancia 2 en D1 y a 3 en D2. No se amplió el margen para recuperarlo. En Er2, el 016 se proyecta en el segmento 19, que acaba en *henua*. El 21 agrega *koti*. Entre ambos aparece *toki*, también en el 22. Por eso Er2 por sí sola no identifica qué parte del sintagma corresponde a 016.

## Pruebas de sensibilidad y asignación conjunta

El orden de las cuatro celdas es 016 con *koti*, 016 con *kotia*, 017 con *koti*, 017 con *kotia*. El balance suma las dos correspondencias propuestas y resta los cruces. Se calcula sin permitir que un segmento o un grupo gane dos veces.

| Selección | D1 | D2 | Balance D1 / D2 | Fracción de giros con balance igual o mayor D1 / D2 |
|---|---|---|---|---|
| ±2 | 3, 0, 1, 7 | 2, 0, 1, 7 | 9 / 8 | 0,0000152 / 0,000237 |
| ±2 sin Er2 | 2, 0, 1, 7 | 1, 0, 1, 7 | 8 / 7 | 0,0000969 / 0,00119 |
| ±2 sin Keiti | 2, 0, 1, 5 | 1, 0, 1, 5 | 6 / 5 | 0,000430 / 0,00731 |
| ±1 | 1, 0, 1, 7 | 0, 0, 1, 7 | 7 / 6 | 0,000103 / 0,00136 |
| Exacto | 0, 0, 0, 3 | 0, 0, 1, 4 | 3 / 3 | 0,00615 / 0,0127 |

Las combinaciones de los giros conservan las posiciones relativas entre las dos voces. Se empareja en orden por máximo número y mínima distancia sin consultar las etiquetas. No hay empates que alteren el balance observado. Las fracciones miden concentración de posición en una hipótesis ya seleccionada. No corrigen la selección histórica de candidatos, ni expresan la probabilidad de acertar la traducción.

**Control decisivo para distinguir formas.** Solo Bv8 contiene las dos voces. Contiene dos grupos con 016 y ninguno con 017. Solo Aa6 contiene ambas grafías dentro de la muestra, y de las dos voces tiene únicamente *koti*. No hay una sola línea con las cuatro. Al mantener fijas las posiciones e intercambiar las etiquetas orales dentro de la línea solo hay dos asignaciones distintas en todo el corpus. Una de las dos da el balance observado. Este control exploratorio explica por qué un resultado fuerte frente a giros no establece que cada grafía seleccione una terminación distinta.

## Cómo replicar

[Programa](koti.js) · [Resultados por edición, margen y línea](koti.json). Ejecutar `node baston/koti.js --verificar` en la raíz. Se lee O en orden oral, incluidas las inversiones existentes de Ev. Los segmentos se cuentan desde 1 en la matriz. Los rótulos de la web pueden desplazarse cuando dos segmentos del impreso quedan juntos en la página. Las posiciones centrales se obtienen por el piso de (índice desde cero + 0,5) × segmentos / grupos, y se suma 1.

Hay cinco segmentos con el código oral 45 (*koti*) y doce con 86 (*kotia*). Ab2 repite la palabra dentro de un mismo segmento y cuenta una vez. Se conservan *koti hia* en Bv8 y *kotia hia* en [Cb6](https://www.kohaumotu.org/rongorongo_org/metoro/cb06.html) como dos formas distintas. Se excluyen 87 (*toki*) y 73 (*kokoti*) de estas dos columnas. En el JSON, A contiene grupo, forma normalizada, centro y código. B contiene segmento y forma oral. Cada pareja de path da grupo, código gráfico, segmento y código oral. La rotación cero está incluida y las multiplicidades se combinan como enteros. Las dos ediciones comparten la misma lista oral.
