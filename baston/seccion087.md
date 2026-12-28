# La diferencia se observa dentro de las dos secciones grandes

**B256–B257 · 28 de diciembre de 2026** · [Criterio previo](inicio150.md) · [Programa](seccion087.js) · [Los once cortes y las siete exclusiones](seccion087.json)

En [B234](vecino087.md) se advirtió que las tres apariciones interiores están en el mismo tramo I4 a I6. Es necesario distinguir un **tramo local de líneas consecutivas** de las dos secciones largas empleadas en el [informe de partida](Informe_Baston_Y.md). Siguiendo la [ordenación discutida por Horley y recogida por Spaelti](https://www.kohaumotu.org/Rongorongo/I/index.html), los renglones de Barthel se toman en el orden 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 14, 13 y 12. Es una propuesta sobre el recorrido del cilindro. La numeración I4, I5, I6 por sí sola no establece una cronología.

## B256 · Retirar los signos antes de localizar el corte

Se calculan las frecuencias de grupos completos legibles por línea en las dos matrices, excluyendo todo grupo que contenga alguno de los números de la fila. Para cada bloque se resta del número de líneas la suma de los cosenos de todos sus pares ordenados, incluida la diagonal, dividida por la cantidad de líneas. Se elige el menor coste total para cortes de 2 a 12. El primer corte en cada edición se había fijado antes de estos análisis. El contraste nuevo es su estabilidad al borrar la familia estudiada.

| Retirar grupos con estos componentes | Grupos conservados D1 / D2 | Mejor corte D1 / D2 | Segundo corte D1 / D2 |
|---|---:|---:|---:|
| 021 | 1482 / 1424 | 6 / 6 | 4 / 4 |
| 087 | 1497 / 1437 | 6 / 6 | 4 / 4 |
| 090 | 1394 / 1339 | 6 / 6 | 5 / 4 |
| 076 | 1006 / 957 | 6 / 6 | 5 / 5 |
| 021, 087 y 090 | 1366 / 1314 | 6 / 6 | 5 / 4 |
| Los anteriores y 076 | 937 / 889 | 6 / 6 | 5 / 5 |
| Los cuatro más 088, 607, 755 y 150 | 923 / 875 | 6 / 6 | 5 / 5 |

La división entre I6 e I5 se recupera en los catorce cálculos. Son análisis de sensibilidad del mismo documento, no catorce pruebas independientes. No se atribuye a la frontera un cambio de género literario por ese motivo. [Gregorio de Souza, 2025](https://doi.org/10.1093/llc/fqaf101) aborda las secciones y el problema del contenido del Bastón. El análisis aquí es el control interno del proyecto sobre los cinco casos.

## B257 · Distinguir sección, posición y fórmula local

| Sección original | En el interior | Inmediatamente después de barra |
|---|---|---|
| I11 a I6 | I6 → 087 | I8 → 607 |
| I5 a I1, I14 a I12 | I4 e I5 → 087 | I13 → 021h |

**Un cambio entre las dos secciones grandes no explica por sí solo la tabla.** Cada una contiene un contraste interno de la misma dirección. La barra, la longitud de la entrada y la fórmula particular pueden covariar. Si se usa el segundo corte original tras cuatro líneas solo una sección conserva ambas posiciones. Solo los cortes tras seis o siete líneas permiten el contraste en las dos.

Conservando en cada sección las cantidades de 087 y de los demás signos, hay dos asignaciones en la primera y tres en la segunda. Solo una de las seis pone todos los 087 en interior. Es un cálculo descriptivo con posiciones potencialmente dependientes. Si I4 e I5 se reducen a un único modelo, queda una de cuatro. Si se excluye I6 por su duda gráfica, una de tres, con un solo bloque informativo. Al retirar juntas I4, I5 e I6 no queda ningún interior donde medir transferencia. Esto impide tratar la coincidencia como una regla general que cambie automáticamente el glifo después de una barra.

## Una hipótesis de repetición para comprobar sin cambiar el orden

La [búsqueda de pares](quitar021.md) recuperaba sin círculo un único 090.076 – 087 en I3 y un único 090.076 – 607 en I7. Ahora se ha visto que ambos terminan en barra después de un tercer signo y que sus líneas están **después** de las fórmulas correspondientes en el orden empleado arriba. Se probará la regla de localizar en otro renglón el primer cierre de tres grupos que empiece por 090.076 sin círculo al avanzar, y comparar su primer seguidor con el lugar estudiado. Usar también la dirección contraria y todos los demás comienzos simples de 090.076 como controles. Si varios lugares conducen al mismo cierre, contar expresamente ese único modelo. Se conoce la ubicación de los ejemplos. Será una prueba de cobertura retrospectiva, no una lectura a ciegas.

Ejecutar `node baston/seccion087.js I.csv tablets.json --verificar`.
