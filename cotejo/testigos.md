# B408 · Cuántas veces se observa realmente cada cambio

29 de diciembre de 2026 · [Plan](plan.md) · [Código](testigos.js) · [42 pares revisados](testigos.json)

En el §7 de rochal **ninguno de los tres candidatos recurrentes conserva dos comparaciones que no compartan un ejemplar**. Es una diferencia entre contar pares de copias y contar sustituciones que se repiten sin reutilizar la misma talla. Dos copias que coinciden frente a una tercera siguen aportando información.

## Del archivo a los pasajes

Se tomaron las 248 filas de [parallel_runs_fuzzy.csv](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/parallel_runs_fuzzy.csv), sin realinear textos. Se contrastaron los 48 cambios del primer componente contra las 42 filas de [allograph_pairs.csv](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/allograph_pairs.csv). Solo cinco pares tienen más de un cambio. Para ellos se registran ambos extremos, la fila del CSV contando el encabezado y la distancia desde el inicio de la coincidencia. Se cuenta el máximo de comparaciones sin compartir extremo. Se comprueba además la identidad literal de toda la parte solapada en la copia repetida.

| Pareja | Filas del CSV | Posición reutilizada | Comparaciones sin repetir posición | Candidata en §7 |
|---|---|---|---:|---|
| 008 / 551 | 9 y 69 | Pr05@46, grupo 008.061 | 1 | Sí |
| 316 / 356 | 21 y 35 | Pv04@37, signo 356 | 1 | Sí |
| 400 / 430 | 76 y 77 | Ca11@7, signo 400 | 1 | Sí |
| 003 / 040 | 52 a 54 | Ca08@10, grupo 003.040 | 1 | No |
| 400 / 600 | 31 y 79 | Ninguna en esos dos tramos | 2 | No |

Las posiciones @ empiezan en cero. Para los lugares compartidos, ambas ventanas empiezan en el mismo renglón de la copia repetida. El cálculo suma posición inicial y desplazamiento. No convierte automáticamente direcciones que atraviesen un salto de línea. Esta comprobación amplía [B406](../baston/crucesCopias.md), donde ya se identificó el primer caso.

## Por qué las aves son distintas

El [programa de rochal](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/scripts/allographs.py) agrupa por las dos caras y por el cociente entero de la posición inicial de la primera ventana dividido por 20. Hr02@49 y Hr04@43 caen en el mismo bloque numérico porque en la clave no entra el número de línea. Los lugares son diferentes. En ambos H muestra 600 frente a 400 en Q. La primera comparación está entre 200 y 700. La segunda sigue a 040. Las letras y dudas no desaparecen del original.

El contraste con la versión de [rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) permite localizar Hr2 #54 frente a Qr2 #24 y Hr4 #48 frente a Qr4 #26, contando desde uno. En Qr2 figura **400?**. Se registran los candidatos a dos grupos o menos y se coteja el entorno. Al exigir que el propio signo no esté marcado como dudoso en ninguna de las dos fuentes, queda un solo par de lugares para las aves. Tanto [R042](../iteraciones/hitos.md#r042) como [R144](../iteraciones/hitos.md#r144) aconsejan separar el tema «ave» de un sonido o una especie determinados.

**Límite.** Este filtro es más exigente respecto de las posiciones. No garantiza independencia entre pasajes de la misma familia ni invalida una variante gráfica. En particular, no justifica fusionar 008 con 551 ni 400 con 600 en todo el inventario. Tampoco crea un segundo 013 en Q.

**Verificación.** `node cotejo/testigos.js DATOS --verificar`. Véanse las fuentes fijadas en el [índice](README.md).
