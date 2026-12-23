# R107 · Los dos pasajes quedan primeros entre 3 428 ventanas

[Prueba fijada en R106](posicionFormula.md) · [Programa](busquedaFormula.js) · [Resultados por posición](busquedaFormula.json)

El modelo se entrenó únicamente en las 44 líneas de A y C. Después buscó cinco segmentos consecutivos en todas las líneas de B y E, sin consultar sus glifos, sin ofrecer una lista de palabras y sin indicar ni el renglón ni el sentido. Se compararon 3 428 ventanas de 39 líneas, contando ambos recorridos. El lector histórico es siempre Metoro. La elección de esta fórmula se hizo conociendo los dos pasajes.

| Resultado con la secuencia completa | Posición D1 | Posición D2 |
|---|---:|---:|
| Bv12, W18 a W22 | 1 | 1 |
| Ev6, W35 a W31 | 2 | 2 |
| Bv9, W45 a W41 | 3 | 3 |

Para la variante con 400, los dos primeros puestos se conservan y la mejor alternativa es Bv2, W15 a W11. Que ambas consultas den el mismo resultado impide resolver la especie o asignar a K un recitado exclusivo.

## Qué puestos importan

Se anuló una contribución cada vez manteniendo las cinco posiciones. Se muestra el rango de Keiti. Bv12 conserva el primer lugar en todas las pruebas de una eliminación, con el empate señalado.

| Información usada para la consulta con 600 | E en D1 | E en D2 |
|---|---:|---:|
| Cinco componentes | 2 | 2 |
| Sin 004 | 3 | 10 |
| Sin 522 | 9 | 8 |
| Sin 700 | 2 | 1, empate con B |
| Sin 600 | 4 | 4 |
| Sin 059 | 2 | 2 |
| Solo 522 700 600, en los puestos 2–4 | 2 | 6 |
| Solo 004 y 059 | 180, empate | 160, empate |

El puesto 522 ayuda a localizar la frase de E. El 059 no es indispensable para obtener los puestos observados. En D1 ni siquiera da peso positivo al segmento final de E. La capacidad para recuperar una frase conocida no acredita la lectura de cada glifo.

El número de ventanas no equivale al número de traducciones posibles ni de observaciones independientes. Hay solapamiento. La fórmula, la longitud y las referencias ya se conocían. No se estima aquí una probabilidad de desciframiento.

## Prueba inversa antes de redactar las cuatro fichas

Dar por separado al modelo de A y C las cinco expresiones conocidas de B y de E en el sentido alineado y pedirle que elija entre **todas** las secuencias legibles de cinco componentes dentro de G, K, H y R. No restringir los candidatos al signo inicial ni a la posición de ave. Clasificar secuencias distintas por pieza sin duplicar las repeticiones. Mantener el exceso positivo máximo de R106 para cualquier signo del entrenamiento y asignar cero a los signos sin ejemplos. Distinguir localizar el pasaje de recuperar su grafía de manera única.
