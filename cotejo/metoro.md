# B415 · ¿Se mantiene la señal al equilibrar el ajuste de Metoro?

29 de diciembre de 2026 · Control exploratorio del [§17](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/README.md#L607) · [Programa](metoro.js) · [Controles y piezas reservadas](metoro.json)

El [programa externo](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/scripts/metoro.py) ajusta el modelo de las líneas reales durante 20 iteraciones y las líneas permutadas durante 10. Probamos presupuestos iguales en nuestras transcripciones. **La señal global se mantiene. La expresión que el modelo prefiere para 200 cambia al retirar una tablilla.**

## Diseño y resultado

Se usó el modelo 1 de IBM con una opción nula, sin correspondencias de posición. Cada línea proporciona los primeros números de los grupos salvo 0 y 999 y la secuencia de expresiones completas de la [capa principal](../baston/notasRecitado.md), con sus partículas. Hay 83 líneas, 4.221 expresiones y 3.585 o 3.575 cabezas. Esta prueba de sensibilidad cambia la preparación del texto respecto del §17. Las cifras no son una réplica literal.

Para cada signo con al menos ocho casos se toma el peso máximo de una expresión y se promedia ponderando por la frecuencia del signo. Comparamos con 39 permutaciones de líneas de voz dentro de cada tablilla. Los dos ajustes usan exactamente las mismas permutaciones. El programa comprueba que la distribución de cada signo evaluado sume uno. La medida es de concentración dentro de la muestra, no de exactitud de traducción.

| Matriz | Iteraciones | Observado | Media permutada | Máximo permutado |
|---|---:|---:|---:|---:|
| D1 | 10 | 0,2072 | 0,1514 | 0,1644 |
| D1 | 20 | 0,2425 | 0,1808 | 0,1954 |
| D2 | 10 | 0,2032 | 0,1514 | 0,1680 |
| D2 | 20 | 0,2374 | 0,1798 | 0,1994 |

El control también sube al ajustar más. Con 20 iteraciones la separación es 0,0617 en D1 y 0,0577 en D2. Las ediciones comparten material. No son dos experimentos independientes.

## De una asociación general a una predicción particular

En ambas matrices, 200 encabeza 49 grupos y la expresión más concentrada es *koia* (código de voz 24, pesos 0,341 y 0,367). Para los 19 casos de 027 es *ki te henua* (5.3.6). Los cuatro casos de 013 y los cero de 110 como cabezas en estas líneas no permiten aplicar el corte. Los códigos orales pueden identificarse en [Br1, MS p. 94, edición de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=183), expresiones W13 y W6. El vocabulario oral tiene una numeración independiente de la gráfica.

Se reajustó desde cero reservando cada tablilla por turno. Una predicción cuenta si la expresión completa aparece en la línea reservada. Se informa también la frecuencia en líneas que carecen del signo.

| Pieza fuera | Expresión aprendida para 200, D1 y D2 | Líneas con 200 que la contienen | Líneas sin 200 que la contienen |
|---|---|---:|---:|
| A | 24 en ambas | 1/5 | 2/11 |
| B | 3.28 en D1, 16.109 en D2 | 0/13 y 1/13 | 0/9 y 1/9 |
| C | 24 en ambas | 0/3 | 1/25 |
| E | 16.1 en ambas | 0/7 | 2/10 |

Al dejar fuera B o E la asociación principal cambia. En A apenas discrimina las líneas y en C falla en las tres oportunidades. Las líneas no tienen la misma longitud y el ajuste ignora el orden interno. Ni la selección local de *koia* ni la de *henua* en la tabla externa acredita una lectura de 200. La [prueba anterior de *tagata*](../baston/vozFinales.md) usaba una hipótesis y una medida diferentes.

Verificación con `node cotejo/metoro.js --verificar`.
