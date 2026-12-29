# ¿Se repite con otro acompañante la correspondencia entre 301 y 200?

**B404 · 28 de diciembre de 2026** · [Análisis de los intervalos](anclaAP.md) · [Programa](otraMano.js) · [Inventario completo](otraMano.json)

Hay una condición editorial que afecta directamente al resultado de B399. [R200](../serie022/formas.md) documentó en Aa1 dos diferencias entre [Barthel, 1958, p. 44](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=54) y [la edición digital](https://kohaumotu.org/Rongorongo/A/Aa01.html). La presente prueba pregunta si **el mismo cambio de cuerpo y de posición del acompañante se observa con otro signo cualquiera**.

| Intervalo | Impreso de A | Matrices D1 y D2 de A | Efecto |
|---|---|---|---|
| 1, frente a la entrada de 110 | 551’71 | 551.61 | Sigue habiendo un rasgo 61 integrado en 551. El 61 adicional depende de la edición. |
| 4, frente a la entrada de 200 | 301.8 | 301.82 | En el impreso el 8 ya coincide con el de P. Las matrices exigen aceptar además 82 por 8. |

La mano de 301 sigue siendo una interpretación de la forma según la clasificación de Barthel y Krupa. En el impreso, si se describe primero el cuerpo y luego la mano, quedan **300 61 8** en A y **8 61 200** en P. Con la lectura impresa hay una diferencia menos. Queda por explicar por qué se invierte la disposición y si importa la orientación de la cabeza. El orden de anotación no fija el orden de lectura.

## Dejar libre el otro signo

Se buscaron por una parte grupos de dos componentes con 201 o 301 y cualquier X, en ambos órdenes. Por otra, se buscaron bloques de exactamente tres componentes con una figura 200 o 300, 61 explícito y cualquier X. Se admiten de uno a tres grupos consecutivos de la misma línea. Para el orden propuesto en P se exige X seguido de 61 y luego del cuerpo. Se retienen además los demás órdenes. La única alteración en la segunda ejecución es la lectura de Aa1 #22 en D1 y #24 en D2. Las demás posiciones conservan su transcripción digital. Se excluyen los ceros.

| Resultado | D1 | D2 |
|---|---:|---:|
| Grupos de dos componentes con 201 o 301 | 8 | 4 |
| Bloques en orden X, 61, cuerpo | 1 | 2 |
| Bloques en los demás órdenes | 2 | 2 |
| Parejas con el mismo X, versiones digitales | 0 | 0 |
| Parejas con el mismo X, cambiando solo 301.82 por 301.8 | 1 | 1 |
| Parejas que se mantienen fuera de Aa1 y Pr5 | 0 | 0 |

La pareja que surge es precisamente la que motivó la pregunta. No es una predicción independiente. En los dos casos con otro orden se lee 200.700.61 en los pasajes paralelos de P y Q. No se obtiene un grupo de dos componentes con 201 o 301 y 700 que los explique en esta búsqueda.

### El caso de Berlín

D2 tiene en Oa5 #1–3 `8.4.64 – 29.61 – 200`. El segundo y tercer grupo imitan la disposición de P con 29 en vez de 8. D1 carece de ese renglón. Tampoco se halló una contrapartida 301.29 en la matriz. [Horley, 2012, pp. 254–255 y fig. 8](https://journals.openedition.org/jso/pdf/6695) advierte que al principio de Oa5 hay dibujos documentados por Fischer, ausentes del trabajo de Bastian e imposibles de confirmar con las fotos que pudo consultar. No se identificó de manera independiente qué parte exacta del grupo conserva la madera.

**Decisión.** Conservar Oa5 como lugar de inspección. No contarlo como un segundo par ni reconstruir un 301 perdido. Una segunda secuencia completa con el mismo X a ambos lados y documentación gráfica independiente sí permitiría distinguir una regla recurrente de una coincidencia local.

**Reproducción.** `node baston/otraMano.js I.csv tablets.json --verificar`. El indicador `impreso` selecciona solo la variante controlada de 301. En B398 la entrada sexta se obtiene de las matrices, en las que ambas versiones tienen 5 y 8. La [transcripción web de A en texto corrido](https://kohaumotu.org/rongorongo_org/translit/a.html) presenta ahí otra segmentación. No se mezclan las fuentes para completar lagunas.
