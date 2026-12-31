# B794 · La mayor parte de la ventaja predictiva se concentra en 004

31 de diciembre de 2026 · [Registro](guia69.md) · [Código](retirar64.cjs) · [Cada predicción](retirar64.tsv) · [Resultados](prediccion64.tsv) · [Apoyo por contexto](apoyos64.tsv) · [Sensibilidad](control64.tsv)

**En T se pudieron evaluar 222 de 324 compuestos. La regla basada en el resto del grupo acertó 191, tuvo un empate y falló 30.** Al apartar de la puntuación los 61 ejemplos de 004 seguido de una mano, la ventaja en aciertos desaparece. Una dependencia muy localizada puede dar la impresión de una regla general.

## Predicción entre familias

Se retira por turno la familia entera de la figura a predecir. Se tratan H/P/Q como una familia, G/K como otra y cada objeto restante por separado. Esto limita la reutilización de versiones paralelas conocidas, sin garantizar la independencia de todas las piezas. El análisis se hizo después de conocer el inventario. No hay un corpus nuevo reservado.

El primer método usa la proporción de 064 en el mismo esquema numérico de [B793](cuerpos64.md) fuera de esa familia. El control solo usa el puesto de la mano en el compuesto fuera de esa familia. Se puntúan los mismos casos en ambos métodos. Si falta el esquema en el resto del corpus se informa falta de cobertura. La forma mayoritaria recibe la predicción, y un empate suma medio acierto. La puntuación de Brier es el promedio del cuadrado de la diferencia entre la frecuencia estimada y el resultado observado, 1 para 064 y 0 para 006. Cuanto menor, mejor.

| Casos puntuados en T | n | Acierto por esquema | Solo puesto | Brier por esquema | Solo puesto |
|---|---:|---:|---:|---:|---:|
| Todos los evaluables | 222 | 86,3 % | 64,9 % | 0,115 | 0,225 |
| Sin 004 al comienzo | 161 | 82,3 % | 88,2 % | 0,145 | 0,161 |
| Sin 004 ni 001 al comienzo | 139 | 80,2 % | 87,1 % | 0,161 | 0,159 |
| Apoyo de al menos dos familias externas | 189 | 84,7 % | 59,3 % | 0,128 | 0,242 |
| Igual peso para cada uno de los 21 esquemas | 222 | 89,7 % | 89,3 % | 0,084 | 0,150 |

Las exclusiones por 004 y 001 cambian los casos puntuados, manteniendo las predicciones originales. El control por puesto opta siempre por 006 en esta muestra de 222. Por eso iguala la referencia de elegir la forma más frecuente. Sin 004 mejora el acierto de esa referencia, aunque el método por esquema aún estima mejor las frecuencias según Brier. Al excluir también 001 se pierde incluso esta pequeña ventaja. En D1 y D2 el acierto por esquema es 86,3 % de 222 y 88,2 % de 220 respectivamente, con un empate y doce empates. Las capas reutilizan tablillas.

## Qué falla y qué se conserva

- Los cinco 027.006 se aciertan, **también con el control**. No hay contraste entre manos para 027. Los tres compuestos con 600 de T carecen de apoyo externo para el esquema completo y no hay compuesto de 230 en T. Estos resultados no miden si se debía añadir el brazo.
- Al apartar H, P y Q, los tres ejemplos restantes de 020 con mano predicen 006. Aciertan en Hr9, Pr9 y Qr9 y fallan juntos en Hr3, Pr3 y Qr3. Son dos pasajes transmitidos en versiones emparentadas. Las tres equivocaciones en la línea 3 representan un mismo problema de interpretación.
- De los 102 sin predicción, algunos tienen repeticiones en su propia familia. Ni una ausencia de respaldo ni un empate equivalen a una lectura descifrada.

## ¿Qué queda de la conservación observada en B791?

Se mantienen fijos los [19 marcos de dos vecinos por lado](alternancias64.md) de T. Se compara la expectativa de mezcla bajo dos repartos dentro de cada pieza. Uno condiciona por puesto, el otro por todo el grupo excepto la mano, incluido el lugar del hueco. Se aplica la misma fórmula de unanimidad de B791. Las filas siguientes restringen el cálculo a los marcos con ejemplos para todos los testigos. La retirada afecta a la estimación por esquema, la referencia por puesto se mantiene fija como en B791.

| Ejemplos admisibles del mismo esquema y pieza | Marcos con datos | Mixtos observados | Esperados por puesto | Esperados por esquema |
|---|---:|---:|---:|---:|
| Incluido el propio lugar | 19 | 1 | 7,54 | 2,00 |
| Excluido el lugar que se evalúa | 13 | 0 | 5,88 | 1,00 |
| Excluida la línea completa | 7 | 0 | 3,99 | 1,00 |

La primera fila es descriptiva y favorece los esquemas únicos. En las otras dos se pierde precisamente el marco de G y K que sí variaba. Tampoco se garantiza una predicción acertada si se acierta la unanimidad. En Pr3 y Qr3, al retirar la línea, se esperan dos 006 y se observan dos 064. Este es un motivo para conservar tanto las predicciones individuales como los indicadores de mezcla. El paso de 7,54 a 2,00 advierte contra atribuir a la gramática toda la concordancia entre versiones.

Ejecutar `node brechas/retirar64.cjs cotejo --verificar`. En los resultados por caso, p y q son las proporciones externas por esquema y puesto. El filtro «sinXni073» se aplica antes de entrenar y puntuar. Los controles literales preservan sufijos y separadores. No se asignan probabilidades de traducción.
