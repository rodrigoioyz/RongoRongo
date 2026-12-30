# B425 · El mismo par 001 – 191.048 entre dos marcas de *Rei*

29 de diciembre de 2026 · Control adicional · [Código](reiHenua.js) · [Rangos de alineación](reiHenua.json)

**En dos tablillas, justo después de una figura que contiene 007, aparecen 001 y 191.048 en ese orden.** Al emparejar los grupos que contienen 007 con las menciones de *Rei*, el primer segmento disponible para 001 conserva *henua* en ambas. En la versión más extensa se oye una cláusula y en la abreviada quedan dos palabras.

| Lugar | Serie gráfica entre los límites, incluidos estos | Marcas de voz | Primera expresión interior |
|---|---|---|---|
| [Bv11, impreso](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) | 049f.007 – **001 – 191.048** – 380.044 – 007 | W15 y W20 | [W16, *kua oho ki te henua*](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=13) |
| [Er4, transcripción](https://www.kohaumotu.org/rongorongo_org/e/er0304.html) | 007 – **001 – 191.048** – 520fy.044 – 520fy.044 – 007 | W40 y W46 | [W41, *te henua*](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28) |

La expresión de Bv11 es aproximadamente «se dirigió a la tierra». El sujeto y el referente exacto quedan abiertos. [Métraux, fig. 56 y lista n.º 15](https://www.kohaumotu.org/rongorongo_org/metoro/metraux.html) cita la frase al tratar el carácter descriptivo del recitado. Su numeración no es la de los segmentos de la matriz y no constituye otra lectura. La posición se deduce aquí sin usar la numeración de esa lista.

## Cómo se obtiene la correspondencia

La relación de [007 con *Rei*](../informes/Rei_y_sus_acompanantes.html) se había estudiado antes de esta pregunta. En Bv11 las cuatro posiciones G14, 18, 36 y 38 corresponden por orden a W15, 20, 44 y 48. En Er4 son G27 y 32 en D1 y G28 y 32 en D2, en ambos casos frente a W40 y W46. D2 conserva solo un 520.044 dentro del intervalo. Las dos ediciones conservan el par inicial.

Se admite que cada grupo gráfico interior reciba uno o más segmentos de voz contiguos y que cada marca *Rei* ocupe solo el segmento de su mención. En Bv11 hay tres grupos interiores para cuatro segmentos. Se puede ampliar cualquiera de los tres. En todas las distribuciones el primero recibe W16. En Er4 hay cuatro grupos para cinco segmentos en D1 y tres para cinco en D2. Por el mismo motivo W41 queda siempre con 001. Esta consecuencia depende de respetar los límites, no de que se haya demostrado la correspondencia de las palabras intermedias.

En las 83 líneas con voz estas son las dos apariciones de un grupo que incluye 191 y 048. La fuente externa de trece piezas también contiene 191a.048f en Hv5, con otros vecinos y sin recitado. Las letras y uniones se pueden comprobar en [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json).

## Control de todos los intervalos

Hay 13 líneas con al menos dos marcas de cada serie y la misma cantidad en ambas. De 23 intervalos consecutivos, 19 tienen al menos un grupo interior y suficientes segmentos para este reparto. En ellos hay nueve posiciones con 001 simple. En dos la palabra está en todos los repartos, en cinco solo en algunos y en dos en ninguno. Estas dos últimas son Aa2 y Ev3, ambas con lagunas interiores. Los rangos por posición no se deben combinar como si las asignaciones fueran independientes.

Si *Rei* absorbiera el siguiente segmento o hubiera omisiones se perdería la obligatoriedad. Bv11 y Er4 son un paralelo dirigido, no una prueba ciega ni la misma frase completa. La coincidencia concreta de *te henua* en ambos, dentro de expresiones de longitud diferente, tampoco permite separar el artículo. Para ello hacen falta los [contrastes de Mamari](serieNueva.md).

Verificación con `node cotejo/reiHenua.js DATOS --verificar`. DATOS contiene tablets.json.
