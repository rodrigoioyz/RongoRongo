# Bitácora del artículo sobre Metoro

## M01 · Alcance y punto de partida

30 de diciembre de 2026. Se conserva el [corpus de referencia](https://github.com/rodrigoioyz/RongoRongo/blob/3ef2051d903f9e296297a75f39f123ec7d7218e4/experimentos/Viento_lluvia.js). La validación anterior reprodujo la identificación y el glosario, con un control parcial de la simulación. El borrador previo no se sobrescribe. Las dos ediciones gráficas comparten la misma serie de palabras. Esta investigación examina el testimonio de Metoro por separado de las hipótesis de lectura independientes.

Se fijan para la réplica los parámetros de los JSON originales. Por edición hay 400 recitados nulos, 800 con dependencia, 40 ensayos externos con 39 internos y 600 recitados del contraste por registro. Son 6.800 recitados simulados entre ambas ediciones. La prueba de orden se reconstruye y se identifica como tal. Se contrastarán todos los resultados con los archivos previos a su precisión guardada. Este registro es posterior a la exploración del corpus.

## M02 · Programas de referencia y ajuste acelerado

Se preservan las funciones de sorteo de los programas recibidos y las semillas 2026 y 2027. Los módulos anteriores recuperados requerían una adaptación separada para desempatar a nueve decimales y para contar parejas por conjuntos de tablillas. El código en C++ es opcional y específico para estas matrices y parámetros. Sin la biblioteca compilada se usa Python. El control inicial compara las alineaciones y las diferencias observadas de ambas ediciones. Las simulaciones completas se comparan aparte.

Desde `articulos/metoro/replica` se puede ejecutar `python replicar.py ../../.. --control` y después `python replicar.py ../../..`. Los archivos generados se escriben localmente. Para reproducir identificación y glosario se usa `python complementos_metoro.py ../../.. --salida replica_complementos.json`.

## M03 · Réplica de los datos originales

Terminó la simulación de los 6.800 recitados con nueve procesos. Frente a las salidas recibidas, se conservan los 12 valores p y las 48 tasas de superación del percentil 95 de las referencias. Excluido el número de procesos, cambian 24 campos de vecinos y 10 de registro, incluidos resúmenes y valores de simulaciones. Se distingue así la reproducción de los resultados publicados de la identidad de los archivos. Identificación y glosario coinciden al comparar todos los campos.

Las correcciones editoriales recibidas después de iniciar esta réplica se estudiarán en una copia separada. Los archivos de este apartado corresponden al registro previo. La carpeta `original` conserva los resultados de la réplica y `referencia` las salidas para comparar.

## M04 · Cotejo independiente de 240 segmentos y registro revisado

El libro entregado contiene 16 bloques de 15 segmentos contiguos, dos bloques por cara. No se conserva la semilla de selección. Tres agentes de IA revisaron por separado las filas 6–85, 86–165 y 166–245 frente a la imagen de Barthel (1958). Cada agente terminó antes de que se abriera la hoja de soluciones. El cotejo conocía las clases de problemas y la existencia de cuatro casos en la muestra. No fue una validación por especialistas humanos.

| Fila | Lugar | Resultado de la inspección |
|---|---|---|
| 10 | Br4, 19 | *utu* en lugar de *tuu* |
| 20 | Br4, 29 | nota alemana y palabras tachadas |
| 132 | Cb4, 14 | segmento tachado completo |
| 209 | Er5, 37 | *haaati* en lugar de *haati* |

Son los cuatro lugares que indicó después la clave. Se leyeron también 11 incógnitas. Permanecen 225 filas sin observaciones. Las marcas gráficas se separan de las interpretaciones lingüísticas. No se estima un error global a partir de este cotejo.

El programa recibido aplica 61 cambios de segmento en las dos ediciones sobre una copia. La serie anterior contiene 4.224 segmentos y 14.782 posiciones (una vacía). La propuesta corregida contiene 4.223 segmentos y 14.715 posiciones no vacías. Se conserva el vocabulario como hipótesis de correspondencia por código, no como edición diplomática. En la copia corregida, el reconocimiento pasa de 78/77 a 78/78 y la tasa del glosario de 39,7/39,1 a 39,8/39,2 por ciento. El motor opcional admite los tres códigos añadidos.
