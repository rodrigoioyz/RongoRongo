# B720 · Mamari y el orden de las noches en tres listas de Rapa Nui

**Una secuencia fija de 30 nombres de la que solo se omiten noches no puede producir las tres listas RPN1–3 tal como están publicadas.** La posición de Hiro explica la incompatibilidad. El resultado limita lo que estas listas pueden validar en Ca6–8. La duración de la lunación y el número de noches talladas quedan fuera del cálculo.

## Prueba independiente de los cortes

[B412](../../cotejo/kokore.md) permutó las longitudes de siete tramos. [R252–253](../../mamari/posicionesNoches.md) y [R254–255](../../mamari/desdeMotohi.md) estudiaron intervalos locales y el papel del ave. Aquí se plantea una pregunta distinta. ¿Cuántas posiciones requiere, como mínimo, una lista circular común si cada testimonio puede comenzar en cualquier lugar y saltarse nombres, conservando el orden?

Se usan exclusivamente las columnas RPN1–4 del [conjunto original S1](https://doi.org/10.1371/journal.pone.0353287.s002) de [Valério, Tamburini y Corazza, 2026](https://doi.org/10.1371/journal.pone.0353287), en la [copia del repositorio](../../mamari/journal.pone.0353287.s002.csv). Se conservan sus etiquetas normalizadas literalmente. El cálculo admite repeticiones, sin cambiar el sentido de lectura ni intercambiar nombres. Prescinde de los dibujos, los estribillos, los límites de Kokore y cualquier lectura de signos. Los testimonios pueden estar emparentados.

| Listas de S1 | Posiciones mínimas | ¿Caben en 30? |
|---|---:|---|
| RPN1 y RPN2 | 30 | Sí |
| RPN1 y RPN3 | 30 | Sí |
| RPN2 y RPN3 | 31 | No |
| RPN1, RPN2 y RPN3 | 31 | No |

En cada par se fija el comienzo de una lista y se prueban todos los giros de la otra. Basta cortar el círculo antes del primer nombre de la primera lista. El programa calcula por programación dinámica la supersecuencia común más corta para cada giro. RPN2 y RPN3 imponen un mínimo de 31 al conjunto. Insertar una segunda copia de `firo` después de la fila 4 de RPN2 alcanza ese mínimo para las tres. La duplicación es un recurso matemático.

## Dónde chocan los testimonios

El contraste aparece entre Tireo y el primer Kokore. Los números de fila empiezan en 1 sin contar el encabezado y permiten seguir el paso de fin a inicio de columna.

| Columna | Filas intermedias | Orden simplificado |
|---|---|---|
| RPN1 | 29, 1 | Ata, Ari |
| RPN2 | 2, 3, 4 | **Hiro**, Ata, Ari |
| RPN3 | 29, 1, 2 | Ata, Ari, **Hiro** |

Esta divergencia ya se aprecia en [Valério, 2024, tabla 10.1 y figura 10.4](https://academic.oup.com/book/58672/chapter/485388496). La aportación aquí es calcular su efecto mínimo y contrastar todas las eliminaciones posibles. De las **88 celdas** de RPN1–3, solo retirar la fila 2 de RPN2 o la fila 2 de RPN3 permite alojar las tres en 30. Ambas contienen `firo`. Retirar únicamente la entrada dudosa de Ari en RPN3 tampoco basta. Estas pruebas de sensibilidad no justifican enmendar los testimonios.

El [TSV](minimos.tsv) incluye además los tres pares con RPN4. Cada mínimo de 55 mide posiciones bajo el criterio de igualdad literal de las etiquetas. En RPN4 incluso cambia la colocación del numeral en las etiquetas de Kokore. Los autores de S1 discuten su divergencia. La prueba de eliminación individual se limita a RPN1–3, las tres series comparadas con la tablilla en la citada figura.

## Consecuencia para la investigación

Queda descartado el modelo de 30 nombres fijos con meras omisiones para esas tres columnas. Un modelo que permita desplazar Hiro, sustituir nombres o variar el orden necesita una justificación adicional. Escoger una lista porque ubica Hiro al final de I y usar ese ajuste para validar `030` sería circular.

Sigue abierto el criterio de la [agenda](../../auditoria/agenda.md) para decidir de forma independiente qué elementos cuentan noches y cuáles forman parte del estribillo. Este control tampoco fija el momento astronómico de una fase ni asigna una palabra a `306.003a – 028.095`.

## Reproducción

Desde la raíz del repositorio, con Node.js y sin paquetes externos, ejecutar `node brechas/calendario/noches.cjs --verificar`. Compara los resultados con el TSV e imprime la secuencia mínima. Sin la opción de verificación regenera la tabla. Para una copia separada de S1 se puede añadir `--datos=ruta/al/archivo.csv`.
