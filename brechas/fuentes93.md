# B1104 · Qué se pudo recuperar de Campbell

2 de enero de 2027 · [Protocolo](plan93.md) · [Inventario de las 13 citas](citas93.tsv) · [Procedimiento](campbell93.py)

## Identificación de la colección

- [Korovina, 2026, §3.2 y tabla 1](https://aclanthology.org/2026.lt4hala-1.16.pdf#page=3) informa 23.274 sílabas de Campbell (1970). Normaliza longitud y oclusión glotal. No vi un inventario de páginas o cantos ni una descarga del subcorpus en [la ficha de ACL](https://aclanthology.org/2026.lt4hala-1.16/).
- [Memoria Chilena](https://www.memoriachilena.gob.cl/602/w3-propertyvalue-128264.html) cataloga la obra de Ramón Campbell, La herencia musical de Rapanui, Andrés Bello, 1971, 594 páginas. [Korovina en 2016](https://www.academia.edu/24434585/Длина_слова_и_другие_параметры_в_рапануйских_стихах_и_прозе) también cita 1971 y distingue diez géneros. Sus frecuencias de palabras no permiten recuperar las transiciones silábicas. Queda pendiente establecer qué edición y selección forman el subcorpus de 2026.
- El [índice de Ishino](https://isfa-jp.org/~k16/titles/Campbell.html) contiene 81 entradas de figuras de hilo, pp. 418–437. No equivale a 81 textos disponibles. El [estudio de Te Reva Reimiro](https://www.scielo.cl/scielo.php?pid=S0719-09482025000100304&script=sci_arttext&tlng=en) presenta otra transmisión de una tradición relacionada. No se añadió a la colección.

## Muestra exploratoria fijada antes del ajuste

De 13 citas revisadas quedan 9 extractos agrupados en 8 unidades de muestreo. Son 104 tramos utilizables, 96 distintos, 431 palabras, 178 formas y 811 núcleos vocálicos según las reglas de la serie 92. La razón 811/23.274 es 3,48 % como comparación de tamaño. No conocemos el solapamiento exacto con la colección de 2026. Las 8 unidades no constituyen 8 tradiciones necesariamente independientes.

Se transcribió para cómputo únicamente la parte rapanui citada como Campbell, sin las lecturas propuestas por los autores de las publicaciones intermedias. La selección por esos autores puede favorecer pasajes parecidos a sus hipótesis sobre las tablillas. No se trata de material ciego. Se incluyen textos de épocas distintas, sin fecharlos por analogía. No se incorporan las explicaciones de Metoro, melodías, grabaciones ni textos reconstruidos.

| Páginas citadas de Campbell (1971) | Fuente pública intermediaria y delimitación |
|---|---|
| 116, 232, 452–453 | [The Rongorongo Inscriptions and the Polynesian Mythology](https://www.researchgate.net/publication/359327176_The_Rongorongo_Inscriptions_and_the_Polynesian_Mythology), respectivamente 6, 12 y 17 renglones de la primera cita de cada pasaje. |
| 186 | [Davletshin, 2022](https://www.researchgate.net/publication/364459481_The_script_of_Rapa_Nui_Easter_Island_is_logosyllabic_the_language_is_East_Polynesian_evidence_from_cross-readings), ejemplo de cinco renglones sobre el poblamiento, solo la columna rapanui. |
| 209, 356, 409 | [The Rongorongo Boards Relate](https://www.researchgate.net/publication/359328388_The_Rongorongo_Boards_Relate_The_Walk_through_the_Thickets_of_Unclear_Senses), respectivamente 7, 9 y 3 renglones. |
| 265, 274, 407, 450–451 | [The Rongorongo Script as the Faithful Key](https://www.researchgate.net/publication/359341942_The_Rongorongo_Script_as_the_Faithful_Key_to_Understanding_the_Easter_Island_Culture), respectivamente 16, 8, 19 y 12 renglones, antes de cualquier resegmentación posterior. |
| 398–399 | [The Rongorongo Script. Ten Papers](https://www.researchgate.net/publication/359342057_The_Rongorongo_Script_Ten_Papers), tres bloques de 7, 1 y 14 renglones. |
| 408–409 | [The Rapanui Petroglyphs Tell of Turtles](https://georgehbalazs.com/wp-content/uploads/2020/10/The_Rapanui_Petroglyphs_Tell_of_Turtles.pdf), 14 renglones previos a la versión inglesa. Se agrupan con las tres líneas de la otra cita de p. 409 al separar entrenamiento y reserva. |

Para detectar posibles duplicaciones se cotejó la cadena de letras por cita con cada una de las 29 piezas originales de Mineduc y Fonck. Se quitaron marcas y separadores, se equiparó b/v y se redujo ng a g. La distancia se mide aquí mediante el segmento idéntico contiguo más largo. Se eligió el corte de 14 letras después de revisar coincidencias y antes de calcular los puntajes. C186, C232, C450 y C452 se apartaron por precaución. Una cadena compartida puede ser una fórmula o un nombre. Una cadena corta tampoco garantiza independencia.

En el ajuste se aplica la normalización de [preparar92.py](preparar92.py), sin equiparar b/v. Se regularizó el apóstrofo tipográfico invertido en p. 407. Se excluyó el séptimo renglón de p. 274 por una palabra partida. Se separaron los tramos ante cada elipsis y se respetó el resto de los cortes. No se completaron palabras. El orden de las citas es el del inventario. Las huellas se calculan por tramo normalizado, un espacio entre palabras y salto de línea entre tramos.

Se aplicarán a esta referencia adicional las 12 configuraciones originales y los tres controles de la serie 92. Se mantiene la condición de seis primeros puestos de doce en las dos ediciones y el mismo tratamiento. Las fuentes están seleccionadas y son pequeñas. Un acierto requeriría contraste independiente.

Se publican [matrices agregadas](agregados_citas93.json) con el formato de [replica92.py](replica92.py). Permiten repetir todos los ajustes sin redistribuir versos. Para auditar la selección desde transcripciones propias, el modo opcional --fuente toma campbell93.json, riu.json y fonck.json con el formato de preparar92.py. Las citas se identifican con el campo codigo de la tabla como id. Los dos últimos archivos corresponden a las páginas de [Mineduc y Fonck](fuentes92.md).
