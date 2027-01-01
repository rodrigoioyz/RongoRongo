# B918 · Qué rasgos predicen la clasificación de otra pieza

[Programa](perfilMoko.cjs) · [Rasgos visuales](rasgosFueraMoko.tsv) · [Mediciones](perfilMoko.tsv) · [Resultados automáticos](tasasPerfilMoko.tsv) · [Predicciones](predPerfilMoko.tsv)

Se reserva una tablilla por turno. En las restantes, para cada valor de un rasgo, se compara su frecuencia relativa en 214 con su frecuencia en 760. Se predice la categoría en la que sea más habitual. Si las frecuencias empatan o el atributo es ilegible se omite la predicción. El punto de partida son las 47 posiciones D2 de [B916](vecinosMoko.md). Se mantienen las abstenciones de la alineación. El protocolo mide generalización entre piezas de esta colección. El rasgo ganador se eligió después de ver el conjunto, por lo que los resultados no estiman el error sobre hallazgos futuros.

| Rasgo | Aciertos 214 | Aciertos 760 | Total correcto entre decisiones | Sin decisión |
|---|---:|---:|---:|---:|
| Piernas, ficha principal | 9/9 | 29/29 | 38/38 | 9 |
| Piernas, segundo lector | 9/9 | 28/28 | 37/37 | 10 |
| Cabeza | 7/9 | 24/25 | 31/34 | 13 |
| Extremos de las manos | 5/9 | 16/31 | 21/40 | 7 |
| Punta bajo la pelvis | 9/9 | 3/29 | 12/38 | 9 |
| Postura de los brazos | 7/7 | 0/8 | 7/15 | 32 |

Muchos brazos están en alto en ambos grupos. En varios turnos de la validación las proporciones de brazos altos entre los casos legibles empatan, lo que produce numerosas abstenciones. Agrupando H, P y Q en el mismo bloque de exclusión, las piernas mantienen el resultado y la cabeza acierta 29 de 32 decisiones. El segundo lector visual usó las mismas láminas y una definición común. No es una réplica con materiales distintos.

## Control sobre los píxeles

Se recortó la tinta con el procedimiento de B895. Se consideraron 51 dibujos sin añadidos cuyo código completo es 760 o 6.200.6. Para los 31 que además tenían identificación D2 estable, se eligió un umbral por entrenamiento, maximizando la media de las dos tasas de acierto por clase. Se consideraron las dos direcciones y los puntos medios entre valores consecutivos, con desempate por la solución central inferior del recorrido. Se repitió con las familias H/P/Q juntas.

El ancho medio de la quinta parte inferior dividido por el ancho total obtiene 22 de 31, solo 3 de los 7 casos de 214. Cambiar el intervalo al 12 % o al 25 % modifica el resultado. El cociente alto/ancho logra 24 de 31, incluidos 5 de los 7 de 214. Esa cifra de 24 también se alcanza asignando 760 a todos, pero la media de aciertos por clase de la medida es 75,3 %, frente a 50 % de la regla constante. El resultado automático queda por debajo de la evaluación directa de la dirección de las extremidades. El ancho de una franja depende de la postura y de la altura donde terminan los pies.

La lectura de las piernas puede anticipar qué número habría asignado D2 a una figura comparable. [Pv6-008](prediccionPv6.md) ya muestra que otros códigos comparten esa postura. La inferencia solo es útil cuando las alternativas están delimitadas.
