# La escasez de barras se concentra en las entradas de dos grupos

**B100 · 27 de diciembre de 2026** · [Plan B98](planCortas.md) · [Direcciones de las entradas](fronteras513.md) · [Código](longitudMarca.js) · [Distribución por línea](longitudMarca.json)

Una barra sigue a **1 de 50** entradas de dos grupos (2,0 %) y a **85 de 429** entradas de tres o más (19,8 %) al exigir que conste en las dos fuentes. Para entradas de un grupo son 2 de 20 (10 %). El contraste de un grupo con tres o más es impreciso. Los datos no permiten formular una sola regla para toda longitud menor que tres.

## Prueba condicionada al renglón

En cada contraste la referencia son las entradas de tres grupos o más. Se elimina del contraste la otra longitud corta cuando corresponde. Se mantienen fijos dentro de cada línea el número de posiciones elegibles y el de marcas. Para cada línea se calcula la distribución hipergeométrica del número de marcas que caerían en posiciones cortas si todas sus posiciones elegibles fueran intercambiables. Se suman las variables mediante convolución. Se informa la cola unilateral inferior, incluida la observación.

| Muestra con marcas comunes | Cortas con barra | Largas con barra | Esperadas en las cortas | p unilateral |
|---|---:|---:|---:|---:|
| Uno o dos grupos | 3/70 | 85/429 | 12,45 | 0,000225 |
| Solo un grupo | 2/20 | 85/429 | 3,46 | 0,284 |
| Solo dos grupos | 1/50 | 85/429 | 9,59 | 0,000101 |
| Estricta, uno o dos | 1/49 | 47/259 | 7,65 | 0,000952 |
| Estricta, solo uno | 1/15 | 47/259 | 2,47 | 0,241 |
| Estricta, solo dos | 0/34 | 47/259 | 5,77 | 0,000884 |

Con las 89 marcas de B99 el contraste para dos grupos da p = 0,000086. Con las 88 en campo propio da 0,000108. Si se retira por completo la frontera dudosa de I10, en vez de conservarla sin barra, da 0,000099. La elección entre los dos conjuntos de 88 no explica la escasez.

## Qué cambia al retirar las dudas

Se mantienen las fronteras de B99. Se excluye cada intervalo que tenga un extremo dudoso o que no termine en 076 en ambos grupos de arranque. Se excluyen también barras interiores, lagunas, suplementos, dudas o un 076 dentro de los campos intermedios. No se unen intervalos separados por un inicio excluido. En la salida se enumeran las direcciones de los 49 casos cortos que sobreviven.

La única excepción de dos grupos, en I5, tiene una duda en **406.076?** y por eso desaparece al aplicar el filtro. La barra en sí está documentada en ambos registros. El resultado 0/34 es una medida de sensibilidad a la selección, no una prueba de que la regla sea absoluta. La excepción de I10 se excluye por el campo con laguna. La de I13 se conserva.

## Alcance

Una terminación **X.076 – Y** sin una tercera figura rara vez está acompañada por una raya inmediatamente antes del siguiente comienzo propuesto. Hay varias explicaciones posibles. El escriba pudo reservar la marca para ciertas entradas completas, o una parte de los presuntos arranques podría tener otra función dentro de una secuencia más larga. La prueba no puede decidir entre ellas. Tampoco demuestra que el siguiente X se use dos veces ni que un final duplicado represente dos entidades.

Los valores p pertenecen a esta comparación condicionada y no son la reproducción del p anterior ni de su corrección por ocho rasgos. Las hipótesis se eligieron conociendo el informe. Se trata de un solo objeto con fórmulas repetidas. La permutabilidad de las posiciones dentro de cada línea es un supuesto de referencia que puede fallar si el grabador agrupa los cortes. No se deben combinar las filas de esta tabla como ensayos independientes.

Ejecutar `node baston/longitudMarca.js I.csv --verificar`. El programa reproduce primero el inventario B99 y comprueba masa y esperanza de las distribuciones.