# Cuando la misma base cambia de lado

**B36 · 27 de diciembre de 2026** · [B31](funcion076.md) · [Código](funcion076B.js) · [Casos y controles](funcion076B.json)

**En el Bastón, la posición ayuda a predecir la presencia de 076 incluso conociendo la base.** En las trece bases que se encuentran a ambos lados de barras, el compuesto es más frecuente después de la barra en los trece casos. Una regla que asignara a cada base una forma fija, con o sin 076, falla. Sigue abierta la posibilidad de que el grabador eligiera expresiones distintas según su posición.

## El mismo 090 en la misma línea

En [I14](https://kohaumotu.org/rongorongo_org/i/i014.html) la tercera barra separa **090 / 090.076**. Unos grupos antes se encuentra **090 – 090.076** sin barra. Ambos ejemplos se conservan en D1 y D2. La concordancia pública representa la barra como 999. En M, el primer par sin barra empieza en el grupo 73 de Ia14 e Ia12 respectivamente. La barra se sitúa en el grupo 98 y el 97. Por tanto, el paso de simple a compuesto se puede producir con y sin barra. La repetición de este par se observó durante el análisis y se documenta como hallazgo exploratorio.

## Control de identidad en el impreso

Se usan los 84 pares sin duda de [B31](barras076.json) a partir de [Barthel, pp. 70–74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf). Se retira exclusivamente el último `.76` y se excluyen las bases que todavía contengan 076 en cualquier forma. Se conservan marcas de variante, letras y conexiones. Para comparar una base se exige encontrarla antes y después de barra, aunque sean barras distintas. Cada posición se cuenta una sola vez. Las fracciones indican cuántos de esos grupos llevan la terminación.

| Selección | Bases compartidas | Después | Antes |
|---|---:|---:|---:|
| Literal | 13 | 31/33 | 0/23 |
| Sin I3 ni I5 | 9 | 23/25 | 0/16 |
| Sin 090 | 12 | 17/18 | 0/19 |
| Sin pares con V o D | 10 | 25/25 | 0/15 |
| Solo números y orden interno | 15 | 34/36 | 0/30 |

Las trece bases literales son 002, 007, 023, 027, 048, 050, V071, 073.064, 090, 430, 440, 499 y 700. Los dos grupos posteriores sin terminación son **430** en I6, barra 2, y **090** en I7, barra 11. Para 048 se observan dos compuestos después y un simple antes. Para 430 son dos compuestos de tres después y un simple antes. Comparten esta tendencia con otras once bases. Por sí sola aporta poca información para explicar [Gv3 y T2](lados070.md).

Al exigir además la **misma línea**, solo 090 permite comparar ambos lados. En I6, I7, I9 e I14 suma 6/7 después frente a 0/4 antes. En las tres primeras líneas se trata de barras distintas. En I14 es la misma. No hay trece réplicas independientes dentro de una línea.

## ¿Y si una base casi siempre lleva 076 dentro de esa línea?

Se localiza cada par del impreso en [M](../experimentos/Viento_lluvia.js) exigiendo un único triplete de la misma línea con ambos vecinos numéricos en orden y un grupo `[0]` en medio. Ese cero solo no identifica una barra. Se recuperan 78/84 pares en D1 y 64/84 en D2. Para ser control interior se exige que tanto el grupo como sus dos vecinos inmediatos sean legibles y carezcan de 000 y 999. Se dejan fuera los extremos de línea. Se comprueba por código que ningún control sea un borde localizado. No se asegura la identificación de barras que la edición hubiera omitido.

Cada comparación usa únicamente combinaciones de **línea y base numérica** presentes en los dos entornos comparados. Se cuentan por separado los estratos cuya fracción de compuestos en el borde supera, iguala o queda por debajo de la fracción interior. Las filas pueden compartir controles.

| Borde | Edición | Con .076 en el borde | Con .076 en el interior | Mayor / igual / menor |
|---|---|---:|---:|---:|
| Después | D1 | 42/45 | 62/106 | 22 / 14 / 3 |
| Después | D2 | 36/38 | 48/84 | 19 / 14 / 1 |
| Antes | D1 | 1/30 | 27/71 | 1 / 16 / 13 |
| Antes | D2 | 1/25 | 21/62 | 1 / 13 / 11 |

Sin 090, la comparación después de barra frente al interior da 14 / 12 / 2 en D1 y 13 / 11 / 0 en D2. Las ediciones recogen la misma madera. En particular, D2 une en un grupo `129.129.076` lo que D1 divide en `129 – 129.076` en I6. Por eso conviene consultar también los casos perdidos.

## Interpretación

[Davletshin (2012, pp. 98–99 y 102)](https://doi.org/10.4000/jso.6658) ya relacionó las barras con 076 y propuso que un signo unido al anterior podría iniciar lo siguiente. Aquí se controla el efecto de la base. **El compuesto X.076 señala con frecuencia el comienzo de un tramo gráfico**. Puede contener el final de una expresión y el principio de la siguiente. Los datos tampoco excluyen una fórmula con dos funciones distintas para X y para 076. La distribución no permite transcribir 076 como *ko*, *ure* ni como un verbo. Véanse [R033](../iteraciones/hitos.md#r033) y [B31](funcion076.md) sobre la ausencia de un contraste con ambos vecinos idénticos.

Para reproducir el cálculo, ejecutar `node baston/funcion076B.js --verificar` desde la raíz. En el JSON, D indica después, I antes y C interior. Cada asterisco marca una terminación. Los índices empiezan en 1. En el impreso, `I7#11` indica la undécima barra de I7. En las matrices, las anclas dan línea y posición de la barra. Las duplicaciones indican la primera posición del par.
