# R065 · Qué se puede reconstruir con dos versiones de un pasaje

[Pasaje y criterio R064](contexto592.md) · [Programa](restitucion.js) · [Cada decisión](restitucion.json)

**Basta buscar 022 001 062 para localizar las tres versiones.** La búsqueda dentro de cada línea, sin consultar el signo siguiente, devuelve tres casos en las 244 líneas de D1 y tres en las 338 de D2. En ambos inventarios son las líneas ya conocidas de H, P y Q. En las tres, cuatro posiciones después del inicio de 022, está 592. No hay una cuarta ocasión donde poner a prueba la regla. La selección del inicio fue retrospectiva.

## Las once posiciones alineadas

Cada columna representa un componente. Se ignoran los límites de grupo solo para alinear. Se muestra D2 y entre paréntesis se indican las dos diferencias en D1.

| Testimonio | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| H | 721 | 022 | 001 | 062 | 309 | **592** | 079 | 006 | 074 | 300 | 077 |
| P | 721 | 022 | 001 | 062 | 349 | **592** | 078 (0) | 006 | 074 | 304 | 078 |
| Q | 721 (0) | 022 | 001 | 062 | 209 | **592** | 078 | 065 | 074 | 300 | 077 |

Para cada celda se ocultó el valor y solo se emitió una predicción si los otros dos valores eran iguales y distintos de cero. Si el objetivo es cero, se registra aparte, aun si es posible formular una predicción.

| Matriz | Aciertos | Errores | Abstenciones con objetivo legible | Objetivo sin identificar | Aciertos / intentos sin las columnas de búsqueda 2–4 |
|---|---:|---:|---:|---:|---:|
| D1 | 15 | 3 | 13 | 2 | 6/9 |
| D2 | 18 | 4 | 11 | 0 | 9/13 |

Las tres columnas de búsqueda garantizan nueve aciertos por construcción. Al descontarlas, en D2 se emitieron 13 predicciones sobre 24 posiciones y se acertaron nueve. Las celdas están relacionadas entre sí. Estos cocientes describen una sola alineación y no estiman una tasa general de traducción.

## Dos ceros diferentes

- **Q, columna 1.** H y P permiten proponer 721. D2 lo registra en Q. Es una coincidencia entre reconstrucción y edición ya consultada. Se conserva el cero original de D1.
- **P, columna 7.** H da 079 y Q da 078. Se puede anticipar la presencia de una curva por semejanza de forma, pero el método se abstiene de asignarle un número. La identificación 078 procede de la edición y del rótulo comentados en R064. Si se ocultara H en D2, P y Q votarían por 078 y fallarían.

En ambas matrices, H y P reemplazarían indebidamente 065 de Q por 006. H y Q reemplazarían 304.078 de P por 300.077. En la columna 5 las tres figuras son distintas, de modo que nunca se predice 209, 309 o 349. El patrón conserva el puesto de la figura. No resuelve qué diferencia expresa.

## Contraste R066

La discrepancia de las columnas 10 y 11 sugiere comprobar si la figura permite anticipar la curva siguiente. Tras retirar H, P y Q completas, buscar 300 y 304 en ambas matrices. La predicción es 077 para 300 y 078 para 304. El ensayo principal considera los grupos exactos de dos componentes con segundo miembro 077, 078 o 079. Registrar también los demás segundos miembros para no confundir una predicción condicional con una obligatoria. Como control, contar cualquier vecino siguiente dentro de la línea sin exigir unión. No omitir finales de línea ni ceros del inventario.

Exigir que ambas figuras aparezcan con curva fuera del trío en las dos ediciones y que no haya excepciones en el ensayo principal para mantener la regla estricta. Si falta una figura, la relación completa quedará sin validar. El resultado solo evaluará la asociación de números gráficos.
