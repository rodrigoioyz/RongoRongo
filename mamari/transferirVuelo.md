# R116 · Aprender un acompañante en otras tablillas

[Protocolo](planVuelo.md) · [Programa](transferirVuelo.js) · [Resultados por pieza y predicción](transferirVuelo.json)

La presencia de 600 ya está dada. Entre los segmentos asignados a ese signo, ¿anticipa otro componente la aparición de *rere* junto a *manu*? Los indicios más llamativos son 022 dentro de la figura y 755 en la vecindad. Son candidatos seleccionados por exploración.

## Cómo se hizo la prueba

Se retira una tablilla entera por turno, además de las exclusiones de R112. Para cada código se considera si aparece en el grupo anterior (L), junto al 600 (I), en el siguiente (R) o en cualquiera de los tres (X). No se usa el 600 del grupo central como acompañante. Se conservan los signos negativos y se omiten los grupos incompletos al generar rasgos. El orden es el de las matrices con recitación.

En entrenamiento se exige que la condición esté presente en dos piezas al menos y que prediga mayorías diferentes con ella y sin ella. Se elige la que comete menos errores, después la que cubre más ejemplos y finalmente la primera en orden de código textual. En empate de respuestas se predice ausencia. Sin regla se conserva la mayoría del entrenamiento. Se repite quitando todos los grupos a los que se asignó más de un segmento de *manu*.

| Muestra | Casos | Errores de la mayoría | Errores con acompañante | Casos de prueba donde aparece la condición elegida |
|---|---:|---:|---:|---:|
| D1 centro | 33 | 24 | 24 | 0 |
| D2 centro | 30 | 22 | 22 | 0 |
| D1 ±1 grupo | 64 | 49 | 47 | 2 |
| D2 ±1 grupo | 63 | 48 | 44 | 4 |
| D1 ±1 sin asignación múltiple | 45 | 34 | 33 | 1 |
| D2 ±1 sin asignación múltiple | 43 | 32 | 32 | 0 |

La mayoría cambia entre A y B y predice mal al retirar una de ellas. Con margen el clasificador se equivoca incluso más veces que una regla fija de ausencia, que erraría en 23/64 y 22/63. La mínima mejora sobre la mayoría de entrenamiento no respalda una lectura generalizable. Donde no hay casos de prueba no se atribuye éxito.

## Qué merece cotejo explícito

Al permitir un vecino, 022 dentro del grupo tiene dos ejemplos positivos en dos piezas, Ab3 y Bv4. La vecindad de 755 incluye positivos en A, B y C en D1 y solo A y B en D2. La presencia de un código cercano no garantiza que este represente el verbo. Las pruebas centrales no reproducen la señal de 022 en dos piezas.

Para comprobar estos dos indicios hay que partir de la inscripción, sin exigir *manu* antes de buscar. Registrar todos los 600 con 022 unido o con 755 en alguno de los grupos vecinos en las 81 líneas. Distinguir el orden de las figuras y comparar los términos de los segmentos cercanos. Verificar si la asociación depende de olvidar casos sin *manu*. Mantener visibles los resultados a radio cero y uno y las oportunidades fuera de la muestra oral.
