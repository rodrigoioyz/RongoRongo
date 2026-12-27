# Dos maneras de contar 88 marcas que no seleccionan los mismos casos

**B72 · 27 de diciembre de 2026** · [Programa](concordarEntradas.js) · [Correspondencia de las 97 marcas](concordarEntradas.json) · [Cotejo del impreso](conciliarBarras.md)

Se confrontaron dos archivos de la misma revisión del proyecto de J. Gregorio de Souza, [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) e [I_stanzas.txt](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt). El primero contiene 14 líneas con 97 marcas. El segundo contiene 509 filas no vacías, 89 de las cuales terminan en 999, 999h o 999t. Los dos archivos representan una misma pieza.

## Qué diferencia hace para 430 y 076

- **I6, barra 2.** En [Barthel, p. 72](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) y en I.csv, tras 726 y la barra viene 430, seguido de 006.022f.076. Al pasar de la fila 203 a la 204 del TXT se salta directamente de la marca a 006.022f.076. Falta ese 430 concreto. Hay otro 430 dos filas antes. Contar las estrofas como ventanas literales convertiría una excepción de [B39](desfase076.md) en un acierto de inicio con 076.
- **I7, barras 11 y 12.** La fila 190 acaba en 372. La 191 comienza en 076.076t. El TXT omite la laguna, el trío 090 – 002 – 010.700 y la barra posterior del CSV. El caso sin 076 no se puede decidir mediante esta selección de estrofas.
- **I8, barra 9 del impreso.** La fila 141 sí acaba en 607 – 000! y la siguiente comienza en 090.076. Hay un corte de fila sin una marca 999.
- **I10.** La fila 76 conserva la marca posterior a 059f, donde el impreso tiene 001.

## Qué se emparejó

Cada marca del TXT se buscó en el CSV por el tipo de marca y el campo literal inmediatamente anterior, conservando el orden completo de los archivos. Hay una única asignación que cubre las 89. Se reservó el campo siguiente para comprobar la correspondencia. En 84 coincide literalmente. Este 84 no tiene relación con los 84 pares legibles de B31.

| Final de fila TXT | Línea y campo del CSV | A la derecha en CSV | Al inicio de la fila siguiente del TXT |
|---|---|---|---|
| 82 | I9, 3 | 604?.076? | 604?.076 |
| 83 | I9, 10 | 050.076 | (076.)076 |
| 203 | I6, 29 | 430 | 006.022f.076 |
| 217 | I6, 74 | 129 | 129(.)129.076 |
| 223 | I6, 97 | 607.000! | 607.(076) |

Ocho marcas del CSV no tienen pareja en las estrofas. Son I10 campo 98, I9 campos 14 y 80, I7 campo 116, I5 campos 2 y 29, I3 campo 28 e I1 campo 2. Los campos se cuentan desde uno y sin separar el campo compuesto de I5. No se deduce la razón editorial de la omisión.

## Por qué no se recupera una muestra solo con su tamaño

De las 89 marcas del TXT, **88** están en un campo propio del CSV. Se excluye I5 campo 39, donde 999.440.076 comparte un campo. También **88** tienen barra en el impreso según B70. Aquí se excluye I10 campo 114. Los dos conjuntos tienen en común 87 casos.

Esto no identifica cuáles eran las 88 fronteras de un cálculo previo sobre 513 entradas y 499 límites interiores. El TXT tiene 509 filas e incluso hay filas que cruzan la separación entre renglones del CSV. Para certificar la muestra previa hacen falta los identificadores de sus entradas o el procedimiento que las generó. No se recalculó la prueba sobre tríos cortos ni se atribuyeron sus resultados al TXT.

## Reproducir

Descargar [I.csv](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) e [I_stanzas.txt](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt) y ejecutar `node baston/concordarEntradas.js I.csv I_stanzas.txt --verificar`. Se comprueban ambas huellas, normalizando finales de línea. La tabla de salida conserva campos originales, el número de barra del impreso y la fila de estrofa. Un valor nulo indica que la correspondencia falta.