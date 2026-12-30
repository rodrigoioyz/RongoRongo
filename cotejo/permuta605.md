# B616 · La posición después de 007 y la hipótesis de desplazamiento

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planCabeza.md)

[Programa](permuta605.js) · [Resultados](permuta605.json) · Ejecutar `node cotejo/permuta605.js --verificar`

**No es una permuta simple.** Para explicarla habría que justificar también los otros grupos que aparecen en Tahua y faltan en P. Hay una segunda explicación viable. Se conserva la posición inmediatamente posterior a 007 con 600 en A y 605 en P. El tramo o los tramos anteriores con 605 y 003 se omiten en la versión corta. Los textos no nos dicen cuál es más antiguo.

| Entre 099 y el primer 752 | Antes de 007 | Ancla | Justo después | Resto del interior |
|---|---|---|---|---|
| Ab3 | 605.003, 605.003 | 007 | 600 | 630 en la matriz, 445 en el impreso |
| Ab5 | 605.003 | 007 | 600 | 445 |
| Pr3 | Sin grupo | 007 | 605 | Sin grupo |

[Ver los dibujos](orden605.md). Hr3 y Hr4 apoyan la tercera disposición si se une el salto de línea. Qr3 no tiene cierre verificable en 752. Por ello solo se comparan los intervalos completos sin saltos.

### Una comparación que explicita las decisiones

Se conserva el único 007 de cada intervalo. Para obtener los dos elementos internos de P se elige por turno cada uno de los demás elementos de Tahua. Se cuenta una operación por omitir una unidad, una por cambiar la etiqueta elegida si difiere de 605 y una por invertir su posición respecto de 007 si queda a la izquierda. No se supone que cada operación sea históricamente igual de probable. Es una forma de comprobar si una hipótesis exige estrictamente menos cambios en distintas segmentaciones.

| Unidad | Alineando el 600 de la derecha con 605 | Trasladando un 605 de la izquierda |
|---|---:|---:|
| Ab3, grupos digitales | 4 | 5 |
| Ab5, grupos digitales | 3 | 4 |
| Ab3, componentes separados | 6 | 6 |
| Ab5, componentes separados | 4 | 4 |
| Ab3, agrupación impresa | 5 | 5 |
| Ab3, suprimiendo todo 003 | 4 | 4 |
| Ab5, suprimiendo todo 003 | 3 | 3 |

Con grupos enteros, trasladar 605.003 exige además deshacer la unión con 003. Al contar los componentes por separado desaparece esa diferencia. En el impreso de Ab3 también desaparece porque hay un 605s separado. Los datos incluyen todas las posiciones candidatas. Con un coste uniforme, escoger el último 445 o 630 de A en vez del 600 también puede empatar. La ventaja contextual de 600 procede de su vecindad con 007 y de [otros entornos donde alterna con 605](sitio605.md). El mero número de operaciones no identifica el origen.

**Hipótesis de trabajo.** La versión de Tahua es más extensa entre los mismos límites. La de P conserva una figura inmediatamente después de 007. Esta estructura puede producir la inversión aparente de las etiquetas sin mover el mismo signo al otro lado. Los datos actuales no demuestran cómo ocurrió la variación ni una inversión sintáctica. Una tercera versión que conserve simultáneamente un 605 con 003 antes de 007 y otro 605 después permitiría distinguir mejor las posiciones. No se debe reconstruir en una laguna para después contarlo como evidencia.
