# B427 · ¿Se puede explicar el fallo de Ab8 sin ajustar la regla a 001?

29 de diciembre de 2026 · Seguimiento exploratorio de [B426](ladosRei.md) · [Código](aveRei.js) · [Casos y sensibilidad](aveRei.json)

El único fallo de la regla de un paso ocurre en Ab8. La secuencia es 001 – 600.007. Al buscar *henua* inmediatamente antes de *Rei* se encuentra en cambio *manu*, ave. La explicación que se pone a prueba es que el propio 600 de 600.007 recibe ese segmento. El lugar anterior queda entonces disponible para 001.

## Comprobación en otras líneas

Se retiró Ab8 del cálculo y se mantuvo el emparejamiento por orden entre los grupos con 007 y los segmentos con *Rei*. Se contó *manu* en el segmento oral anterior sin utilizar *henua*. Se conocía la asociación entre aves y *manu* y ya se había visto la excepción de Ab8. Esta es una explicación examinada después del hallazgo.

| Grupo emparejado con *Rei* | Casos con *manu* justo antes |
|---|---:|
| 600.007 en Ab2, Aa3 y Aa4 | 5/5 |
| Otros grupos con 007 en esas mismas líneas | 1/8 |
| Otros grupos con 007 en Tahua sin Ab8 | 2/22 |
| Otros grupos con 007 en todas las piezas sin Ab8 | 4/49 |

Tres casos proceden de Aa3. Dos de ellos siguen a 600.075. Al retirar esos dos quedan tres de tres, en tres líneas distintas. Las filas de control se solapan y no se suman. Estas cinco posiciones no tienen un 001 simple inmediatamente antes. En ellas *manu* está cero veces en el segmento de *Rei* y una en el siguiente.

## Volver al caso que motivó la pregunta

En [Ab8, edición de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=195), el segmento W63 termina en *o te henua*, W64 contiene *manu rere* y W65 contiene *Rei*. Es compatible con un reparto de tres componentes en el mismo orden.

| 001 | 600 | 007 |
|---|---|---|
| W63, *henua* | W64, *manu* | W65, *Rei* |

Si Metoro nombraba por separado lo que veía en el compuesto, el desfase deja de ser extraño. Una lectura que desarrollase los componentes también podría producir ese orden. El resultado de B426 sigue siendo **7/8**. No se computa un octavo acierto independiente después de cambiar el criterio.

## Dónde se rompe la pauta

Ab1 contiene otros dos 600.007. Allí se cuentan tres grupos con 007 y cinco segmentos con *Rei*. Se ensayaron las diez formas de elegir tres de esas cinco menciones respetando el orden. Ninguna coloca *manu* inmediatamente antes de los dos 600.007, ni siquiera antes de uno de ellos. En seis opciones aparece una vez en el mismo segmento. Por tanto no hay una regla universal de un segmento por componente. Tanto separar como reunir palabras puede depender del registro de Jaussen o de la fórmula recitada.

Verificación con `node cotejo/aveRei.js --verificar`.
