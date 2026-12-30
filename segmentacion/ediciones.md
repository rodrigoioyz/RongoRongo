# B626 · I6 cambia de lectura editorial sin cambiar los predictores

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

Se preservan [las 96 posiciones comunes](ediciones.json) con ambos rótulos, relación con el impreso, elegibilidad y puntuación. Para el grupo derecho solo, 80 casos legibles acaban en 076 con base, uno lo lleva dentro, uno no deja base, tres no lo contienen y once son dudosos. Al exigir los dos lados y el resto de los filtros quedan 69 finales, uno interior y tres sin 076. La diferencia entre estos recuentos y [B39](../baston/desfase076.md) ya se explica en parte por [B70](../baston/conciliarBarras.md). I7, barra impresa 11, no tiene acuerdo. I13, barra 4, tiene 161(.076) en el CSV. I6#98 tiene 607.000! y no permite decidir la ausencia.

## Los cuatro controles de I6

B39 ya había localizado las variantes. Lo nuevo es comprobar en qué medida esas decisiones están disponibles para la predicción. Los ordinales de campo empiezan en uno y corresponden al grupo que sigue a la barra. El guion separa grupos. La tabla muestra las bases numéricas.

| Campo CSV | Barra impresa | D1 | D2 y grupo inicial | Vecinos visibles | Seleccionado en B621 |
|---|---:|---|---|---|---|
| 30 | 2 | 430 – 006.022.076 | G28 430.076.006.022.076 | 726 / 430 | No |
| 41 | 3 | 606 | G38 606.076 | 032 / 606 | Sí |
| 51 | 4 | 755.076.075 | G48 755.076.075 | 593 / 755 | No |
| 75 | 7 | 129 – 129.076 | G72 129.129.076 | 010 / 129 | No |

Ocultar 076 deja **exactamente la misma pareja de números en las cuatro posiciones**. Suprimir además las separaciones internas deja el mismo orden local de componentes en las ventanas cotejadas. En 30 y 75 las agrupaciones siguen discrepando. En 41 ni siquiera queda esa diferencia. El modelo acierta la barra de 41 sin poder elegir entre 606 y 606.076. En 51 el 076 es interior en ambas matrices. Los cuatro anclajes se verifican por los flancos y B70. El cero que los separa en una matriz no se interpreta en general como una marca.

## ¿Hay una barra externa utilizable?

D1 y D2 no conservan ningún código 999, ni siquiera en I. Los ficheros de [Gv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/Gv_stanzas.txt) y [T](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/T_stanzas.txt) tienen 44 y 32 filas cuyo primer campo contiene 76 o 076. No ofrecen una población de contraste.

[Melka, nota 37](https://doi.org/10.1080/01611190802548998), señala una barra impresa en [Barthel, p. 80, T4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90) entre V76 y 55. En la correspondencia local con D2, Tb8 G8–G9, el vecino izquierdo es 076 solo. Al ocultarlo desaparece por completo. La marca impresa no puede evaluarse con la regla estricta y requiere además un control físico. La otra posibilidad discutida por Melka en RR11a7 queda sin adjudicar. No hay una validación externa de barras en estos datos.

[Programa](ediciones.cjs) · [Extracción de las matrices](matrices.cjs) · [Diseño de la tarea externa de forma](planExterno.md)
