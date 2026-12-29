# ¿Se escriben dos resultados distintos en el último puesto?

**B114 · 27 de diciembre de 2026** · [Plan de comparación](planEnumerar.md) · [Código](enumeraciones.js) · [Todos los controles](enumeraciones.json)

En los 24 intervalos estrictos de cuatro campos, seis acaban en la pareja idéntica ya conocida. Los otros **18** admiten por su longitud la lectura X.076 – Y – A – B con A y B diferentes. Dos de esos 18 acaban en una barra compartida.

## ¿Podrían A y B ocupar cada uno por separado el puesto final?

Solo en I4 #19 e I12 #59 se documenta un trío de otra línea con el mismo comienzo X.076 – Y. En ninguno reaparece A o B como su final. Los otros 16 carecen de contexto comparable. Por tanto hay dos oportunidades para ese contraste, no dieciocho fallos.

Si se prescinde de X e Y, en solo dos intervalos se atestiguan A y B por separado al final de tríos de otros renglones. Son I10 #69, con 700 y 208, e I4 #74, con 600 y 060. Ambos sobreviven a la supresión de letras. Cambiar los dos vecinos reduce mucho el valor de estos ejemplos.

## ¿Hay un enlace entre nombres o un introductor repetido?

| Forma después de X.076 e Y | Material comparable | Resultado |
|---|---|---|
| A – C – B | Seis de cinco campos totales, todos con A distinto de B | Ninguna C vuelve en esta posición entre dos términos distintos en otra línea. |
| C – A – C – B | Seis de siete entradas de seis campos tienen A distinto de B | Una coincidencia en I1 #11, sin barra. El supuesto C es idéntico a A. |
| C.A – C.B | Ninguno de los 18 tiene dos campos finales complejos | Sin oportunidad de contrastar un prefijo incorporado en los dos campos. |

En I1 #11 se lee **090.076 – 175 – 002 – 002 – 002 – 020.010**. Una serie de tres 002 produce el mismo resultado mecánico que poner un introductor dos veces alrededor de otro signo igual. No permite aislar un elemento coordinante. Quitar las letras solo añade un caso en que Y y A coinciden por número, I2 #111. La notación de los resúmenes es [total, con barra común].

No se recupera una coordinación productiva con los criterios de [B113](comparacionPolinesica.md). Con tan pocas oportunidades no se puede excluir una enumeración sin marca o con signos no identificados. Ejecutar `node baston/enumeraciones.js I.csv --verificar`.

**Observación posterior.** Entre los 18 finales distintos llaman la atención seis Y de la clase 021 y dos 022h. I3 con 022h delante de 530 ya se conocía por [el cotejo con T8](horleyIT.md). Esta concentración sugiere probar si parte de la longitud extra está antes del supuesto par final.