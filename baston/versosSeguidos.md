# ¿Se repite primero el resultado y después un participante?

**B134 · 27 de diciembre de 2026** · [Regla y textos de los versos 38–41](planTresNombres.md) · [Código](versosSeguidos.js) · [Todas las ventanas](versosSeguidos.json)

En el texto rapanui de Thomson, [38–40](https://www.kohaumotu.org/rongorongo_org/rosetta/mata3348.html), las formas finales de los dos primeros versos son iguales, aun cuando su traducción inglesa cambia. Un primer participante vuelve entre los dos últimos. Se ensayaron todas las asignaciones de las tres posiciones sobre el Bastón. Se exige tanto lo que se repite como lo que cambia. La hipótesis implica tres expresiones de contenido y deja la relación verbal por explicar.

| Corte y representación | Ventanas de tres entradas | Con cuarta | Primer retorno posible | Segundo retorno posible | Ambos en puestos distintos | Patrón íntegro |
|---|---:|---:|---:|---:|---:|---:|
| Habitual, con letras | 61 | 31 | 0 | 2 | 0 | 0 |
| Habitual, sin letras | 61 | 31 | 1 | 3 | 1 | 0 |
| Desplazado, con letras | 30 | 11 | 0 | 0 | 0 | 0 |
| Desplazado, sin letras | 30 | 11 | 0 | 0 | 0 | 0 |

Cada ventana cuenta una sola vez por columna. Las filas están anidadas y las ventanas se solapan. En el corte desplazado el último X procede del inicio posterior certificado, aunque no siga otro trío completo. En el alternativo con dos participantes iguales entre 38 y 39 tampoco hay ningún ajuste. Si ambos se repiten ya no se puede decidir entre esos dos puestos por esa sola identidad. No hubo candidato para poner a prueba con el verso 41.

## Por qué parece encajar I12

| Campo | X sin terminación | Y | Z |
|---|---|---|---|
| 26 | 633 | 011 | 090 |
| 29 | 090 | 530 | 090f |
| 33 | 090 | 011 | 130 |

Si se borra la letra de 090f se repite Z y después X, justo en el orden que escogería una lectura con resultado final. **La misma base 090 genera los dos efectos**. En 29, X y Z también coinciden por número y el 011 de 26 regresa en 33. Quedan cinco bases distintas donde el control requiere siete o seis con otra distribución. La candidatura falla incluso después de borrar letras.

El caso muestra por qué dos coincidencias aisladas darían una impresión engañosa de haber localizado el resultado. No se ha encontrado una copia continua de estos tres versos bajo las condiciones fijadas. La prueba no decide si hay otra lista de nacimientos. Para la relación entre 011, 090 y el siguiente comienzo véase también [B128](sucesion.md).

`node baston/versosSeguidos.js I.csv --verificar`
