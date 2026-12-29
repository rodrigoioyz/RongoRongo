# 071 después del mismo inicio, solo, en medio y al final

**B144 · 27 de diciembre de 2026** · [Criterios y dos casos de origen](omitirY.md) · [Buscador](tresPuestos.js) · [Cada dirección en D1 y D2](tresPuestos.json)

De las 34 entradas breves y 218 tríos estrictos salen solo dos combinaciones de inicio y figura que satisfacen las tres condiciones en líneas distintas. Con 071 hay tres elecciones de trío intermedio. Con 070 hay cinco. Las ocho combinaciones reutilizan las mismas dos formas breves y los mismos dos tríos con la figura final. Hay **doce entradas físicas** en el inventario, no veinticuatro.

## La serie de 071

| Puesto de 071 | I.csv | Entrada | Inicio posterior | D1 | D2 |
|---|---|---|---|---|---|
| Único tras el comienzo | I4#110 | 090.076 – 071 | 633.076 | Ia04#110 | Ia8#104 |
| Y | I5#3 | 090.076 – 071 – 295s | 090.076 | Ia05#3 | Ia7#3 |
| Y | I14#74 | 090.076 – 071 – 600 | 053.076 | Ia14#74 | Ia12#74 |
| Z | I7#60 | 090.076 – 001V – 071 | barra y 099.076 | Ia07#60 | Ia5#61 |

En los cuatro casos de la tabla se conservan los grupos numéricos y el comienzo posterior. Para el tercer ejemplo de Y, I5#20, D2 Ia7#20 une 090.076.071 en un grupo y cambia el orden interno del comienzo siguiente. No se usa como control de separación.

La forma de I7 es especialmente útil. [El calco y la notación impresa](puestoZ.md) atestiguan una barra al final. La notación conserva más detalle que las matrices numéricas. El 071 final de I7 y el 071 de la breve de I4 tienen la indicación V en Barthel según [B85](puestoZ.md) y [B102](mismoInicio.md). Esto no identifica automáticamente cada realización de 071 con la misma palabra.

## La serie de 070

La lectura breve de I14#69 tiene 090.076 – 070 – 073.006.076 en D1 Ia14#69. D2 Ia12#68 da **090 – 076 – 070 – 073.006.076**. Los componentes sobreviven en el mismo orden, pero cambia precisamente la frontera en discusión. No puede contarse como otra confirmación estricta de un único grupo X.076.

El Z de I6#64 conserva la barra y 202.076 en D1 Ia06#64 y D2 Ia6#61. Las alternativas de Y con el comienzo siguiente íntegro en ambas matrices son I7#48, I3#3 e I2#8. En I7#93 cambia el corte de 084.076. En I4#79 se conserva el trío y cambia 021.090.076 a 090.021.076 después. Este último trío comparte 090.076 y 600 con I14#74, pero no su continuación. 070 y 071 se mantuvieron separados en todo el cálculo.

## Límites y trazabilidad

Los localizadores G cuentan desde uno en la matriz respectiva. Los rótulos de línea no son directamente intercambiables. El buscador usa los grupos y el inicio siguiente. En los dos casos con barra, la búsqueda contigua inicial se detuvo ante [0]. Solo en presencia de una barra compartida por CSV e impreso se controló específicamente un único grupo [0] seguido por el comienzo esperado. Se registró en una lista separada. No se saltan ceros en general. Resultado en D1, diez casos íntegros y dos con barra. En D2, seis íntegros y dos con barra. Los otros cuatro desacuerdos se detallan arriba.

**La alternancia está documentada al nivel de códigos.** El mismo 071 numérico puede ocupar Y o Z después de 090.076. Por tanto, una correspondencia rígida que identificara 071 como resultado solamente por su posición final en I7 no está justificada. Si 071 fuera un nombre podría tener papeles diferentes, o bien Y y Z podrían formar una sola expresión. Ni la alternancia ni los recuentos de B143 prueban una elipsis, una pronunciación o la identidad del referente.

`node baston/tresPuestos.js I.csv --verificar`
