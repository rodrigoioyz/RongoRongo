# Auditoría de la investigación hasta B618

29 de diciembre de 2026 · [Alcance y reproducción](metodo.md) · [Preguntas y pruebas pendientes](agenda.md) · [966 registros](rastro.tsv) · [Resultados de los nueve controles](resultados.json)

**El hallazgo más importante afecta a la segmentación del Bastón.** Hay una regularidad real en la posición de 076 junto a ciertas barras. Para convertirla en una gramática hay que justificar también dónde terminan las unidades. De 218 tríos seleccionados, solo nueve tienen en ambos extremos una barra que coincida en los dos registros comparados. Si se conservan solo los tríos con alguna de esas marcas, la prueba de dos clases de signos cambia según cómo se traten las variantes.

**El riesgo más general es contar varias veces la misma evidencia.** Un mismo pasaje puede aparecer en varias tablillas, en distintas ediciones y en numerosos análisis del proyecto. La cifra de experimentos o registros no mide el número de oportunidades independientes para descifrar una palabra. El repositorio ya reconocía buena parte de estos límites. Aquí se mide su efecto y se señalan errores específicos.

## Decisiones que conviene cambiar

| Prioridad | Decisión de investigación | Qué hacer con el resultado |
|---|---|---|
| 1 | Usar X.076–Y–Z como frase completa | Conservar los tríos como hipótesis de segmentación y separar las observaciones por las marcas que las delimitan. |
| 2 | Considerar T, D1 y D2 tres confirmaciones | Contar primero pasajes y familias. Usar las ediciones para medir desacuerdos. |
| 3 | Llamar prueba independiente a una reserva tomada de datos ya vistos | Registrar por adelantado la predicción y las condiciones de fracaso. Identificar qué se conocía al tomar cada decisión. |
| 4 | Usar sin revisión las posiciones óptimas guardadas en R022 | Recalcularlas con el premio de coincidencia y distinguir los candidatos completos de los filtrados para 144/059. |
| 5 | Interpretar una lista ordenada como identificación de lo enumerado | Probar la segmentación y el contenido con controles distintos. La coincidencia de orden solo identifica correspondencias. |
| 6 | Reabrir una hipótesis porque un documento antiguo la conserva como pendiente | Consultar primero [la agenda revisada](agenda.md) y exigir un dato o una comparación que discrimine entre explicaciones. |

## 1. Qué se puede afirmar sobre el Bastón

### La dirección de la pregunta importa

[R010](../iteraciones/hitos.md#r010) registra 67 aciertos entre 67 casos seleccionados partiendo de un separador y un grupo legible de dos componentes. [B36](../baston/funcion076B.md) encuentra la terminación en 31 de 33 posiciones posteriores a una barra y en ninguna de 23 anteriores, usando las mismas trece bases. Ambos diseños preguntan por el signo dada la posición.

Al preguntar por la posición dado el signo, con el criterio más amplio de grupos legibles de dos o más componentes terminados en 076 de [B99](../baston/fronteras513.json), hay **81 inicios con marca común anterior entre 448 candidatos**. Este denominador incluye principios de línea y antecedentes no evaluables. Las muestras no son idénticas y 81/448 no mide la fracción de frases auténticas. La asimetría impide deducir de 67/67 que cada 076 autoriza por sí solo un corte.

### Cuánta evidencia de borde hay en los 218 tríos

Se aplicó el criterio de [B147](../baston/clasesYZ.js) y se cruzaron los campos del Bastón con los [96 acuerdos de B70](../baston/conciliarBarras.json). La barra unida al grupo que sigue se cuenta en el mismo campo. El código comprueba la coincidencia con el indicador de cierre del registro anterior.

| Marcas concordantes en los extremos | Tríos | Proporción |
|---|---:|---:|
| Al principio y al final | 9 | 4,1 % |
| Solo al principio | 39 | 17,9 % |
| Solo al final | 31 | 14,2 % |
| Ninguna de las dos | 139 | 63,8 % |

Los nueve casos son I10 campos 99, 103 y 107, I9 campo 19, I8 campos 4 y 36, I6 campo 64, I5 campo 16 e I3 campo 29. Son acuerdos editoriales. En I5 campo 16 persiste la reserva sobre [D530](../baston/variantes530.md). Una barra ausente no excluye un límite lingüístico. Las doce apariciones de 090 literal en Z dentro de estos tríos carecen de barra final común. La conclusión se restringe a esos doce casos.

**Consecuencia para la hipótesis de dos clases.** Al representar cada par Y–Z como una conexión, los 79 tríos con alguna marca forman 21 conjuntos con 100 formas literales y 79 conexiones. No hay ciclos. Una red de ese tipo siempre admite repartir las formas en dos clases opuestas. Por construcción, no puede refutar la hipótesis. Entre los 139 sin marca común sí hay contradicción. Al retirar las letras de variante, incluso los 79 producen el ciclo impar 006–700–381–070–499–006. Para ello se unen 700f con 700 y 006V con 006. Cambiar la segmentación o el tratamiento de las letras cambia la inferencia.

[Control de barras, referencias y ciclo](controlBarras.cjs) · [Resultados individuales de B147](../baston/clasesYZ.json)

### El denominador de los adornos

[El primer informe, línea 109](../baston/Informe_Baston_Y.md?plain=1#L109), describe 69 signos de J, L y X. [El cálculo](../baston/baston_y.py#L119) excluye siete que carecen de peso en el Bastón. Se usan 1/2 de J, 37/42 de L y 24/25 de X. Los denominadores efectivos son **62/69**, **25/27** sin L y **54/61** sin 051. Las seis medias publicadas se reproducen. Al quitar L o 051 la dirección cambia, como ya decía el informe. Corresponde corregir la cobertura declarada y conservar la cautela sobre nombres. [Réplica](controlAdornos.cjs).

## 2. Cuándo se está contando dos veces la misma evidencia

**T y D1.** Después del análisis numérico que usa [B606](../cotejo/tramo450.js), T tiene 230 líneas de 13 objetos y D1 contiene esas 230 y 14 más del Bastón. Coinciden 209 líneas exactamente. Si se ignora el signo negativo de 22 códigos −700 y cuatro −702, coinciden **228/230**. Quedan Qr9 y Sa3. Es una medida de dependencia de los datos procesados. No determina qué editor copió a cuál. D2 tiene otras convenciones, incluidas etiquetas de caras distintas. Su comparación por nombre literal de línea no equivale a alinear el mismo pasaje.

**D1 y D2.** [R223](../inventario/cotejo.md) conserva un representante de H/P/Q y otro de G/K. Con esa selección quedan 11 piezas en D1 y 21 en D2. Frente a 610 y 616 códigos, igualar las once piezas da **610 y 610**. Comparten 606. Solo en D1 quedan 113, 155, 188 y 284. Solo en D2 comparable quedan 264, 397, 402 y 614. Los seis códigos adicionales del inventario más amplio proceden de objetos ausentes en el otro conjunto. Incluso igualando objetos, la transcripción sigue cambiando.

**Pasajes paralelos.** En [R223–R224](../inventario/transferencia.py#L63) se intercambiaron los argumentos del alineador, conservando el sentido de los signos en cada tablilla. En un segundo control se exigieron ventanas legibles dentro del renglón.

| Prueba | D1, centros iguales / pares alternativos | D2, centros iguales / pares alternativos |
|---|---:|---:|
| Registro original | 381 / 48 | 517 / 69 |
| Intercambiar los argumentos | 404 / 50 | 517 / 68 |
| Flancos legibles y sin cruzar línea | 358 / 47 | 505 / 68 |

421/430 desaparece al invertir los argumentos y aparece 048/117 en las dos ediciones. Los pares **430/630 y 431/631** sobreviven a estos cambios. No se pueden extender por analogía a toda la serie. En [R229](../iteraciones/hitos.md#r229) la sustitución automática acertó 0/13 y 0/15. No había un caso apto para probar 432/632.

[Comparación del corpus y de las etiquetas](controlCorpus.cjs) · [Alineación independiente](controlAlineacion.py)

## 3. Dos resultados que requieren una corrección de método

### R022 omite un premio al reconstruir las posiciones

[El programa, líneas 41–50](../experimentos/Prueba_144_Tahua.js#L41), suma un premio cuando coinciden las referencias de dos segmentos. Al reconstruir las posiciones óptimas suma el tramo anterior y el posterior, olvidando el premio de la posición considerada. Una diagonal óptima con premio positivo queda excluida. La [réplica](controlR022.cjs) calcula todas las aristas óptimas y las recorre desde el final.

| Condición | Grupos cuya lista de posiciones cambia | Filas de la selección publicada que cambian antes del filtro final |
|---|---:|---:|
| D1 | 895 de 3.736 | 1 de 20 |
| Sustituir Tahua por D2 | 893 de 3.734 | 1 de 20 |
| Seis referencias | 430 de 3.736 | 1 de 20 |

La fila es Ab3 W10. Aparecen dos candidatos posibles, G5 con 040.003 y G6 con 050.003. **Ninguno es 144 o 059.** La tabla visible filtra por esa familia y conserva su respuesta. El intervalo 7–16 se obtiene por otra vía. No procede concluir que hayan fallado 895 traducciones. Lo que se debe retirar del uso posterior es la lista sin corregir de posiciones posibles.

Hay un segundo problema en [el HTML, líneas 47 y 61](../informes/Conteo_y_lectura_144.html#L47). En las tres series hay 27 apariciones de texto mal codificado en las fórmulas con *haú* o *hahaú*. Para restaurarlas hay que cotejar con la salida UTF-8 del programa. El acento forma parte del contraste. Conservar la versión histórica permite localizar el defecto.

### B409 permite ver una de las posiciones que se intenta predecir

[El ensayo](../cotejo/recuperacion.md) ya indicaba que conservaba las repeticiones. En 915 de 45.693 sorteos de dos ejemplos de la condición D1 con H y G, las posiciones son contiguas y una se ve como vecina de la otra. En 7.494 sorteos hay algún vecino que repite el centro. Se conservaron la semilla, la selección de piezas y la ponderación por tipo.

| Datos visibles en la consulta | Acierto entre las tres primeras opciones |
|---|---:|
| Vecinos como en B409 | 9,84 % |
| Ocultar a la vez las dos posiciones consultadas | 8,67 % |
| Ocultar también toda repetición inmediata del propio signo | 6,03 % |
| Referencia de azar del diseño | 3,51 % |

El segundo renglón corresponde a la tarea de recuperar simultáneamente dos posiciones desconocidas. El tercero es una condición más severa. La repetición podría ser informativa en una consulta real. La pérdida mide cuánto depende el resultado de ella. La señal contextual se conserva y su magnitud es pequeña. Los sorteos reutilizan material. [Réplica en las cuatro combinaciones](controlVecinos.cjs).

## 4. Calendario, serie 022 y listas de H y P

- **Orientación de los peces, R060.** El 7/8 de [Mamari](../mamari/canto.md) se reproduce. Conservando tres orientaciones hacia arriba y cinco hacia abajo hay 56 órdenes. Ocho alcanzan al menos siete aciertos al buscar el mejor de los nueve cortes. Si el corte tras el cuarto hubiera estado fijado antes, serían cuatro. La referencia combinatoria supone que esos órdenes son intercambiables. No selecciona por sí sola una noche o un signo.
- **Cierre del ciclo, B412.** En [la prueba sobre Kokore](../cotejo/kokore.js) el desplazamiento +1 se mantiene como única solución del orden observado. Admitir también el cierre del ciclo como séptimo corte eleva los órdenes compatibles de 29/630 a 63/630. Fijando los extremos, de 5/60 a 9/60. La convención altera la rareza del ajuste.
- **Hua y Motohi.** En una comprobación distinta de [R163](../iteraciones/hitos.md#r163) se exige la forma exacta *matofi* como referencia. Solo ocho de los 44 calendarios externos entran en el cálculo. Seis dan *fua* seis posiciones antes y ninguno cinco antes. Siete listas son de las Marquesas y una de Mangareva. No son ocho tradiciones independientes. La pista favorable a seis puestos está condicionada a las identificaciones de partida.
- **Posible cierre 553, R213.** Se reprodujeron las 24 comparaciones de [la serie 022](../serie022/listasExactas.md). Si 553 es un cierre fijo, no corresponde moverlo como las otras entradas. Con 008 y 081 unidos, el control hawaiano pasa de 16/504 órdenes tan favorables como el observado a 8/56. En los ñames, separando 008 y 081, se pasa de 72/1.512 a 18/168. Al retirar 553 quedan 4/56 y 24/168, respectivamente. El veredicto sobre la lista depende de qué se considera una entrada. La comparación original ya dejó abierta su identificación.
- **Orden de H y P, B472.** [La prueba publicada](../cotejo/ordenSerieHP.md) retira cada fila emparejada. El orden recibido sigue siendo el único mejor. Una prueba distinta conserva las siete filas y retira por turno cada tipo de signo en las dos versiones. Sin **019** empatan intercambiar las entradas cuarta y sexta o dejarlas en orden. Hay tres máximos en D1 y dos en D2. También se producen empates al omitir 022, 048 o 309 en D1. En ninguna de las 25 supresiones de D1 ni de las 27 de D2 gana otro orden en solitario. El orden recibido sigue siendo defendible. Su unicidad depende de muy pocos rasgos.

[Orientaciones y listas](controlListas.cjs) · [Ciclo y noches](controlCalendario.cjs) · [Correspondencia H/P](controlParejas.cjs)

## 5. Qué cambia en las últimas conclusiones

**La familia de 522 no equivale a 522f.** En la tabla principal de [B609](../cotejo/cruceCabeza.md) entran 25 casos de la familia 099 y 62 de la familia 522. De estos últimos, 27 son exactamente 522f y 13 exactamente 522 sin letras. Se mantuvieron todas las variantes de 099, los mismos filtros de legibilidad y los mismos bloques de [B610](../cotejo/reservaCabeza.md). Se varió solo el grupo de comparación.

| Oponente de la familia 099 | Casos | Frecuencia de entrenamiento | 003 en los dos grupos previos | 670 o 671 inmediato |
|---|---:|---:|---:|---:|
| Familia completa de 522 | 87 | 62 | 68 | 69 |
| Exactamente 522f | 52 | 12 y 6 empates | 33 | 34 |
| Exactamente 522 | 38 | 25 | 17 | 18 |

Los aciertos usan un umbral de más de 0,5. En la última fila el error cuadrático sí mejora de 0,271 a 0,244 al usar 670/671. Son dos criterios de evaluación diferentes. Los 69 aciertos de la primera fila no se trasladan a la pregunta original sobre 522f. La diferencia entre los dos predictores sigue siendo un caso. [B612](../cotejo/familiaCabeza.md) muestra el límite más fuerte. Fuera de A, C, H, P y Q no queda una sola elección observable entre estas figuras después de 670 o 671 en la transcripción con letras.

**Peces.** Incluir las 22 marcas −700 en la familia 700 eleva el recuento de D1 de 241 a 263. Los contactos bilaterales de [B487](../cotejo/paresIka.md) se mantienen en 4, 9 y 0 para 710/711, 710/700 y 711/700. Es un buen control de robustez para esos contactos. No establece vida, captura ni cantidad.

**El orden de 605 y 007.** [B616](../cotejo/permuta605.md) impone el único 007 como referencia y asigna costes iguales a borrar, cambiar la etiqueta y cruzar 007. Elegir 600 o 445/630 a la derecha puede empatar. Al separar componentes, trasladar 605 también empata. La conclusión firme es que una simple permuta deja diferencias sin explicar. La abreviación y la conservación de una posición derecha son hipótesis. En Ab3 la matriz da 630 donde el impreso da 445s. [R231](../inventario/contrastes430.md) debe leerse con [B614](../cotejo/orden605.md) antes de invocar esa alternancia.

## 6. Qué queda en pie

Hay paralelos gráficos resistentes a cambios de método, posiciones muy regulares y resultados negativos útiles. Entre ellos están la estabilidad de 099 y los cuatro grupos siguientes en [Cb8 y Cb11](../cotejo/colaCuatro.md), la recurrencia de los pares 430/630 y 431/631 y la correspondencia de los siete puestos de H y P. Ninguno identifica por sí solo el sonido o la palabra.

La prioridad es obtener un contraste que pueda hacer perder a una explicación concreta. La [agenda](agenda.md) indica qué observación haría cambiar cada conclusión y qué comparación ya se agotó. El [método](metodo.md) detalla qué archivos faltan, qué se ejecutó y qué no se comprobó.
