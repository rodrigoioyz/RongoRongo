# La longitud de la entrada tras barra y la identidad del seguidor

**B248–B249 · 28 de diciembre de 2026** · [Contraste establecido en B247](planBarra087.md) · [Programa](barrasPares.js) · [Bloques y distribuciones exactas](barrasPares.json)

Se retiran los cinco grupos de interés para no usar el resultado que motivó la prueba. Cada comparación tiene **la misma secuencia inicial literal y el mismo renglón**. Por ejemplo, un 090.076 de I3 tras barra tiene por controles los 090.076 de I3 situados después de un grupo legible. No se presta un control de I12 a un ejemplo de I3. Aquí *interior* significa que el grupo previo es legible y no una barra. No presupone que se haya conservado una barra anterior dentro de la línea.

## B248 · ¿Se repite el mismo seguidor según la posición?

Se usan [las marcas concordantes](conciliarBarras.md) en [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Se parte de 448 grupos legibles de dos o más componentes terminados en 076. Se eliminan los cinco triples con 021 y 090, 21 lugares sin vecino previo evaluable y 51 sin al menos un grupo siguiente legible antes del próximo comienzo, barra o duda. Se mantienen solo las combinaciones de renglón y grupo inicial que conservan las dos posiciones. Quedan 24 bloques con 85 lugares.

Entre 71 pares del mismo tipo de posición hay seis coincidencias del primer seguidor. En 72 pares que cruzan posiciones hay cuatro. Si se redistribuyen las etiquetas dentro de cada bloque manteniendo fijos los tamaños, se esperan 4,2 coincidencias de las diez en posiciones iguales. La fracción exacta con seis o más es **0,1304**. No se distingue con claridad una preferencia general por un seguidor específico debida a esta división. En I3 el mismo 205.076 tiene 071 en ambas posiciones.

## B249 · ¿Se mantiene el número de grupos?

La longitud incluye el inicio y se cierra al encontrar otro comienzo o una barra, sin contar el cierre. Se apartan cortes por laguna, dudas o fin de renglón y se vuelve a exigir que ambas posiciones estén presentes por cada bloque. Cuentan **21 bloques y 70 entradas**. La cantidad de tríos tenía interés previo por la investigación de 076. La prueba condicional exacta de esa cantidad se añadió después de observar las longitudes. Es un diagnóstico exploratorio.

| Selección | Tres grupos tras barra | Tres grupos en interior | Fracción de redistribuciones con tantos tríos tras barra o más |
|---|---:|---:|---:|
| Principal | **25/26** | **28/44** | 0,0033 |
| Fuera de I4 a I6 | 18/18 | 23/33 | 0,0185 |
| Sin ningún inicio que contenga 090 | 14/14 | 12/20 | 0,0208 |
| Solo 090.076 | 11/12 | 16/24 | 0,1067 |
| Admitir también entradas de un grupo | 25/27 | 29/48 | 0,0071 |
| Excluir las entradas que acaban en barra | 17/18 | 16/30 | 0,0069 |
| Excluir 076 adicional en los seguidores | 21/22 | 21/32 | 0,0092 |

La única excepción tras barra del primer renglón de la tabla es I4 #110, 090.076 – 071 antes de 633.076. El promedio de longitud tras barra menos el interior ponderando cada bloque por igual es −0,20 grupos. La diferencia más visible es la **regularidad de la longitud tres**, porque en el interior hay entradas tanto más cortas como más largas.

El estadístico principal de longitud redistribuye, por cada combinación de inicio y renglón, qué entradas completas llevan la etiqueta de estar tras barra, manteniendo el número real de etiquetas. Se combinan las distribuciones por suma de frecuencias. En la selección principal hay 1 074 954 240 de 322 486 272 000 distribuciones con 25 o más tríos tras barra. Se esperan 20,53. La prueba del seguidor usa todas las posiciones legibles del contraste anterior y conserva juntas las parejas que comparten una observación.

**Supuesto y límites.** La referencia aleatoria supone que las posiciones son intercambiables dentro de cada bloque. Unidades vecinas de una misma fórmula, daños que interrumpen la lectura y la propia segmentación por 076 pueden infringir ese supuesto. Las fracciones no son probabilidades de que una interpretación histórica sea cierta. Las filas son controles superpuestos que se eligieron al ver los resultados. Las doce combinaciones de grafía, inicio y marcas dejan el contraste de longitud entre 0,0023 y 0,0044 e incluyen la selección principal. Ninguna confirma por separado un efecto léxico.

Los cinco triples ausentes de la prueba merecen un cuidado especial. Los de I8 e I13 admiten respectivamente dos y cuatro campos bajo el criterio amplio, y el agrupamiento de 021h en I13 importa. El comportamiento general de las entradas tras barra no predice los dos casos particulares. [B238](puesto087.md) da el contexto. El contraste con corte en 076 final ubica 755.076.075 dentro de la entrada y modifica la distribución local.

Desde la raíz, `node baston/barrasPares.js I.csv tablets.json --verificar`. Los totales de las comparaciones emparejadas y sus miembros están en *detalle*. Las cinco variantes del final se encuentran en *sensibilidad*. El control sin I4 a I6 se calcula en cada fila de *salidas*.
