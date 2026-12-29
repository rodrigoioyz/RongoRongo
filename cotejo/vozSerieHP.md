# B476 · El contraste oral depende mucho de la base 002

29 de diciembre de 2026 · [Código](vozSerieHP.js) · [Cada pareja](vozSerieHP.json) · [Antecedente B465](diezCierre.md)

**En los pares con la misma grafía, cuatro de los cinco aciertos con *huki* o *hokohuki* corresponden a 002 combinado con 010.** Al quitar todas las parejas de 002 queda un acierto con 010 y uno con la base sola. Es arriesgado trasladar esta asociación a 011.

## Diseño

En las 83 líneas con versión oral se contrasta cada binomio X.010 o 010.X con la X simple de la misma línea más próxima en número de grupo. Se exige que la ventana del control no toque la de ningún binomio candidato. Empates a favor del primer grupo en el orden del recitado. Se emplean la [capa principal](../baston/notasRecitado.md) y el centro proporcional de [B465](diezCierre.md), con margen de un segmento oral por lado. Aquí se cambia la pregunta, pues cada control conserva la identidad numérica de la base. Los vecinos pueden diferir. Para D1 se exige además la misma etiqueta literal en un segundo cálculo, después de orientar cada línea como el recitado y de igualar ceros iniciales.

| Muestra | Pares | *huki* o *hokohuki* con / sin 010 | *tu*, *tuu* o *tutu* con / sin 010 |
|---|---:|---:|---:|
| D1 numérica | 20 | 9 / 3 | 0 / 3 |
| D2 numérica | 20 | 10 / 4 | 0 / 2 |
| D1 con mismas letras y 010 sin letra | 10 | 5 / 1 | 0 / 1 |
| Solo primera pareja estricta por línea | 9 | 4 / 1 | 0 / 1 |
| Estrictas sin base 002 | 5 | 1 / 1 | 0 / 0 |

Los cinco aciertos estrictos proceden de Bv7 dos veces, Ab8, Cb8 y Cb10. En Cb10 el orden es 010.002. El único acierto del control simple es 022 en Bv2. Bv7 reutiliza un control y la muestra es pequeña. La exclusión de 002 es diagnóstica, posterior al recuento. El JSON incluye el centro sin margen. En los diez pares estrictos da 4 / 1 para la familia de *huki*.

## Qué significa la columna de *tu*

[Valério, pp. 203–205, nota 16](https://doi.org/10.1093/oso/9780198908746.003.0011) propuso *tu(ꞌ)u* para 010. Se agrupan solo las formas orales escritas *tuu*, *tu* y *tutu*, etiquetas 1, 53 y 156. Se cotejaron con [Barthel, transcripción de Jaussen](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) en Aa2 W41, Ev3 W25 y Br5 W24. Las etiquetas 110 y 176 son palabras de la matriz oral, independientes de los números de glifo. Se conservan las grafías del recitado sin atribuirles de antemano el mismo sentido.

El cero en los binomios solo describe las líneas y bases emparejables. No hay en este control ninguna pareja de base 011 y **no hay recitado de H ni de P**. La comparación no decide si Metoro nombraba el dibujo, leía un término o usaba otra expresión cercana. Una coincidencia en una ventana no identifica la palabra de cada componente.

Reproducción desde la raíz con `node cotejo/vozSerieHP.js DATOS --verificar`. Véanse los [datos necesarios](serieHP.md#reproducción).