# En T solo queda una pareja comparable con el mismo primer signo

**B20 · 26 de diciembre de 2026** · [Criterio de B19](intercambio002.md#control-de-las-oportunidades-y-de-la-edición) · [Datos](oportunidadesT.json) · [Código](oportunidadesT.js) · [Transcripción completa de T, p. 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90)

De las once ventanas numéricas de T, ocho conservan los tres grupos de la transcripción de Barthel al nivel de sus bases. Cuatro de las ocho no llevan calificadores internos. **La única pareja con el mismo primer grupo entre las ocho es precisamente T6 y T8.** Desaparece así la impresión de haber elegido una inversión entre muchas parejas comparables de T. Es una observación concreta con un denominador muy pequeño.

### Las once ventanas de D2

| T de Barthel | Posición de P en D2 | P – A.076 – B en D2 | Dictamen frente al impreso |
|---|---|---|---|
| T3 | Tb9 g5 | 009 – 405.076 – 530 | Coincide. |
| T3 | Tb9 g11 | 305 – 069.076 – 542 | Coincide en la base, con 305s. |
| T4 | Tb8 g11 | 069 – 049.076 – 405 | Excluir. En el impreso hay V076.069 – 049f.076 – V405.300.076. |
| T4 | Tb8 g13 | 405 – 300.076 – 430 | Excluir. Es el mismo compuesto anterior dividido en D2. |
| T6 | Tb6 g2 | 700 – 600.076 – 533 | Excluir. El impreso comienza tras laguna con V600.076 – 533b, sin un 700 previo legible. |
| T6 | Tb6 g11 | **002 – 535.076 – 430** | Coincide. |
| T6 | Tb6 g14 | 700 – 022.076 – 126 | Coincide. |
| T8 | Tb4 g2 | **002 – 430.076 – 530** | Coincide. |
| T8 | Tb4 g5 | 020 – 023.076 – 530 | Coincide en la base, con V023.076. |
| T9 | Tb3 g3 | 059 – 090.076 – 070 | Coincide en la base, con 059f. |
| T10 | Tb2 g5 | 600 – 011.076 – 053 | Coincide en la base, con 011.V076. |

La numeración de T se traduce aquí por el contenido de cada línea. La tabla depura las once ventanas de D2, sin incorporar secuencias que solo se obtendrían leyendo signos dudosos del impreso, por ejemplo en T2 o T5. El 700 que aparece más adelante en T6 sí está en el impreso.

### Pares de lugares dentro de una misma pieza

Se cuentan todos los pares sin orden. Una coincidencia cruzada significa que A en una fila es B en la otra o viceversa, con el número exacto. Para el intercambio amplio deben corresponder **ambos** tras reducir 530–539. No hay intercambios exactos completos ni en las filas siguientes ni en las otras piezas. Las etiquetas de la tabla no atribuyen valores lingüísticos.

| Selección | Ventanas | Igual P | Al menos una coincidencia cruzada con igual P | Intercambio amplio con igual P | P distinto | Al menos una coincidencia cruzada con P distinto | Intercambio amplio con P distinto |
|---|---:|---:|---:|---:|---:|---:|---:|
| T, D2 | 11 | 2 | 1 | 1 | 53 | 2 | 0 |
| T, bases corroboradas | 8 | 1 | 1 | 1 | 27 | 0 | 0 |
| T, sin calificadores | 4 | 1 | 1 | 1 | 5 | 0 | 0 |
| I, D1 | 187 | 230 | 5 | 0 | 17161 | 368 | 0 |
| I, D2 | 164 | 179 | 2 | 0 | 13187 | 271 | 0 |
| G, D1 | 16 | 2 | 0 | 0 | 118 | 2 | 0 |
| G, D2 | 16 | 2 | 0 | 0 | 118 | 3 | 0 |

A tiene dos ventanas por edición, de P diferente, sin coincidencias cruzadas. Ninguna otra pieza alcanza dos ventanas. Los resultados por pieza están en el JSON, incluso si no había ventanas. Las medidas describen estas transcripciones y comparten muchos signos entre pares. Del único ejemplo de T no se infiere una ley de inversión.

Reproducción con `node baston/oportunidadesT.js --verificar`. El programa coteja cada fila de B19 con su matriz de origen. La lista editorial de inclusiones se fijó a mano leyendo la página 80. No se modificó el corpus.
