# B684 · Qué sucede cuando se busca la misma base sin el 071 final

29 de diciembre de 2026 · [Estudio de 073f](../signo073/README.md) · [Diseño](plan.md)

Aparté los dos lugares de origen y, como se había previsto, busqué en T cada 071 final unido a un componente X. Se mantienen las letras en la salida y se comparan primero los números. Cuando hay más componentes en el grupo solo se oculta X.071. Los cortes de línea, barra, duda, daño y 128 de [la preparación anterior](../familiaF/base.cjs) impiden cruzar esos límites.

- Quedan **32 terminaciones en 23 bases numéricas**. En 28 casos se encuentra el número de X también como grupo independiente en algún lugar del corpus. En 26 se conservan además sus letras. Se cuentan posiciones, no bases diferentes ni confirmaciones independientes.
- Los cuatro casos para los que X nunca está solo en esta selección son precisamente los dos 220.071 y los dos 320.071. En cambio, el 300 de referencia tiene 29 ejemplos separados en T incluyendo los que llevan letras. Es necesario comprobar si la diferencia se debe a la construcción habitual de las propias figuras 220 y 320.
- Quedan 20 terminaciones con dos componentes legibles a cada lado del par, ocho en I. Busqué ventanas de uno y dos componentes centrales y excluí las que se solapaban con la original. **Ninguna permite observar directamente quitar 071 o separar la unión conservando X.** Con un solo vecino a cada lado tampoco se encuentra un caso.

## Cuánto permite decidir el cero

Control posterior a la búsqueda. Al permitir que el centro empiece incluso por otra base, con dos vecinos por lado no aparece **ninguna** alternativa. Por eso ese cero no prueba que se deba conservar el signo. Con un vecino por lado hay 52 ventanas alternativas para once lugares de origen, con reutilización de lugares y con centros distintos. Esa semejanza corta no identifica una misma frase.

Los grupos de más de dos componentes, las variantes y los huecos se pueden auditar en [las 33 posiciones, incluida la reservada](uniones.tsv). La columna fin_sin_071 cuenta X al final de grupo, incluso si ese grupo lleva otros signos antes de X. La columna sola exige que X lo ocupe entero. El conteo se limita a los grupos legibles de T.

[Datos](uniones.json) · [Búsqueda](uniones.cjs) · [Preparación y acceso a las tablas previas](base.cjs).
