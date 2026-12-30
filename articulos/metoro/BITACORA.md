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

## M05 · Auditoría de los códigos únicos y cierre de la edición de análisis

Cotejo visual asistido por IA, realizado después de la muestra y sin atribuirle la condición de doble revisión humana. Los 343 códigos con una sola aparición (sin contar el nulo) se distribuyen entre A (137), B (124) y C/E (82). En el vocabulario recibido, 31 ya procedían de la lista de Mamari, 35 eran notas y 277 estaban pendientes. Entre esos 277 encontramos 263 concordancias con normalización, 10 grafías o identificaciones que requieren revisión, 3 posiciones sin palabra propia y un código que forma una sola palabra con el siguiente. Las fichas conservan la localización y la lectura. La revisión no supone una colación de todo el manuscrito de Jaussen.

Se mantuvieron 60 de las 61 intervenciones propuestas, incluida la eliminación de una nota en Bv12.22, que también requirió recuperar una vocal. Se retiró la intervención en Er7.40 (Barthel, p. 197, *i te hatu hoi*). El archivo cotejado.json es una etapa intermedia de 85 posiciones. El archivo definitivo.json es el corte de análisis con 98 posiciones originales intervenidas. Los dos parches se aplican por separado al original. Los cambios afectan la segmentación, las vocales y los códigos. Una grafía normalizada sigue siendo una decisión editorial. Se mantiene la versión de 61 cambios para que sea posible contrastar la corrida de otro equipo.

Completada la comparación de los 34 campos discrepantes de la serie anterior. En los 31 valores individuales el cálculo Python reproduce el resultado acelerado a la precisión guardada. Los otros tres campos son medias. No se atribuye una causa a las diferencias con la implementación histórica que faltaba.

## M06 · Resultados de la edición de análisis

El cotejo final aporta 4.222 segmentos y 14.709 posiciones verbales. El control de coordenadas de las 343 fichas no encontró discrepancias de línea o segmento. Las matrices de grupos de signos son idénticas a las de origen. Quedan 78 líneas reconocidas por edición. Sin usar la posición al puntuar se obtienen 55 y 53. El glosario anticipa el 40,4 % y el 40,1 % de las apariciones elegibles frente al 14,6 % y el 14,8 % de referencia.

En la prueba de vecinos los cuatro valores p están entre 0,6060 y 0,8653. La sensibilidad al 50 % de dependencia con el grupo anterior oscila entre 79 y 87 % y con lado variable entre 18 y 25 %. Son frecuencias de superar el percentil interpolado. Usar el umbral p ≤ 0,05 altera 12 de 48 tasas y hasta cuatro puntos porcentuales. La ampliación por pieza y los ensayos de error se registran aparte.

El control de orden distingue la secuencia de las líneas de la orientación de los grupos dentro de la línea. La prueba de numerales exige coincidencia de cantidad y de posición. Se añaden exclusiones de Ca6–9 y Ca5–9, con menor evidencia según el alcance.

## M07 · Antecedentes y revisión histórica

Se corrigió la prioridad de la inversión de Keiti. Barthel ya discutió el recorrido y la comparación en los dos sentidos. Se incorporaron los antecedentes cuantitativos de Scheuermann y rochal y el estudio de hipótesis alternativas al nombramiento. Se precisó qué fuentes se han contrastado por pasaje o se conocen a través de otras ediciones. La ficha de Jaussen y los resúmenes editoriales de Fischer no sustituyen sus textos completos.

El [corte de datos y programas](https://github.com/rodrigoioyz/RongoRongo/tree/72ffc6f50950241b0ab880ee4fe47cc223ffd373/articulos/metoro) conserva la numeración de las versiones y separa la propuesta inicial de la matriz utilizada en el artículo.

## M08 · Simulaciones ampliadas, controles y reproducción

Se completaron 20.000 recitados simulados distintos por versión en cuatro versiones relacionadas. Son 6.800 por versión en la réplica inicial y otros 13.200 en la extensión. La repetición de un cálculo para comprobar un umbral no se cuenta como nuevo recitado. Los escenarios comparten semillas entre versiones.

En el corte de análisis la prueba arrojó 2, 6, 2 y 1 falsos positivos en 200 ensayos por condición. La sensibilidad cuando el vecino anterior influye con probabilidad 0,50 desciende del 79–87 % al 42–57 % si la expresión asociada a cada combinación se selecciona y reutiliza dentro de cada pieza. La diferencia impide atribuir a cualquier forma de lectura la potencia estimada para un mecanismo particular.

El ensayo de reproducción desde el paquete con el motor de Python validó los localizadores y las matrices, y reprodujo el inventario y los resultados de numerales. Se conservan los programas de referencia y de cálculo acelerado.


## M09 · Manuscrito y figura de sensibilidad

El 30 de diciembre de 2026 se preparó [el manuscrito](ARTICULO.md) con resúmenes en español e inglés, cuatro tablas y [la figura comparativa](sensibilidad.png). Los cálculos corresponden al [corte M08](https://github.com/rodrigoioyz/RongoRongo/tree/bda5a21f2afb89b5d2783bab7eb637b8c90ec6f0/articulos/metoro). Se conserva el programa de la figura en `replica/figura.py`.

La interpretación cambia respecto del borrador inicial. El éxito de la predicción entre piezas demuestra una asociación en el registro de Metoro. La sensibilidad desigual del contraste impide decidir entre nombramiento, lectura de palabras completas y una práctica mixta con evocación de fórmulas. Se declaran las contribuciones de IA y los límites del cotejo. Quedan para el autor la aprobación de la versión y la adecuación a la revista elegida. Se recomienda un segundo cotejo filológico independiente.


## M10 · Contraste de la ejecución de Claude con la réplica de 61 segmentos

El 30 de diciembre de 2026 se recibieron [cuatro archivos de resultados](contraste) correspondientes a la primera propuesta de corrección, conservada en `revisado`. Se contrastaron los valores de los JSON, sin exigir una serialización idéntica. Las dos copias de la calibración general y las dos del vocabulario coinciden en contenido. Se conserva un ejemplar de cada serie.

El archivo de identificación y glosario coincide íntegramente. Coinciden también los cuatro valores *p* globales y los ocho por conjunto de piezas, las 32 tasas de detección globales, las 16 de los conjuntos y las cuatro proporciones de falsos positivos a 0,05. Hay [51 campos numéricos diferentes](contraste/discrepancias.json) en las dos calibraciones, sin contar el número de procesos (dos frente a seis). Son 48 valores individuales y tres medias. El [recálculo selectivo en Python](contraste/verificar.py) recupera los 48 valores de la réplica a cinco decimales. La comparación comprueba el motor acelerado bajo la misma implementación del ajuste. No identifica la causa de las diferencias con el otro entorno. La mayor diferencia absoluta en un *p* interno fue de 0,075 y ninguna cruzó el umbral 0,05.

Los resultados son computacionalmente concordantes para las conclusiones publicadas. Las dos ejecuciones utilizan el mismo recitado y comparten código y semillas. Constituyen una comprobación de reproducibilidad.

## M11 · Reconstrucción del orden, cotejo y depósito del recitado

Se verificaron 498 medidas en total, tres para cada línea de ambas ediciones. La referencia externa excluye los giros de menos de cuatro segmentos. El [contraste de ambas ventanas](contraste/README.md) conserva los intervalos con los mismos remuestreos y precisa por qué no puede identificarse el efecto causal del orden del recorrido.

El balance de 134 se reconstruye como operaciones mínimas de edición, excluida la posición vacía. Se distingue el comentario del cuaderno de Jaussen en Bv4.56 de la indicación alemana de la edición. Se registran los [240 dictámenes asistidos por IA](contraste/muestra240.json), incluidas las once incógnitas, y se publica el [registro verbal corregido](analisis/recitado_98.json) que se usa en el artículo. La matriz original sigue disponible.

## M12 · Manuscrito posterior al contraste

Se añadió el recuento operativo de 134 modificaciones en la primera propuesta y el origen del comentario de Bv4. Se incorporó la verificación con las mismas semillas, con los límites de la concordancia numérica. La sección 5.7 explicita las dos referencias de desplazamiento. Los resultados principales, los resúmenes y la figura siguen referidos al [corte de 98 segmentos y su auditoría](https://github.com/rodrigoioyz/RongoRongo/tree/2e709e0f9edc8876a0bc276e68be886b1b4a31b0/articulos/metoro). La primera versión del artículo [se conserva en M09](https://github.com/rodrigoioyz/RongoRongo/blob/3cc36e3f739bf27eec1164d7c8d5555b6c3756e9/articulos/metoro/ARTICULO.md).

La hoja privada de cotejo se completó en una copia con los dictámenes de los tres revisores de IA. Para solicitar una evaluación humana ciega hace falta una plantilla sin respuestas. El suplemento público identifica al autor. El depósito en GitHub no supone el envío a una revista.

## M13 · Del canto a la edición de Jaussen

Se recuperó el [impreso completo de 1893](fuentes/JAUSSEN.md) y se verificaron la responsabilidad de Alazard, la división por rayas, el carácter selectivo del repertorio y los recuentos por objeto. Coinciden las 83 líneas. Los 4.310 caracteres y los 4.222 segmentos corresponden a unidades distintas. Se deja constancia de la procedencia, licencia y huella del PDF, sin alterar la matriz.

## M14 · Atribución y crítica de fuentes

Se actualizó la [revisión bibliográfica](BIBLIOGRAFIA.md) con Routledge, Kanada, Horley y colaboradores, Kieviet y Melka y Schoch. Se distinguieron los resúmenes de los capítulos 9, 20 y 28 de Fischer y el acceso indirecto a la p. 53. El libro de Fischer sigue pendiente de lectura íntegra. Se documentó también la discrepancia en el localizador de La Rame.

## M15 · Cotejo dirigido y sensibilidad filológica

Se [registraron seis decisiones editoriales y el contraste de las veinte entradas comparables de la p. 32](filologia/README.md). Cinco coinciden con segmentos enteros y otras cinco solo dentro de segmentos mayores. Se comprobaron las grafías de las pp. 179 y 198 de Barthel y la segmentación de los numerales. Al reunir códigos con etiqueta simple idéntica, 37 posiciones cambian y se mantienen 78 de 83 líneas en D1 y D2. El glosario pasa al 40,0 % en ambas. La inclusión de siete secuencias numerales separadas no aporta nuevos pares. Las dos variantes se calcularon por separado. Se preservaron los resultados principales y se documentó la reproducción.

## M16 · Manuscrito revisado a la luz del impreso de 1893

Se corrigieron los dos resúmenes, el estado de la cuestión, las unidades, los localizadores, los controles de grafía y la discusión del [artículo](ARTICULO.md). El apartado 5.7 distingue el recorrido de Mamari de su explicación temática. Se cotejó el distinto grado de certeza de la nota publicada por Barthel (p. 193) y el opúsculo póstumo (p. 17). Las cifras principales siguen referidas al corte de 98 segmentos. El enlace de datos apunta a la [instantánea con los controles filológicos](https://github.com/rodrigoioyz/RongoRongo/tree/88a0482c8390b7b43d4f36436796841f997070c7/articulos/metoro).

Se verificaron las versiones PDF y Word de 17 páginas, con cuatro tablas, una figura y 23 referencias. La copia anónima omite la firma y el enlace al proyecto. El suplemento y la versión pública sí identifican al autor. No se ha enviado el texto a una revista. Siguen abiertos el acceso íntegro a Fischer (1997), una colación del autógrafo y el dictamen filológico humano.

## M17 · Integración en la rama principal

Se reunieron en `main` la investigación, el PDF y las dos versiones en Word del artículo, el suplemento de reproducción y la referencia al [facsímil completo de Jaussen](fuentes/JAUSSEN.md). Se publicaron las [huellas SHA-256](SHA256SUMS_M16.txt) de los cinco archivos de la entrega. La integración conserva el historial de la [rama de investigación hasta M16](https://github.com/rodrigoioyz/RongoRongo/tree/a5e9ef8f0eaaa2c82413fbff84d731a01e23867f) y las entradas de la [portada y el índice de la rama principal](https://github.com/rodrigoioyz/RongoRongo/tree/b99fae9ed9de69d852736989501a80451410c793). El manuscrito sigue en M16. El cambio de ubicación no altera los análisis ni supone el envío a una revista.

## M18 · Facsímil de Jaussen y verificación de la entrega

El [PDF incorporado a la raíz de la rama principal](https://github.com/rodrigoioyz/RongoRongo/blob/d4fdcee37add8c066ea4aa8af246328800487cbf/Jaussen_1893_CSIC.pdf) se trasladó a la carpeta del artículo como [Jaussen_1893_CSIC.pdf](Jaussen_1893_CSIC.pdf). Se conservó el mismo objeto de Git, de 16.670.557 bytes. El [registro de procedencia](fuentes/JAUSSEN.md) identifica a la Biblioteca Tomás Navarro Tomás del CSIC y la licencia CC BY-NC-SA 4.0.

Las [cinco huellas SHA-256](SHA256SUMS_M16.txt) coinciden con las copias de la entrega. Se cotejaron también los 87 archivos de datos, programas y figura del [suplemento de M16](Suplemento_Metoro_M16.zip) que corresponden a rutas del repositorio. De ellos, 52 son idénticos byte a byte y los otros 35 difieren solo en los saltos de línea. Se verificó el manifiesto interno del ZIP.

Se actualizaron la [portada](../../README.md), el [índice](../../INDICE.md), las bibliografías y los enlaces a la fuente. Las referencias a versiones históricas se conservan para reproducir el estudio. Los resultados científicos, el PDF del artículo, los dos documentos de Word y el ZIP permanecen en M16.

## M19 · Fischer en su contexto

Se leyó directamente el cuerpo del capítulo 9 y se cotejó la p. 53 con las pp. 227–228 y 572–573, n. 16. La [ficha por páginas](fuentes/FISCHER.md) documenta la transmisión del recitado, la distinción entre regularidad y lectura y los límites de acceso al volumen. La lectura directa reemplaza el uso exclusivamente indirecto de la p. 53. El libro completo sigue pendiente.

## M20 · Grafías y cantidades

El [control de 009](filologia/README.md#el-caso-009-en-fischer) encontró 77/93 y 78/89 grupos próximos a segmentos distintos con *ragi* o *rangi* en las 83 líneas. La distancia y el límite de línea afectan al resultado. Se localizan cuatro líneas con déficit incluso sin límite de distancia. El 95 % de Fischer carece en los pasajes cotejados de un denominador reproducible. Se precisó también qué expresiones de cantidad quedan fuera de la prueba de rachas y se ampliaron los [antecedentes](BIBLIOGRAFIA.md).

## M21 · Dos controles de sensibilidad

El [modelo sin posición en ambas fases](SIN_POSICION.md) acierta en 35 y 33 líneas. Con presencia binaria acierta en 30 por edición, con una diferencia importante en Tahua. La [ampliación a 590–599](filologia/README.md#efecto-de-ampliar-la-clasificación-gráfica) sigue el criterio de Barthel, p. 162, n. 8. Los resultados de M20 permanecen en campos separados. No se volvieron a simular los vecinos ni se modificaron las cifras del análisis original.

## M22 · Manuscrito y suplemento actualizados

30 de diciembre de 2026. El [manuscrito](ARTICULO.md) incorpora el capítulo 9 de Fischer cotejado en vista previa, la crítica de las pp. 227–228 y la salvedad de la nota 16. Se distinguen los testimonios de Jaussen, la transmisión de las formas y la preparación del repertorio. Las secciones 5.9 y 5.10 presentan los controles de posición y clasificación. Se actualizaron los dos resúmenes y la conclusión. Se conservan los resultados de las simulaciones originales y la figura que los documenta.

La [entrega M22](README.md) consta de un PDF y dos archivos Word de 20 páginas, con seis tablas, una figura y 28 referencias, más un [suplemento reproducible](Suplemento_Metoro_M22.zip). La [lista de huellas](SHA256SUMS_M22.txt) incluye el mismo facsímil de Jaussen que en M16. Los archivos públicos y el suplemento identifican al autor. La copia para arbitraje omite su nombre y la dirección del proyecto.

Quedan fuera del cotejo las notas 21–24 del capítulo de Fischer, el resto del volumen salvo los pasajes indicados y la comparación directa entre autógrafos de Jaussen. Sigue siendo necesaria una revisión por el autor y por especialistas y hablantes de rapanui. El artículo no se ha enviado a una revista.
