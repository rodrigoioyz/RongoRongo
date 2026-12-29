# ¿Se alarga la serie al aparecer 530?

**B11 · 26 de diciembre de 2026** · [Diseño](plan430.md) · [Extensión fijada en B09](orden430.md#precisiones-para-el-contraste-de-títulos-de-b08) · [Programa](longitud530.js) · [Intervalos y comparaciones](longitud530.json)

**En la muestra legible del Bastón, el aumento medio dentro del renglón es de 0,14 y 0,12 componentes, lejos de uno entero.** Comparando con otros renglones que tienen el mismo inicio, la diferencia sube a 0,48 y 0,43. Son pocos ejemplos. No hay base para retirar automáticamente 530 de la transcripción y leer el resto como nombre.

Se recorrieron los intervalos entre dos 076 sucesivos al final de grupos compuestos legibles, sin atravesar un renglón, un 000 o un 999. Se contaron todos los componentes entre ambos, incluidos los del último grupo antes del segundo 076. Por ejemplo, en 069.076 – 530 – 205 – 225.076 se cuentan **530, 205 y 225**. Las tres posiciones originales de B01 no proporcionan intervalos elegibles de I. Una está en T, en I5 sigue una barra y en I3 aparece una laguna o un 076 aislado según la edición.

### Comparación con la misma línea y con el mismo inicio

Cada lugar objetivo se compara con la media de sus controles sin el código investigado. Se promedian después las diferencias, dando a cada lugar un voto. El control de renglón y el de inicio responden a preguntas diferentes. Algunos controles se reutilizan.

| Código inicial, edición | Intervalos elegibles | Casos y controles | Diferencia en la misma línea | Diferencia con el mismo inicio en otras líneas |
|---|---:|---:|---:|---:|
| 530 suelto, D1 | 260 | 7 y 251 | +0,14 (7 casos) | +0,48 (6) |
| 530 suelto, D2 | 222 | 6 y 214 | +0,12 (6 casos) | +0,43 (5) |
| 530–539, D1 | 260 | 23 y 231 | −0,02 (23 casos) | −0,04 (15) |
| 530–539, D2 | 222 | 17 y 199 | −0,16 (17 casos) | −0,05 (13) |

Los casos que contienen el código investigado pero no en la forma inicial requerida se apartan, dos por edición en la prueba principal y seis en la amplia. La extensión admite cualquier primer componente de la familia y no presupone que cada código equivalga a un signo indivisible. Al descontar el 530 las dos primeras diferencias de línea pasan a −0,86 y −0,88. No se encontró en otra línea ningún intervalo de control idéntico al resto, ni en la prueba estrecha ni en la amplia. Las secuencias son diversas, así que la ausencia de una repetición tampoco prueba que el elemento sea obligatorio.

[Davletshin (2012, pp. 100–102)](https://doi.org/10.4000/jso.6658) comparó varias clases de presuntos títulos y también intervalos que llegan a una barra. Aquí se exige un segundo 076 y se conservan las agrupaciones de la matriz. El resultado se refiere a esta versión concreta de la hipótesis de inserción. No reproduce las cifras de la tabla 6 ni contradice por sí solo la posibilidad de un título.

## Un caso que sí permite comparar ambos sentidos en un mismo renglón

Al ampliar la familia apareció el único resto de esa prueba que coincide con un control de la misma línea. En I4, al retirar 531 de 531 – 002 queda 002. El otro 002 del intervalo de control sigue a 011.076 en lugar de 726.076. No se trata de la misma secuencia con una sola inserción.

El contexto inmediato es más informativo. La [página 71 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) presenta **V726.076 – 531a – 002.076 – 532a – V726.076**. Los extremos conservan incluso la V. Las matrices dan Ia04 g23–27 y Ia8 g23–27. Los inicios recorren 726 → 002 → 726 y los centros difieren. Es otro tipo de comparación que la de B07, donde se exigían piezas distintas.

**Comprobación posterior fijada.** Buscar en todas las piezas tres inicios consecutivos A, B, A con A distinto de B y los cortes estrictos de B07. Contar todos, sin exigir 530, y después los que tienen un solo grupo intermedio a cada lado. Mostrar esos grupos y distinguir si son idénticos, si ambos pertenecen a 530–539 o si difieren. No contar dos ediciones como dos hallazgos. Se trata de acotar la singularidad del ejemplo ya visto.

Reproducción con `node baston/longitud530.js --verificar`. Los campos g y h numeran los grupos que contienen los dos 076. La letra r guarda la lista completa de componentes entre ellos.
