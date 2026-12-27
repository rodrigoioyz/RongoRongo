# Un tramo completo del Bastón sin 076

**B39 · 27 de diciembre de 2026** · [B31](funcion076.md) · [B36](funcion076B.md) · [Código](desfase076.js) · [Casos](desfase076.json)

**En I7, entre las barras 11 y 12, se lee `090 – 002 – 010.700`.** Los tres grupos carecen de 076. El siguiente grupo, ya pasada la segunda barra, es `076.076t`. La proximidad de esta forma doble permite plantear una relación entre ambos tramos, pero atribuir uno de los dos componentes al tramo anterior exigiría justificar el cruce de la barra.

Este caso permite descartar que *cada* tramo entre barras contenga un 076 explícito en la transcripción. También hay que tratar con cautela la regla inversa. Un tramo sin 076 transcrito podría ser de otra clase, o la transcripción podría ser incompleta.

## Qué se encontró en las diez excepciones de B31

Se cotejaron las continuaciones de los diez pares sin terminación estricta a la derecha en la [transcripción digital de Barthel, 1958, pp. 72–74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf). Los números de barra son los de [B31](barras076.json). Son grupos gráficos, no signos individuales. [Davletshin, 2012, pp. 98–99](https://doi.org/10.4000/jso.6658) ya describió la proximidad de las barras a 076 contando signos.

En cinco excepciones el primer grupo **sí contiene** 076. Hay un 076 aislado en I7#2, I9#3 e I9#9, una variante doble en I7#12 y un componente interior en I6#4. Con este criterio amplio, 79 de los 84 pares de B31 tienen 076 en el primer grupo posterior. Para los otros cinco se preguntó si el segundo grupo terminaba en .076.

| Barra | Primer grupo | ¿Se cumple en el segundo? | Qué cambia en las matrices |
|---|---|---|---|
| I6#7, ejemplo de partida | 129 | Sí, 129.076 | D2 une las dos bases en un grupo. |
| I6#2 | 430 | Sí, 006.022f.076 | D2 reúne las dos partes y también registra un 076 después de 430. |
| I6#3 | 606 | No. La marca aparece en el cuarto. | D2 tiene 606.076 en el primero. |
| I7#11 | 090 | No. Se llega a la siguiente barra. | Las dos matrices conservan los tres grupos. |
| I13#4 | 161 | No. La marca aparece en el cuarto. | D1 tiene 161.076 en el primero. |

Al retirar el ejemplo que motivó la comprobación queda **1 de 4**. Sin I6 completa quedan **0 de 2**. La concentración en I6 y la segmentación de D2 impiden proponer que el segundo grupo sustituye regularmente al primero. Tampoco procede corregir 606 o 161 a partir de una expectativa de posición. Las dos ediciones discrepan en ambos lugares y la discrepancia cambia de dirección.

## Controles de posición

En M se localizaron los cinco ejemplos por el grupo anterior y el código [0], que juntos ocurren una vez en su línea. El grupo posterior se dejó libre. Para el control se buscó cada base sin 076, con ambos vecinos legibles, fuera de los extremos y sin ceros ni 999 en el trío. Se contó si el vecino siguiente era un compuesto terminado en .076.

En la misma línea, para 430 se obtiene 1/2 en cada matriz y para 161 se obtiene 0/1. Las otras tres bases carecen de controles locales. En las demás líneas, excluida también I6, después de 090 la terminación aparece en 17/23 casos en D1 y 14/22 en D2. Después de 161 aparece en 2/3 y 1/2. Esas proporciones miden oportunidades de coincidencia. No sirven para restituir componentes omitidos.

Como control exploratorio se buscó, en todas las piezas, el arranque **X – Y** o **X.076 – Y** con un tercer grupo legible, y el final **Y – Z** con un grupo anterior legible, para los cinco tríos del impreso. No apareció otra ubicación en las matrices. D2 no ofrece siquiera los dos tríos con desplazamiento de I6 porque reúne sus grupos. Los casos de ambas ediciones no se suman.

## Inspección del calco

Se comprobó el [calco de Barthel](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) de 2835 × 617 píxeles con la huella de [B25](fotosIT.json). Los rectángulos se dan como x, y, ancho y alto, desde la esquina superior izquierda. La inspección es manual.

| Pasaje | Rectángulo en píxeles | Observación |
|---|---|---|
| I7#11–12 | 2290, 269, 140, 40 | Dos trazos verticales encierran los tres grupos. El contorno curvo doble viene después del segundo trazo. |
| I7#9 | 1810, 267, 220, 42 | Referencia con prolongación curva en 090.076 después de barra, en la misma línea. |
| I14, grupos 73 y 74 de B36 | 1594, 575, 75, 42 | Del simple al compuesto sin barra intermedia. |
| I14#3 | 2135, 575, 105, 42 | Del simple al compuesto con un trazo vertical intermedio. |

El calco y la transcripción pertenecen a la misma tradición editorial. La comprobación pendiente en la madera debe incluir las dos barras de I7, el grupo anterior y la forma doble que sigue.

Ejecutar `node baston/desfase076.js --verificar` desde la raíz. Los pares del control interior indican aciertos y oportunidades. En `anclas` se da la posición de la barra, comenzando en 1, y cuatro grupos posteriores para ver el contexto. Un cero dentro de la lista corta la interpretación.
