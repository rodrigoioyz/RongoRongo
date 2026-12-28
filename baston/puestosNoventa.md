# Dos excepciones distintas al supuesto de que 090 nunca ocupa Y

**B162 · 27 de diciembre de 2026** · [Plan](planNoventa.md) · [Programa](puestosNoventa.js) · [Inventario y coordenadas](puestosNoventa.json)

En esta serie **X** es lo que antecede a la terminación .076 de un grupo inicial, **Y** es el segundo grupo de un trío y **Z** el tercero. La notación mantiene las letras de I.csv. Para la selección amplia se enumeran los tríos entre inicios según B99. Para comparar X solo se quita la terminación 076 al final. Los grupos que contienen otras cifras se separan del tipo simple.

| Selección | N | 090.076 inicial | 090 en Y | 090 en Z | 090f en Y | 090f en Z |
|---|---:|---:|---:|---:|---:|---:|
| Tríos entre inicios, sin depurar | 338 | 34 | 1 | 20 | 1 | 1 |
| Estrictos | 218 | 30 | 0 | 12 | 1 | 1 |
| Con marco único en las dos matrices | 168 | 23 | 0 | 7 | 1 | 0 |

* **I8#113** da `024.076 – 090f – 050 | 045.076`. El grupo con letra f está en medio. D1 Ia08#113 y D2 Ia4#111 preservan las cifras, el [0] en el lugar de una barra común y el inicio siguiente. Al perder las letras, ambas matrices escriben 090. Es un caso firme de la familia numérica. Falta decidir si el detalle gráfico distingue usos.
* **I9#83** da `755.076.075 – 090 – 090 | 720V.076`. Aquí sí aparece 090 sin letra en segunda posición, pero se repite al final y el grupo inicial termina en 075. No hay base para obligar a que la primera copia sea Y si la duplicación entera ocupa un puesto.
* Los otros segundos grupos con ese número son I7#55, I5#89 e I11#122. Los dos primeros tienen dos campos y el último queda al final de línea. El de I5 es 090f.109. Ninguno resuelve el trío.

Al ampliar a todas las longitudes hay 61 comienzos 090.076. De 31 entradas con 090 literal después del comienzo, 26 terminan con él. Cuatro de esas 26 tienen barra común posterior, en I9#83, I7#120, I6#111 e I14#95. La falta de barra de los 12 finales estrictos no se generaliza a todo el material.

## Búsqueda sin cortes de I.csv

Se recorrieron ambas matrices desde cero. Se piden dos grupos positivos de dos o más componentes terminados en 076, con exactamente dos grupos positivos y sin 076 entre ellos. Se guarda aparte un posible cero antes del nuevo inicio, sin considerarlo automáticamente una barra.

| Matriz | Tríos en I sin cero | 090.076 en X | 090 en Y | 090 en Z | Tríos en otras piezas | Con 090 simple en algún puesto fuera de I |
|---|---:|---:|---:|---:|---:|---:|
| D1 | 178 | 22 | 0 | 12 | 6 | 0 |
| D2 | 156 | 19 | 0 | 9 | 11 | 0 |

Si se admite el cero solo como candidato, en ambas ediciones se recupera en Y únicamente el citado I8. Las selecciones no son intercambiables. Las matrices suprimen letras, alteran agrupaciones y comparten el objeto original. Seis u once oportunidades externas sin el signo no validan una regla de posición. Conviene examinar por separado las construcciones incompletas sin exigir un nuevo inicio.

`node baston/puestosNoventa.js I.csv --verificar`
