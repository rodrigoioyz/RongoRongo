# B862 · ¿Cuánto rendimiento se obtiene al buscar un signo entre muchos?

31 de diciembre de 2026 · [Programa](azarTupu.cjs) · [Tabla completa](azarTupu.tsv) · [Resultados de las reservas](tupuReserva.tsv)

La prueba se añadió después de ver los resultados de B856 para calibrar el coste de seleccionar entre 110 y 439 códigos. Se ensaya si las líneas que contienen *tupu* resultan más predecibles de lo que cabría esperar conservando la cantidad de líneas positivas de cada tablilla. La unidad es la línea. Un acierto puede estar lejos del W que interesa.

1. Se conserva el mismo conjunto de signos y se redistribuye el indicador binario de *tupu* entre líneas de cada tablilla. En la segunda condición se ordenan por el número de palabras de cada línea, se dividen en dos mitades por tablilla y se redistribuye dentro de cada mitad. Las filas empatadas conservan su orden inicial.
2. En cada una de 9.999 redistribuciones se repite la búsqueda completa del signo en tres piezas y la predicción en la restante. Se hacen los cuatro turnos. La misma redistribución alimenta las cuatro ediciones y preserva su dependencia. La semilla es 862310.
3. Se calcula la media entre sensibilidad y especificidad en las predicciones reunidas. Se comprueba que el cálculo con las etiquetas originales reproduce B856 en todas las condiciones.
4. La cola se calcula sumando uno al número de resultados iguales o superiores y dividiendo por 10.000. La columna final usa el mayor resultado de las cuatro ediciones de cada redistribución. No corrige otras hipótesis ni toda la exploración histórica.

| Selección | Mejor resultado observado | Cola de esa edición | Cola al elegir entre las cuatro |
|---|---:|---:|---:|
| 83 líneas, por pieza | RRC 59,32 % | 0,0678 | 0,1402 |
| 83 líneas, por pieza y longitud | RRC 59,32 % | 0,0727 | 0,1552 |
| 63 líneas sin *kihikihi*, por pieza | D2 57,21 % | 0,1182 | 0,2604 |
| 63 líneas sin *kihikihi*, por pieza y longitud | D2 57,21 % | 0,1307 | 0,2875 |

Con las 83 líneas, en 1.551 de las 9.999 redistribuciones por pieza y longitud alguna transcripción igualó o superó el mejor resultado observado. No se obtiene una separación convincente. La calibración presupone que las etiquetas se pueden intercambiar dentro de cada estrato. Las series repetidas y los pasajes contiguos pueden incumplirlo. Con cuatro tablillas, estas cifras son descriptivas y no estiman la probabilidad de que exista un signo de *tupu*.
