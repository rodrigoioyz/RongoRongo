# Contraste de las dos ejecuciones y las dos ediciones del recitado

El archivo de resultados recibido de Claude se cotejó con la réplica del mismo parche de 61 segmentos. Después se midió cuánto cambia el resultado al pasar a los 98 segmentos que utiliza el artículo. D1 y D2 son dos transcripciones gráficas con el mismo registro verbal. La investigación no asigna valores lingüísticos a los glifos.

## 1. Qué coincide bajo las mismas 61 intervenciones

- Se conserva un ejemplar por archivo en formato de texto normalizado. Los JSON se han comparado por valores, no por el formato de los saltos de línea.
- Coinciden todos los campos de [identificación y glosario](resultados_complementos_corregido.json). Se recuperan 78 de 83 líneas en D1 y D2. Sin posición al puntuar se recuperan 56 en ambas. Los glosarios aciertan el 39,8 % y el 39,2 % en 2.659 y 2.615 ocasiones evaluables.
- La [calibración general](resultados_calibracion_corregido.json) y la [calibración por conjuntos](resultados_calibracion_registro_corregido.json) conservan los 12 valores *p* observados y 48 tasas de detección. Difieren 36 y 15 campos numéricos respectivamente, aparte del número de procesos. El [detalle](discrepancias.json) separa la entrega externa, la réplica acelerada y el cálculo de referencia en Python. Los 48 valores individuales de la réplica coinciden con Python a la precisión archivada. Los otros tres campos son medias. Ningún cambio del valor *p* de los ensayos externos cambia la clasificación a 0,05. El origen de esas pequeñas diferencias de implementación queda abierto.
- El archivo de [orden](resultados_orden_corregido.json) contiene 498 medidas deterministas por línea. Se verificaron todas con una tolerancia absoluta de 10⁻¹². La asociación externa excluye giros de menos de cuatro segmentos en ambos sentidos. Se conserva por separado la media sobre todos los giros. Los resultados aleatorios externos no se reprodujeron de forma idéntica. Faltaba el código original que distribuyó los sorteos.
- Las dos copias recibidas del vocabulario coinciden. El [vocabulario revisado](vocabulario_recitado_4.csv) cambia 40 etiquetas de procedencia respecto del primer archivo. Sus 735 códigos, etiquetas léxicas y frecuencias permanecen iguales. La tabla que corresponde al manuscrito es el [vocabulario cotejado](../analisis/vocabulario_cotejado.csv).

## 2. Efecto de la edición y del mecanismo simulado

Los valores de la tabla se reproducen en [control.json](control.json). Las últimas cuatro columnas dan porcentajes de detección sobre 100 recitados por mecanismo. En cada posición elegible se induce la dependencia con probabilidad 0,50. «Compartido» permite reutilizar expresiones entre tablillas y «local» limita la elección y la reutilización a cada tablilla. «Variable» sortea el lado del vecino. La regla usa el percentil 95 interpolado.

| Segmentos | Versión | *p* observado | FP / 40 | FP / 200 | Anterior compartido | Anterior local | Variable compartido | Variable local |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 61 | D1 completa | 0,6334 | 1 | 2 | 90 | 52 | 36 | 24 |
| 61 | D1 estricta | 0,6933 | 2 | 6 | 93 | 63 | 34 | 30 |
| 61 | D2 completa | 0,6259 | 1 | 5 | 91 | 58 | 22 | 25 |
| 61 | D2 estricta | 0,8030 | 1 | 5 | 82 | 59 | 15 | 21 |
| 98 | D1 completa | 0,6060 | 0 | 2 | 82 | 42 | 24 | 19 |
| 98 | D1 estricta | 0,6683 | 0 | 6 | 86 | 52 | 25 | 27 |
| 98 | D2 completa | 0,7506 | 0 | 2 | 87 | 52 | 18 | 15 |
| 98 | D2 estricta | 0,8653 | 0 | 1 | 79 | 57 | 20 | 16 |

FP cuenta falsos positivos. Los primeros 40 forman parte de los 200. El máximo observado en la serie ampliada es 6/200, con IC binomial exacto del 95 % de 1,11 a 6,42 %. La ampliación mejora la precisión, pero no garantiza un techo del 5 %. Se mantienen las semillas y no se acumula el tamaño muestral entre versiones.

La figura recibida muestra el aumento de semejanza, con la mediana y el 95 % central de las simulaciones de la versión completa de 61 intervenciones. Los 18 puntos se reconstruyen en `figura_externa` a partir de los valores guardados con cinco decimales. La figura del manuscrito compara las tasas de detección del corte de 98. Son preguntas diferentes.

## 3. Contar correcciones y distinguir el comentario de Bv4

Se calculó la distancia mínima de edición entre la lista inicial y la final de códigos en cada segmento intervenido, concatenando los segmentos de reemplazo y omitiendo el valor vacío de Er7.21. Se suma una unidad por insertar, suprimir o sustituir un código. La propuesta inicial da 134 operaciones en 61 segmentos. Hay 65 de notas y tachaduras, 31 de signos diacríticos o letras truncadas, 21 de palabras y 17 de pasajes. Br9.3 contribuye una operación a cada una de las dos categorías centrales. Incluir el valor vacío añadiría una operación. La versión ampliada da 181 operaciones sobre 98 segmentos. Ninguna cifra representa un inventario de errores lingüísticos independientes.

En [Barthel, p. 178](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10), tras B XIV, se reproduce un comentario francés del cuaderno de Jaussen sobre dos plantas llamadas *poporo*. La procedencia del cuaderno se explica en las pp. 171 y 173. Se excluye Bv4.56 con la indicación editorial alemana *Anm.* Son 40 posiciones digitales y 36 códigos diferentes. Varias secuencias francesas estaban fragmentadas. La exclusión se aplica al segmento, sin invalidar el código 288 donde aparezca en otros contextos. Sus ocurrencias pasan de 23 a 22 en ambas versiones corregidas. La atribución es documental a través de la edición de Barthel.

Los [240 registros](muestra240.json) conservan el número de fila de la plantilla y resumen las observaciones de [los tres cotejos](../cotejo). «Igual» compara la grafía digital con el texto visible, incluidas las notas impresas y exceptuando la incógnita que se restituye. Las filas 10 y 209 muestran diferencias de grafía. Las 20 y 132 requieren apartar tachaduras del recitado pese a la coincidencia literal. En otras once se leyó la incógnita. «Clave» corresponde al parche de 61. La muestra se revisó con IA antes de consultar las soluciones. Se conocían las clases de problemas y el total previsto. Este control no sustituye una lectura humana ciega.

## 4. Orden del recorrido

[Resultados detallados](rotaciones.json). Se estima la media de las diferencias Ca menos Cb y Ev menos Er, con el mismo peso para ambas tablillas. Se emplean los mismos 20.000 remuestreos estratificados por cara para ambas referencias. Valores en nats por palabra con IC del 95 %.

| Segmentos | Giros | D1 | D2 |
|---|---|---:|---:|
| 61 | Todos | −0,072 [−0,184, 0,040] | −0,054 [−0,159, 0,049] |
| 61 | 4 a n−4 | −0,084 [−0,211, 0,042] | −0,066 [−0,185, 0,052] |
| 98 | Todos | −0,075 [−0,188, 0,038] | −0,057 [−0,164, 0,047] |
| 98 | 4 a n−4 | −0,087 [−0,216, 0,040] | −0,069 [−0,191, 0,050] |

Los intervalos admiten cero y una pérdida apreciable. Permutar las parejas intactas de inscripción y recitado conserva la media. Comparar caras mezcla diferencias de recorrido y contenido. La orientación de los grupos dentro de una línea se evaluó por separado.

## 5. Reproducción

Desde la raíz del proyecto o del suplemento, con los requisitos indicados en [el método general](../README.md), ejecutar en directorios nuevos. Los dos primeros pasos generan las matrices por separado. El tercero verifica los archivos, reconstruye los recuentos y escribe una copia del registro verbal codificado. El cuarto recalcula las ventanas de rotación. El último vuelve a evaluar únicamente los valores individuales discrepantes y escribe `discrepancias.json` en el directorio actual.

~~~sh
python articulos/metoro/replica/corregir_recitado.py . propuesto --correcciones articulos/metoro/replica/correcciones_recitado.json
python articulos/metoro/replica/corregir_recitado.py . version3 --correcciones articulos/metoro/replica/definitivo.json
python articulos/metoro/contraste/control.py . salida
python articulos/metoro/contraste/orden.py propuesto version3 --salida giros.json
python articulos/metoro/contraste/verificar.py propuesto articulos/metoro/contraste articulos/metoro/revisado
~~~

El archivo [recitado_98.json](../analisis/recitado_98.json) contiene un objeto con las 83 claves de línea y, para cada una, la lista de segmentos y sus códigos de palabra. Se comparte entre D1 y D2. Las posiciones de los parches siempre se refieren al original. El programa comprueba las dos matrices y no modifica el corpus de partida.
