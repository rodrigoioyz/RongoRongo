# Predecir los vecinos de 430.076 fuera de los pasajes iniciales

**B10 · 26 de diciembre de 2026** · [Criterio anterior al cálculo](plan430.md) · [Programa](vecinos430.js) · [Cada predicción](vecinos430.json)

**No se reproduce la ventaja exigida.** En D1 se acierta dos veces el vecino derecho gracias al conocimiento de 430.076. En D2 se acierta cero veces con la regla que resuelve empates por el código menor. El vecino izquierdo no se acierta en ninguna de las dos ediciones.

Se apartaron I3, I5 e I8 completos según la numeración de Barthel. En las restantes líneas de I se exigió un inicio legible terminado en .076 y dos vecinos legibles que no fueran otro inicio ni 076 aislado. Se dejó fuera del entrenamiento el renglón entero que contenía cada caso. La referencia general usó las mismas condiciones y todos los inicios de las demás líneas. Los grupos se conservaron completos. Hubo 230 lugares elegibles en D1 y 213 en D2, de los cuales 17 por edición tenían 430.076. Los 17 de D1 provienen de ocho líneas y los de D2 de nueve. Todos tenían ejemplos de entrenamiento.

| Edición y vecino | Referencia general | Solo con 430.076 | Empates al condicionar | Entre los máximos, incluso en empate |
|---|---:|---:|---:|---:|
| D1 anterior | 0/17 | 0/17 | 5 | 2/17 |
| D1 siguiente | 0/17 | 2/17 | 2 | 4/17 |
| D2 anterior | 0/17 | 0/17 | 5 | 2/17 |
| D2 siguiente | 0/17 | 0/17 | 4 | 3/17 |

La última columna es un diagnóstico. Contar como acierto cualquier candidato empatado cambia el criterio y el número de respuestas permitidas.

### Por qué se pierden los dos aciertos

D1 predice **006** sin empate al reservar I1 g98 e I14 g116. Son Ia11 g98 e Ia12 g114 en D2. En ambos lugares la misma continuación 006 se conserva. Lo que cambia está en otra línea, la de entrenamiento.

- En I4, D1 contiene dos continuaciones 006 tras 430.076, g2 y g98 del inicio. En D2 la segunda aparece como 006.000 tras Ia8 g94. Esa posición ya no tiene vecino derecho legible.
- Cuando se reserva I1 o I14, D1 conserva tres 006 frente a dos 005. En D2 quedan dos frente a dos y el desempate elige 005.
- El [impreso de Barthel, pp. 70, 71 y 74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) da 430.076 – 006 ante una laguna en I1 y en el segundo caso de I4. En I14 da **V430.076** – 006 y luego un grupo de lectura incierta. El primer 430.076 – 006 de I4 continúa con 700.

Es posible anticipar un candidato que reaparece, pero no se sabe si 006 forma una expresión completa con lo que precede. La prueba tampoco recupera un significado ni muestra que el siguiente vecino deba ser 530. En [R033](../iteraciones/hitos.md#r033) la pregunta era la repetición de X con 200 interpuesto. Aquí se anticipa el grupo contiguo y se comparan los dos lados con idénticas exclusiones.

Comprobación desde la raíz con `node baston/vecinos430.js --verificar`.
