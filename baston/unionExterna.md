# La unión de 021 en otras piezas depende del contexto y de la edición

**B117 · 27 de diciembre de 2026** · [Criterio](planUnion.md) · [Programa](unionExterna.js) · [Correspondencias](unionExterna.json)

Se apartó íntegramente el Bastón. En el resto de D1 no hay ocasión que cumpla el criterio de 021 simple seguido por 530, 460 o 090 simple, con un componente legible a cada lado. Para 022 con los mismos vecinos tampoco hay ocasión. **La predicción concreta de B116 queda sin probar fuera de I.** No se amplió después el grupo de prueba.

Sí hay 25 ventanas de control con 021 y otros vecinos simples. Proceden de A, B, G, H, P y Q. En 21 la misma secuencia de cuatro componentes se conserva una sola vez en ambas matrices dentro de la pieza. Se buscó por secuencia, pues una misma línea puede estar renumerada.

| Estado del 021 en D2 | Ventanas | Ejemplo según D1 |
|---|---:|---|
| Aislado | 16 | Véanse las coordenadas del JSON. |
| Unido por la izquierda | 4 | Pr7 #38, Hr2 #17, Aa8 #26 y Gv5 #4 |
| Unido por la derecha | 1 | Aa6 #58, 044 – 021 – 004 – 323 donde D2 presenta 021.004 |
| Sin correspondencia exacta | 4 | Dos ventanas solapadas de Hr8, una de Aa7 y otra de Br10 |

El caso de Aa6 muestra que en otra pieza puede cambiar la división a la derecha, con otro vecino. En Gv5 el contexto numérico es 074 – 021 – 048 – 200 y el 021 de D2 termina un grupo 001.074.021. Así se evita tomar la proximidad de 021 y 048 por una unidad invariable. La dirección del enlace gráfico no está determinada por el solo código 021.

La categoría «aislado» se refiere al 021. Los elementos exteriores se usaron como componentes, sin exigir que formen grupos independientes. La matriz numérica carece de las letras de altura. No se puede extrapolar el recuento a 021h sin consultar la fuente gráfica. Ejecutar `node baston/unionExterna.js --verificar`.