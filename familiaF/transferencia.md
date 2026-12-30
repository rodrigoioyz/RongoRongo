# B654 · Las otras bases y familias no anticipan el trazo por sus vecinos

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

La prueba fijada en B652 da **AUC 0,41633**. Se compara cada posición marcada con las posiciones lisas de su mismo número, objeto y condición simple o compuesta. Una AUC de 0,5 corresponde a ordenarlas al azar. La media da el mismo peso final a cada base. Por eso 0,416 no es el porcentaje de glifos leídos.

Cada predicción usa dos números, el último del grupo previo y el primero del siguiente. El aprendizaje excluye todos los ejemplos del número del centro y todos los de su familia de textos. En 43 de 1090 centros ninguno de los vecinos aparece en el mismo lado del conjunto de entrenamiento. Se conserva su puntuación cero. Los 110 estratos aportan 1667 comparaciones antes de ponderar, seis empatadas. Una comprobación aritmética independiente produjo la misma AUC.

En 4999 barajados con reentrenamiento, la media es 0,49861. Los percentiles 2,5 y 97,5 son 0,38388 y 0,61244. La cola superior predefinida es **p = 0,9178**. Tampoco hay motivo firme para dar vuelta al signo del predictor después de ver el resultado (cola inferior descriptiva 0,0824). Los percentiles describen los barajados, no un intervalo de confianza del significado.

|Control descriptivo|Bases|Centros|AUC|
|---|---:|---:|---:|
|Solo independientes del compuesto|21|544|0,443|
|Sin H/P/Q ni G/K|29|901|0,405|
|Sin 022|28|937|0,434|
|Al menos dos de cada clase por estrato|20|491|0,480|
|Solo izquierda|29|1090|0,484|
|Solo derecha|29|1090|0,412|

El entorno exterior inmediato no ofrece apoyo a una modificación común que se reconozca de esa manera. Un rasgo interno del dibujo, una categoría sin efecto en esos dos vecinos o usos específicos por base pueden pasar inadvertidos. La permutación supone que, una vez fijados los estratos, las etiquetas pueden cambiar de lugar. Las fórmulas repetidas y las preferencias por línea limitan ese supuesto.

[Cálculo](transferencia.cjs) · [Resultados por base y estrato](transferencia.json) · [Cada predicción y sus dos vecinos](predicciones.tsv).
