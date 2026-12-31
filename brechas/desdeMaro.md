# B830 · Ocultar maro y pedir el signo, y después exigir reciprocidad

31 de diciembre de 2026 · [Programa](desdeMaro.cjs) · [Todos los denominadores](desdeMaro.tsv) · [Casos positivos, fallidos e indeterminados](lugaresDesdeMaro.tsv) · [Sentido opuesto](fueraB3.md)

En cada posición oral se oculta el segmento completo y se buscan los componentes gráficos compatibles con las referencias de ambos lados de [B829](fueraB3.md). La búsqueda incluye ahora B. Se examinan los 4 222 segmentos de 83 líneas por versión, sin seleccionar primero una palabra. Se toman hasta ocho posiciones por lado. El centro gráfico tampoco se usa al buscar las referencias. Se llama **recíproco** al par para el cual tanto el segmento como el componente tienen una sola opción, el uno al otro. Esto no obliga a que todos los otros pares de la línea sean compatibles entre sí.

| Resultado | D1 | D2 |
|---|---:|---:|
| Segmentos con *maro* | 127 | 127 |
| Sin posición candidata | 86 | 85 |
| Con varias posiciones | 16 | 18 |
| Con una sola posición | 25 | 24 |
| Esa posición contiene 003 | 13 | 13 |
| Pares recíprocos con *maro* | 13 | 11 |
| De ellos, con 003 | 9 | 8 |
| Pares recíprocos sin *maro* que dan 003 | 5 de 474 | 5 de 474 |

Las dos ediciones comparten siete destinos recíprocos que contienen *maro* y dan 003 en ambas. Son Ab3 W44, Ab4 W80, Ab5 W45 y W48, **Cb2 W4**, Bv4 W46 y Bv5 W43. Esto describe la coincidencia de las dos matrices con un solo recitado. No implica siete descubrimientos independientes. D1 suma Ab5 W18 y W24 y D2 suma Ab5 W22. En Ab5 W24 D2 da 095, un desacuerdo explícito.

## Dos comprobaciones especialmente útiles

- De los cinco segmentos de una sola palabra *maro*, Ab2 W44, Ab5 W43 y Bv8 W8 carecen de lugar elegido. Ab4 W87 y Cb2 W4 dan 003 en ambas matrices. Solo **Cb2 W4** es además recíproco. La [tira añadida al segundo 280](fueraB3.md) es el ejemplo mejor acotado por este criterio.
- En Bv4 se pasa de [Bb4-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-034.png) a [Bb4-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-035.png), 739.3 y 739. En el [recitado, B XIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf), W45 y W47 comparten *ika* y *vaha*. En medio está *i to maro*. Bv5 W43 tiene *te maro* y la figura de [Bb5-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb5-034.png) presenta otra base.

## Resultados adversos en la propia B

En Bv6 W35, *i to maro* cae frente a [Bb6-029](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb6-029.png). El 003 abre el grupo siguiente, [Bb6-030](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb6-030.png), frente a W36. El programa cuenta el desacuerdo, sin desplazar el signo para corregirlo. También Ev2 W36 da 254 en ambas matrices.

**Bv3 W8 queda sin solución** en las dos matrices. Bv12 W30 y W32 son atraídos por dos referencias 006 que sitúan 059 y 004. Las posiciones W41 y W43 carecen de anclas compatibles, y W51 y W53 tienen dos opciones cada una. Ninguno de los seis emparejamientos específicos de [B827](figurasMaro.md) y [B828](avesMaro.md) se recupera de forma recíproca con esta regla general. Esta es una diferencia entre los métodos. Las aves y el cambio de figura ofrecen referencias más específicas, elegidas después de ver la línea. Por eso se mantienen como alineaciones locales propuestas.

Se necesita distinguir la asociación de un elemento visible con una palabra del recitador y la demostración de que un escriba quiso anotar esa palabra. Los recuentos recíprocos son reducidos y los extremos se basan en otras asociaciones del mismo recitado.

Reproducir con `node brechas/desdeMaro.cjs cotejo --verificar`. En la tabla de casos, la columna unica vale cero si no hay selección. Las opciones conservan grupo y número de componente dentro de grupo.
