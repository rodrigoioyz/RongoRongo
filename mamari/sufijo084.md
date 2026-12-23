# R075 · La distinción entre 084 y 084a

[Ensayo de transferencia](cambio084.md) · [Programa y anotación](sufijo084.js) · [Ventanas y resultados](sufijo084.json)

**Los dos 084 sin sufijo de H se conservan como 084 en P. Seis de los siete 084a de H corresponden a 056 en D2.** Esta descripción se obtuvo tras consultar los rótulos y las respuestas. Sirve para orientar una prueba posterior, no para asignar de antemano una palabra.

Los nueve lugares de H se alinearon manualmente por entorno y orden, sin eliminar las posiciones dudosas. El programa comprueba que se cubren todas las apariciones de 084 de H en cada matriz. En el inicio de Pv11 las posiciones de D1 se presentan para documentar la laguna. Las correspondencias individuales dentro de esa laguna no son seguras.

| Posición en H | Rótulo de H | Posición en P, D1 / D2 | Rótulo de P | Centro D1 | Centro D2 |
|---|---|---|---|---|---|
| Hr1.27 | 084a | Pr1.27 / Pa1.27 | 056 | 056 | 056 |
| Hr1.61 | 084a | Pr1.54 / Pa1.53 | 056 | 059 | 056 |
| Hr2.71 | 084a | Pr2.65 / Pa2.65 | 056a! | 0 | 056 |
| Hv4.40 | 084a | Pv6.38 / Pb6.38 | 056a | 056 | 056 |
| Hv8.33 | 084 | Pv9.62 / Pb9.62 | 084 | 084 | 084 |
| Hv8.35 | 084 | Pv9.64 / Pb9.64 | 084 | 084 | 084 |
| Hv9.71 | 084a | Pv11.10 / Pb11.10 | 056a! | 0 | 056 |
| Hv9.74 | 084a | Pv11.13 / Pb11.13 | 056a! | 0 | 056 |
| Hv9.77 | 084a | Pv11.16 / Pb11.16 | 084! | 0 | 084 |

## Cómo se interpreta el ajuste

Se aplicó la correspondencia 084a → 056 y 084 → 084. En D1 coincide en cuatro de cinco posiciones legibles, con cuatro ceros aparte. En D2 coincide en ocho de nueve. Elegir 056 siempre daría dos de cinco y seis de nueve. Si se dejan aparte los cuatro rótulos de P que incluyen !, se obtienen cuatro de cinco y cinco de cinco. El signo ! se utiliza como marca editorial para el control de sensibilidad, sin presuponer una causa única.

La diferencia entre 084 y 084a podría depender de la frase en la que aparecen. **Los dos ejemplos sin sufijo están en una sola secuencia, 084 001 084.** No es posible distinguir el efecto del sufijo del efecto de esa secuencia con los nueve casos. Además, los rótulos del comparador y D2 comparten antecedentes. La letra a no es una letra grabada en la madera ni prueba una distinción lingüística.

## Contraste oral R076

Fuera de H, P y Q, buscar una evocación compartida entre 056 y 084 en las 83 líneas de Metoro incluidas en Diccionario_HPQ.js. El material permite comparar los números base, no aislar el subtipo 084a.

- Usar el centro proporcional de cada grupo y un margen de un segmento en cada dirección. Mantener el orden oral del archivo. Contar por palabra el número de tablillas distintas donde aparece cerca de cada código. Un mismo grupo con ambos códigos no votará.
- Puntuar cada palabra por el menor de esos dos recuentos. Exigir apoyo en al menos dos tablillas por código. Incluir las 48 entradas léxicas del programa original, normalizando 427 a 184 como en ese programa. No proponer una palabra nueva a partir del resultado.
- Para controlar las coincidencias esperables y la búsqueda entre varias palabras, desplazar circularmente el recitado de cada línea por un desfase aleatorio, común para todos los grupos de la línea. Comparar el máximo sobre todas las palabras con 9999 rotaciones del conjunto, usando semilla fija. Exigir una fracción corregida menor que 0,05 en ambas ediciones y el mismo candidato. Conservar un control de margen cero.
- Si no se supera el criterio, retirar la lectura compartida de las conclusiones. El test se refiere a una evocación en la voz de Metoro. No distingue dos significados homófonos ni demuestra por sí solo una traducción.
