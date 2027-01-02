# B1093–B1100 · ¿Cambia el resultado con cantos rapanui al elegir H, P o Q?

1 de enero de 2027 · [Serie anterior](guia91.md) · [Diseño anterior al ajuste](https://github.com/rodrigoioyz/RongoRongo/commit/87082a0318a17459db59a38c7c7915c12b2d47b7) · [Fuentes](fuentes92.md) · [Método y reproducción](metodo92.md)

**Ninguna combinación alcanzó los seis primeros puestos de doce que se exigían en las dos transcripciones.** El mayor resultado, cinco con Q y las variantes de mano en D1, se redujo a uno en D2. Además, en siete de doce pruebas con la colección pequeña, la referencia quedó primera incluso al desordenar los signos de los cantos reservados. Estos datos no permiten leer un signo ni excluir una escritura mixta.

## B1094–B1097 · Resultados de las tablillas

Cada celda indica cuántas veces, de doce, la referencia real superó estrictamente a las 39 alternativas permutadas en el mismo sorteo. H corresponde a la Gran Santiago, P a la Gran San Petersburgo y Q a la Pequeña San Petersburgo. Cada tratamiento elige un único representante de esas tres piezas. La condición de mano combina diez pares concretos de Pozdniakov (1996). Los números de partida ya pertenecen a D1 o D2. La base sin fusionar todavía refleja decisiones editoriales de esas matrices.

| Colección | Pieza | D1 base | D1 mano | D2 base | D2 mano |
|---|---|---:|---:|---:|---:|
| Mineduc | H | 0 | 0 | 1 | 0 |
| Mineduc | P | 1 | 1 | 0 | 1 |
| Mineduc | Q | 1 | 0 | 2 | 1 |
| Museo Fonck | H | 2 | 3 | 1 | 1 |
| Museo Fonck | P | 2 | 2 | 2 | 2 |
| Museo Fonck | Q | 3 | 5 | 2 | 1 |

La fusión de mano aumentó la cantidad de pares cubiertos por los 40 tipos frecuentes en las seis selecciones, sin una mejora uniforme de la prueba lingüística. Que P conserve idénticos totales con Fonck oculta que cambian los sorteos ganadores. Para Q, el tamaño también cambia al rotar piezas. D1 con P tiene 10.603 signos y con Q 9.881. En D2 son 10.943 y 10.277 respectivamente. Por tanto una diferencia entre H, P y Q tampoco mide un efecto puro del escriba.

[Inventario y tipos seleccionados](inventario92.tsv) · [Posiciones de interés](pasajes92.tsv) · [Recuento independiente del manuscrito](auditoria92.tsv)

![Cada referencia obtiene un puesto del 1 al 40 en los doce sorteos. Se presentan las doce configuraciones y cuatro controles por fuente.](lamina92.svg)

En el gráfico las columnas son los sorteos 1–12. El campo j de los archivos de puntajes empieza en cero. En la reserva el conjunto de referencia se vuelve a formar con una parte de los cantos. La última fila mantiene exactamente esa partición.

## B1098–B1099 · ¿Qué reconoce la prueba cuando se conoce el texto?

| Control | Mineduc | Museo Fonck |
|---|---:|---:|
| D2 P base, un mismo orden aleatorio de todos los signos | 0/12 | 0/12 |
| Simulación con toda la colección como referencia y como prueba | 8/12 | 9/12 |
| Simulación con cantos distintos reservados | 12/12 | 5/12 |
| Misma reserva con sus signos desordenados | 7/12 | 3/12 |

La reserva mantiene los cantos de prueba separados de los de referencia dentro de cada sorteo. En el último control se conservan el inventario, las frecuencias, las particiones y las longitudes de línea. Se altera el orden. La media de puesto de la reserva del Mineduc cambia de 1,00 a 3,33 y la de Fonck de 3,75 a 10,08. El orden contribuye al resultado, pero no es necesario para que la referencia gane algunas veces. Las frecuencias y el modo de construir los comparadores siguen siendo explicaciones posibles. No se ha identificado una causa única.

El efecto no es universal. La prueba de aproximadamente diez mil signos permutados de D2 P da cero victorias, mientras que las reservas simuladas tienen solo 157–313 signos en Mineduc y 434–622 en Fonck. El 7/12 no estima una tasa general de falsos positivos para las tablillas. Y el 5/12 de Fonck muestra que con cantos distintos del mismo fondo se puede perder una señal buscada. El criterio de 6/12 en D1 y D2 se fijó para las tablillas. Los controles individuales no simulan la decisión conjunta.

[Control adicional fijado después del primer recuento](reserva92.md) · [Reservas desordenadas del Mineduc](mezcla_riu92.tsv) · [Reservas desordenadas de Fonck](mezcla_fonck92.tsv)

## B1100 · Cuánto pesa un solo sorteo

El resultado favorable de Fonck con Q en D1 tras agrupar variantes tiene cinco victorias en los sorteos 1, 3, 7, 10 y 11. Solo la última coincide con una victoria de D2. En ese sorteo la referencia real ganó en once de las doce configuraciones. En el siguiente una misma alternativa permutada, la 22, ganó en las doce. Con Mineduc, en cuatro sorteos una misma alternativa dentro de cada sorteo ganó las doce filas. La alternativa se redefine entre sorteos.

La coincidencia se midió después de observar los resultados. El mismo sorteo comparte referencia, permutaciones y muchos signos entre filas. Las victorias acumuladas no se pueden tratar como pruebas independientes. Entre 128 y 1.000 perturbaciones cambió la clasificación de primer puesto en 8 de 144 comparaciones de Mineduc y 12 de 144 de Fonck. Solo el presupuesto final determina la tabla principal.

[Coincidencias por sorteo](coincidencias92.tsv) · [Programa](coincidencias92.py) · [Figura](lamina92.svg)

## Lo que cambia para 003, 670, 060 y 069

En las dos matrices con P se conserva una vez el final 670–003–099–007 de Mamari y ninguna vez 670–099–007. Con H se añade el ejemplo sin tira y con Q se añade el ejemplo con tira. Así se puede comprobar la influencia de elegir uno de los textos. Se reemplaza una pieza completa, por lo que no se atribuye una diferencia de puntuación solo a 003. La lista de mano deja separados 003, 670, 060, 001 y 069 y combina 306 con 304. No establece una equivalencia entre 306 y la secuencia 200–006.

La comparación local de [H y Q](https://richardsproat.com/ror/matches/Hr03_Qr02.html) y el [final de Cb12 y Qr3](https://richardsproat.com/ror/matches/Cb12_Qr03.html) mantienen interés paleográfico. La agrupación 060.069 y los dos encajes posibles de [B1092](guia91.md) siguen abiertos. No se emplearon lecturas de Metoro. El análisis agregado no decide si 003 expresa una sílaba, una palabra o un modificador.

## Alcance y materiales verificables

Se completaron 11.520 ajustes en las tablillas, 2.880 en los tres controles iniciales y 960 en el control posterior. Son 15.360 ajustes con igual presupuesto, sin sumar como nuevas pruebas los estados intermedios. Una segunda implementación de los ocho inicios comprobó 18 casos, con diferencias absolutas de puntuación inferiores a 0,000000000001. El código permite regenerar las entradas por conteos, sin redistribuir las letras.

| Referencia | Selección | Resumen | Puntajes completos | Conteos para repetir |
|---|---|---|---|---|
| Mineduc | [5 cantos](riu92.tsv) | [Resumen](resumen_riu92.tsv) | [7.200 valores](puntajes_riu92.tsv) | [Iniciales](agregados_riu92.json) y [mezcla](orden_riu92.json) |
| Museo Fonck | [24 piezas o fragmentos](fonck92.tsv) | [Resumen](resumen_fonck92.tsv) | [7.200 valores](puntajes_fonck92.tsv) | [Iniciales](agregados_fonck92.json) y [mezcla](orden_fonck92.json) |

Se trata de una réplica adaptada con fuentes públicas y dos repertorios pequeños, no de la colección de Campbell. El resultado desaconseja usar una victoria de un solo sorteo para adjudicar valores a glifos. Una lectura defendible requeriría predecir otros pasajes y distinguir el orden lingüístico de los rasgos que sobreviven al desorden.
