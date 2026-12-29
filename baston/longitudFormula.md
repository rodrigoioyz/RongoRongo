# ¿Vuelven a salir tres puestos si una pareja ocupa uno solo?

**B110 · 27 de diciembre de 2026** · [Criterio](planLongitudFormula.md) · [Programa](longitudFormula.js) · [Residuos de cada intervalo](longitudFormula.json)

Los once intervalos de un único 076 de [B109](entreBarras.md) motivaron la prueba y se apartaron. En los otros 22 se comparó el número G de campos con el triple del número N de componentes 076. Se conservaron incluso los 076 sueltos. El resultado pone a prueba esa regla concreta.

| Intervalos con más de un 076 | G menor que 3N | Igual | Mayor |
|---|---:|---:|---:|
| Texto completo | 6 | 8 | 8 |
| Cada racha literal sin 076 reducida a un campo | 6 | 11 | 5 |

En cinco intervalos hay pares y en otro hay una serie de cuatro. En cinco de los seis disminuye el error absoluto y en uno aumenta. Solo tres acaban con igualdad. El control sin letras da las mismas rachas. Las ternas de recuentos del JSON se leen de izquierda a derecha como la tabla.

### Qué ocurre con los ejemplos

* **I8 #23–35** contiene once grupos y tres 076. Hay un par de 280, un 631 simple y un par de 631. Al representar cada pareja una sola vez quedan nueve grupos. Eliminar solo la segunda copia de 280 no basta. De las tres duplicaciones de interés (dos de 048, una de 280), solo entra aquí la de 280.
* **I6 #104–117** pasa de doce grupos a nueve, por la serie de cuatro 090. En I4 #18–35 se recupera la igualdad con 129–129, pero la serie está en medio de una secuencia larga y el equilibrio global puede ocultar desajustes locales.
* **I6 #50–63** es el contraejemplo. Contiene doce grupos y cinco componentes 076. Reducir 023–023 deja once. Allí coexisten un 076 suelto y otro seguido de 075 en su grupo. Contarlos como inicios equivalentes puede producir un déficit ficticio.

### Sensibilidad de B109

En los 47 intervalos apartados por dudas aparece al menos un código 076. En 44 está en un campo sin indicación de daño o duda, en tres solo en campos dudosos (I9 #3–10, I9 #14–18 e I5 #57–60). En total, **77 de los 80** intervalos concordantes conservan un campo firme con 076 y los otros tres requieren comprobación. No se rehabilitan los interiores para medir la longitud. La coincidencia de las dos fuentes sigue referida únicamente a las barras.

Esta prueba mide espacio gráfico. Eliminar una copia puede mejorar una cuenta tanto si se escribe una palabra repetida como si se enumeran resultados o se emplea una forma convencional. No decide entre esas posibilidades. Verificar B109 antes de ejecutar `node baston/longitudFormula.js --verificar`.