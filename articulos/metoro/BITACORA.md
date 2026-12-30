# Bitácora del artículo sobre Metoro

## M01 · Alcance y punto de partida

30 de diciembre de 2026. Se conserva el [corpus de referencia](https://github.com/rodrigoioyz/RongoRongo/blob/3ef2051d903f9e296297a75f39f123ec7d7218e4/experimentos/Viento_lluvia.js). La validación anterior reprodujo la identificación y el glosario, con un control parcial de la simulación. El borrador previo no se sobrescribe. Las dos ediciones gráficas comparten la misma serie de palabras. Esta investigación examina el testimonio de Metoro por separado de las hipótesis de lectura independientes.

Se fijan para la réplica los parámetros de los JSON originales. Por edición hay 400 recitados nulos, 800 con dependencia, 40 ensayos externos con 39 internos y 600 recitados del contraste por registro. Son 6.800 recitados simulados entre ambas ediciones. La prueba de orden se reconstruye y se identifica como tal. Se contrastarán todos los resultados con los archivos previos a su precisión guardada. Este registro es posterior a la exploración del corpus.

## M02 · Programas de referencia y ajuste acelerado

Se preservan las funciones de sorteo de los programas recibidos y las semillas 2026 y 2027. Los módulos anteriores recuperados requerían una adaptación separada para desempatar a nueve decimales y para contar parejas por conjuntos de tablillas. El código en C++ es opcional y específico para estas matrices y parámetros. Sin la biblioteca compilada se usa Python. El control inicial compara las alineaciones y las diferencias observadas de ambas ediciones. Las simulaciones completas se comparan aparte.

Desde `articulos/metoro/replica` se puede ejecutar `python replicar.py ../../.. --control` y después `python replicar.py ../../..`. Los archivos generados se escriben localmente. Para reproducir identificación y glosario se usa `python complementos_metoro.py ../../.. --salida replica_complementos.json`.
