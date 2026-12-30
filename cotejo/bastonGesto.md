# B529 · En dos renglones del Bastón se alternan las manos, en orden inverso

29 de diciembre de 2026 · [Programa](bastonGesto.js) · [Todos los sitios](bastonGesto.json) · [Plan](planGesto.md)

**La misma construcción 073 – mano – 076 admite las dos manos en dos líneas del mismo objeto.** En una se encuentra primero 006, en la otra primero 064. El primer caso lo señala la [nota 54 de Melka y Schoch](https://doi.org/10.1080/01611194.2024.2340478). La segunda comparación se obtiene exigiendo la misma condición en todo el corpus, sin fijar qué signo hay a izquierda ni a derecha.

## Método

Comparar dentro de cada línea todos los componentes 006 con todos los 064, ignorando límites de grupo pero conservando incógnitas como barreras. Pedir una posición legible idéntica a cada lado y que las ventanas no se superpongan. En D1 hay once pares con alguna coincidencia lateral y en D2 quince. Solo dos tienen ambos lados y en las dos ediciones son los mismos. Ninguno alcanza dos vecinos por cada lado.

| Línea del índice de Barthel | Grupos D1 | Grupos D2 | Secuencias en orden |
|---|---|---|---|
| I10 | Ia10 G64 y G103 | Ia2 G65 y G104 | 073.**006**.076.075 – 720 y luego 073.**064**.076 – 075 – 720 |
| I2 | Ia02 G4 y G24 | Ia10 G4 y G23 | 073.**064**.076 – 381 y luego 073.**006**.076 – 430 |

La segmentación de los puntos se refiere a D1. La extensión de I10 alcanza tres componentes a la derecha, aun cuando 075 se agrupa de distinta forma. A la izquierda solo se conserva 073. El [índice impreso, p. 108](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=118) distingue 73.6.76.75 en I10, 73.6.76 en I2 e I14 y 73.64.76 en I2 e I10. La inversión de orden evita confundir **Ia10 de D2 con I10 de Barthel**.

## Qué aporta a 384 y 386

En I2 aparece además la sucesión de cuerpos sentados 384, 386, 384, 384. Las otras líneas con ambas figuras son I4 e I14. Las posiciones de esas personas no equivalen a las dos construcciones de 073. La alternancia del componente es un control distinto de la alternancia de la figura entera.

Se descarta una prohibición de mezclar 006 y 064 en una misma línea o una regla que obligue a pasar siempre de una forma a la otra en un orden fijo. La repetición en I10 apoya que puedan cubrir un mismo papel. A falta de voz para el Bastón, todavía es posible que cambie un matiz o una palabra dentro de una fórmula estable. No se ha identificado el número de talladores.

Reproducir con `node cotejo/bastonGesto.js --verificar`.
